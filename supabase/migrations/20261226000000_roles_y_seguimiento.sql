-- H6 · Roles con vigencia, historial de cargos y seguimiento a docentes (ADR-0016).
-- Reversión: supabase/rollbacks/20261226000000_roles_y_seguimiento.down.sql
--
-- Principios:
--   * El responsable de asignatura es un docente con un encargo sobre un periodo. Termina solo, con el periodo.
--   * El responsable ve totales por sección de sus periodos; nunca notas, entregas ni nombres de estudiantes ajenos.
--   * Cerrar el acceso no borra nada, y quien ya no es docente deja de ver sus secciones.
--   * Del uso se guarda solo el último día: ni horas ni lo que se hizo.

create function public.hoy()
returns date
language sql stable set search_path = ''
as $$ select (now() at time zone 'America/Lima')::date; $$;

-- ---------------------------------------------------------------------------
-- Tablas: nadie las lee directamente, solo por funciones
-- ---------------------------------------------------------------------------
create table public.historial_cargos (
  id uuid primary key default gen_random_uuid(),
  perfil_id uuid not null references public.perfiles (id) on delete cascade,
  cargo public.rol not null check (cargo <> 'estudiante'),
  desde timestamptz,
  hasta timestamptz
);
comment on column public.historial_cargos.desde is 'Vacío si el cargo es anterior a este registro y no se conoce su inicio.';
create unique index historial_cargos_vigente on public.historial_cargos (perfil_id) where hasta is null;
create index historial_cargos_perfil_idx on public.historial_cargos (perfil_id);

create table public.responsables (
  id uuid primary key default gen_random_uuid(),
  periodo_id uuid not null references public.periodos (id) on delete cascade,
  correo text not null check (correo = lower(correo) and position('@' in correo) > 1),
  desde timestamptz not null default now(),
  hasta timestamptz
);
comment on table public.responsables is
  'Responsable de asignatura por periodo. Va por correo porque puede nombrarse antes de su primer ingreso.';
create unique index responsables_uno_por_periodo on public.responsables (periodo_id) where hasta is null;
create index responsables_correo_idx on public.responsables (correo);

create table public.uso_docentes (
  perfil_id uuid primary key references public.perfiles (id) on delete cascade,
  ultimo_dia date not null
);
comment on table public.uso_docentes is 'Último día en que un docente abrió la plataforma. No se guardan horas ni visitas anteriores.';

alter table public.historial_cargos enable row level security;
alter table public.responsables enable row level security;
alter table public.uso_docentes enable row level security;
revoke all on public.historial_cargos, public.responsables, public.uso_docentes from anon, authenticated;

-- Cargos que ya existían: solo se conoce el inicio de quien fue autorizado desde la plataforma.
insert into public.historial_cargos (perfil_id, cargo, desde)
select p.id, p.rol, case when p.rol = 'docente' then greatest(p.creado_en, d.autorizado_en) end
from public.perfiles p
left join public.docentes_autorizados d on d.correo = p.correo
where p.rol <> 'estudiante' and (p.rol <> 'docente' or d.correo is not null)
union all
select p.id, p.rol, null
from public.perfiles p
where p.rol = 'docente' and not exists (select 1 from public.docentes_autorizados d where d.correo = p.correo);

-- Todo cambio de rol queda en el historial, venga de donde venga.
create function public.registrar_cargo()
returns trigger
language plpgsql security definer set search_path = ''
as $$
begin
  if tg_op = 'UPDATE' then
    if new.rol = old.rol then
      return new;
    end if;
    update public.historial_cargos set hasta = now() where perfil_id = new.id and hasta is null;
    if new.rol <> 'docente' then
      update public.responsables set hasta = now() where correo = new.correo and hasta is null;
    end if;
  end if;
  if new.rol <> 'estudiante' then
    insert into public.historial_cargos (perfil_id, cargo, desde) values (new.id, new.rol, now());
  end if;
  return new;
end;
$$;
create trigger registrar_cargo
  after insert or update of rol on public.perfiles
  for each row execute function public.registrar_cargo();

-- ---------------------------------------------------------------------------
-- Autorización
-- ---------------------------------------------------------------------------
create function public.es_responsable_de(p_periodo uuid)
returns boolean
language sql stable security definer set search_path = ''
as $$
  select exists (
    select 1
    from public.responsables r
    join public.perfiles p on p.correo = r.correo
    join public.periodos pe on pe.id = r.periodo_id
    where r.periodo_id = p_periodo and p.id = auth.uid() and p.rol = 'docente'
      and r.hasta is null and pe.fin >= public.hoy()
  );
$$;

create function public.es_responsable()
returns boolean
language sql stable security definer set search_path = ''
as $$ select exists (select 1 from public.periodos where public.es_responsable_de(id)); $$;

-- Las secciones conservan a su docente aunque se le cierre el acceso: por eso ahora también se mira el rol.
create or replace function public.dicta_seccion(p_seccion uuid)
returns boolean
language sql stable security definer set search_path = ''
as $$
  select exists (
    select 1
    from public.secciones s
    join public.perfiles p on p.id = s.docente_id
    where s.id = p_seccion and p.id = auth.uid() and p.rol in ('docente', 'administrador')
  );
$$;

create or replace function public.es_mi_estudiante(p_estudiante uuid)
returns boolean
language sql stable security definer set search_path = ''
as $$
  select exists (
    select 1
    from public.matriculas m
    join public.secciones s on s.id = m.seccion_id
    join public.perfiles p on p.id = s.docente_id
    where m.estudiante_id = p_estudiante and p.id = auth.uid() and p.rol in ('docente', 'administrador')
  );
$$;

create or replace function public.lee_foto(p_ruta text)
returns boolean
language sql stable security definer set search_path = ''
as $$
  select split_part(p_ruta, '/', 2) = auth.uid()::text
    or public.es_admin()
    or exists (
      select 1 from public.secciones
      where id::text = split_part(p_ruta, '/', 1) and public.dicta_seccion(id)
    );
$$;

alter policy secciones_leer on public.secciones
  using (
    public.es_admin() or (docente_id = auth.uid() and public.es_docente()) or public.esta_matriculado(id)
  );
alter policy secciones_editar on public.secciones
  using (public.es_admin() or (docente_id = auth.uid() and public.es_docente()))
  with check (public.es_admin() or (docente_id = auth.uid() and public.es_docente()));
alter policy secciones_borrar on public.secciones
  using (public.es_admin() or (docente_id = auth.uid() and public.es_docente()));

-- El banco base también lo edita el responsable de asignatura.
create or replace function public.edita_ejercicio(p_docente uuid)
returns boolean
language sql stable security definer set search_path = ''
as $$
  select case
    when p_docente is null then public.es_admin() or public.es_responsable()
    else p_docente = auth.uid() and (public.es_docente() or public.es_admin())
  end;
$$;

-- ---------------------------------------------------------------------------
-- Operaciones
-- ---------------------------------------------------------------------------
create or replace function public.autorizar_docente(p_correo text)
returns text
language plpgsql security definer set search_path = ''
as $$
declare
  v_correo text := lower(trim(coalesce(p_correo, '')));
begin
  if not (public.es_admin() or public.es_responsable()) then
    raise exception 'solo_administrador' using errcode = '42501';
  end if;
  if not public.dominio_permitido(v_correo) then
    raise exception 'dominio_no_permitido' using errcode = '22023';
  end if;
  -- Solo la administradora reabre un acceso que se cerró.
  if not public.es_admin() and exists (
    select 1 from public.perfiles p join public.historial_cargos h on h.perfil_id = p.id
    where p.correo = v_correo and p.rol = 'estudiante'
  ) then
    raise exception 'acceso_cerrado' using errcode = '42501';
  end if;

  insert into public.docentes_autorizados (correo) values (v_correo) on conflict do nothing;

  if exists (select 1 from public.perfiles where correo = v_correo and rol in ('docente', 'administrador')) then
    return 'ya_era_docente';
  end if;
  update public.perfiles set rol = 'docente' where correo = v_correo and rol = 'estudiante';
  if found then
    return 'asignado';
  end if;
  return 'invitado';
end;
$$;

-- Nombra al responsable de un periodo; si había otro, lo reemplaza. También lo autoriza como docente.
create function public.asignar_responsable(p_correo text, p_periodo uuid)
returns text
language plpgsql security definer set search_path = ''
as $$
declare
  v_correo text := lower(trim(coalesce(p_correo, '')));
  v_resultado text;
begin
  if not public.es_admin() then
    raise exception 'solo_administrador' using errcode = '42501';
  end if;
  -- Bloquea el periodo para que dos nombramientos simultáneos no choquen.
  perform 1 from public.periodos where id = p_periodo and fin >= public.hoy() for update;
  if not found then
    raise exception 'periodo_no_vigente' using errcode = '22023';
  end if;
  if exists (select 1 from public.perfiles where correo = v_correo and rol = 'administrador') then
    raise exception 'ya_es_administrador' using errcode = '22023';
  end if;
  v_resultado := public.autorizar_docente(v_correo);
  if exists (select 1 from public.responsables where periodo_id = p_periodo and correo = v_correo and hasta is null) then
    return 'ya_era_responsable';
  end if;
  update public.responsables set hasta = now() where periodo_id = p_periodo and hasta is null;
  insert into public.responsables (periodo_id, correo) values (p_periodo, v_correo);
  return case when v_resultado = 'invitado' then 'invitado' else 'asignado' end;
end;
$$;

create function public.quitar_responsable(p_periodo uuid)
returns void
language plpgsql security definer set search_path = ''
as $$
begin
  if not public.es_admin() then
    raise exception 'solo_administrador' using errcode = '42501';
  end if;
  update public.responsables set hasta = now() where periodo_id = p_periodo and hasta is null;
end;
$$;

-- Cierra el acceso de un docente (o anula su invitación). Sus secciones y su historial se conservan.
-- No se permite con secciones de un periodo sin terminar: sus estudiantes se quedarían sin docente.
create function public.cerrar_acceso(p_correo text)
returns void
language plpgsql security definer set search_path = ''
as $$
declare
  v_correo text := lower(trim(coalesce(p_correo, '')));
begin
  if not public.es_admin() then
    raise exception 'solo_administrador' using errcode = '42501';
  end if;
  if exists (select 1 from public.perfiles where correo = v_correo and rol = 'administrador') then
    raise exception 'es_administrador' using errcode = '22023';
  end if;
  if exists (
    select 1
    from public.secciones s
    join public.perfiles p on p.id = s.docente_id
    join public.periodos pe on pe.id = s.periodo_id
    where p.correo = v_correo and pe.fin >= public.hoy()
  ) then
    raise exception 'tiene_secciones' using errcode = '23503';
  end if;
  delete from public.docentes_autorizados where correo = v_correo;
  update public.responsables set hasta = now() where correo = v_correo and hasta is null;
  update public.perfiles set rol = 'estudiante' where correo = v_correo and rol = 'docente';
end;
$$;

-- La llama la plataforma al abrirse. Solo guarda el día, y solo de quien aceptó el aviso.
create function public.registrar_uso()
returns void
language sql security definer set search_path = ''
as $$
  insert into public.uso_docentes as u (perfil_id, ultimo_dia)
  select id, public.hoy() from public.perfiles
  where id = auth.uid() and rol in ('docente', 'administrador') and consentimiento_en is not null
  on conflict (perfil_id) do update set ultimo_dia = excluded.ultimo_dia
  where u.ultimo_dia < excluded.ultimo_dia;
$$;

-- Lista de docentes con su actividad. La administradora ve todo; el responsable, a los docentes
-- vigentes y los totales de las secciones de sus periodos, sin historial.
create function public.seguimiento_docentes()
returns jsonb
language plpgsql stable security definer set search_path = ''
as $$
declare
  v_admin boolean := public.es_admin();
  v_periodos uuid[];
begin
  select coalesce(array_agg(id), '{}') into v_periodos
  from public.periodos where v_admin or public.es_responsable_de(id);
  if not v_admin and cardinality(v_periodos) = 0 then
    raise exception 'solo_administrador' using errcode = '42501';
  end if;

  return (
    with personas as (
      select p.id, p.correo, trim(p.nombres || ' ' || p.apellidos) as nombre, p.rol::text as rol,
             case when p.rol = 'estudiante' then 'cerrado' else 'activo' end as estado
      from public.perfiles p
      where p.rol = 'docente'
         or (v_admin and (p.rol = 'administrador'
             or exists (select 1 from public.historial_cargos h where h.perfil_id = p.id)))
      union all
      select null, d.correo, '', 'docente', 'pendiente'
      from public.docentes_autorizados d
      where not exists (select 1 from public.perfiles p where p.correo = d.correo)
    )
    select coalesce(jsonb_agg(jsonb_build_object(
      'correo', x.correo,
      'nombre', x.nombre,
      'rol', x.rol,
      'estado', x.estado,
      'soy_yo', x.id is not distinct from auth.uid(),
      'desde', (select h.desde from public.historial_cargos h where h.perfil_id = x.id and h.hasta is null),
      'ultimo_dia', (select u.ultimo_dia from public.uso_docentes u where u.perfil_id = x.id),
      'responsable_de', (
        select coalesce(jsonb_agg(jsonb_build_object('id', pe.id, 'nombre', pe.nombre, 'fin', pe.fin) order by pe.inicio), '[]')
        from public.responsables r join public.periodos pe on pe.id = r.periodo_id
        where r.correo = x.correo and r.hasta is null and pe.fin >= public.hoy()
      ),
      'historial', case when v_admin then (
        select coalesce(jsonb_agg(jsonb_build_object(
          'cargo', c.cargo, 'periodo', c.periodo, 'desde', c.desde, 'hasta', c.hasta
        ) order by c.desde desc nulls last), '[]')
        from (
          select h.cargo::text as cargo, null::text as periodo, h.desde, h.hasta
          from public.historial_cargos h where h.perfil_id = x.id
          union all
          select 'responsable', pe.nombre, r.desde,
                 -- Sin cierre manual, el encargo terminó al acabar el último día del periodo.
                 coalesce(r.hasta, case when pe.fin < public.hoy()
                   then (pe.fin + time '23:59') at time zone 'America/Lima' end)
          from public.responsables r join public.periodos pe on pe.id = r.periodo_id where r.correo = x.correo
        ) c
      ) else '[]'::jsonb end,
      'secciones', (
        select coalesce(jsonb_agg(jsonb_build_object(
          'id', s.id,
          'nombre', s.nombre,
          'periodo', pe.nombre,
          'vigente', pe.fin >= public.hoy(),
          'estudiantes', (select count(*) from public.matriculas m where m.seccion_id = s.id),
          'ingresaron', (select count(*) from public.matriculas m where m.seccion_id = s.id and m.estudiante_id is not null),
          'temas_abiertos', (select count(distinct a.tema) from public.aperturas a
            where a.seccion_id = s.id and a.abre_en <= now() and (a.cierra_en is null or a.cierra_en > now())),
          'retos_en_vivo', (select count(*) from public.salas v where v.seccion_id = s.id and v.pregunta > 0),
          'por_calificar', (select count(*) from public.entregas e where e.seccion_id = s.id and e.nota is null)
        ) order by pe.inicio desc, s.nombre), '[]')
        from public.secciones s join public.periodos pe on pe.id = s.periodo_id
        where s.docente_id = x.id and s.periodo_id = any (v_periodos)
      )
    ) order by x.estado, x.nombre, x.correo), '[]')
    from personas x
  );
end;
$$;

drop function public.listar_docentes();
drop function public.quitar_docente(text);

revoke all on function public.hoy(), public.registrar_cargo(), public.es_responsable_de(uuid), public.es_responsable(),
  public.asignar_responsable(text, uuid), public.quitar_responsable(uuid), public.cerrar_acceso(text),
  public.registrar_uso(), public.seguimiento_docentes()
  from public, anon, authenticated;
grant execute on function public.es_responsable(), public.asignar_responsable(text, uuid),
  public.quitar_responsable(uuid), public.cerrar_acceso(text), public.registrar_uso(), public.seguimiento_docentes()
  to authenticated;

insert into public.meta_esquema (version, descripcion)
values (14, 'Roles con vigencia y seguimiento a docentes (H6)');
