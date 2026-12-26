-- Revierte supabase/migrations/20261226000000_roles_y_seguimiento.sql
-- Se pierden el historial de cargos, los responsables y el último día de uso; los roles vigentes se conservan.
delete from public.meta_esquema where version = 14;

drop trigger registrar_cargo on public.perfiles;
drop function public.registrar_cargo();
drop function public.seguimiento_docentes();
drop function public.registrar_uso();
drop function public.cerrar_acceso(text);
drop function public.quitar_responsable(uuid);
drop function public.asignar_responsable(text, uuid);

create or replace function public.dicta_seccion(p_seccion uuid)
returns boolean
language sql stable security definer set search_path = ''
as $$ select exists (select 1 from public.secciones where id = p_seccion and docente_id = auth.uid()); $$;

create or replace function public.es_mi_estudiante(p_estudiante uuid)
returns boolean
language sql stable security definer set search_path = ''
as $$
  select exists (
    select 1
    from public.matriculas m
    join public.secciones s on s.id = m.seccion_id
    where m.estudiante_id = p_estudiante and s.docente_id = auth.uid()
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
      where id::text = split_part(p_ruta, '/', 1) and docente_id = auth.uid()
    );
$$;

create or replace function public.edita_ejercicio(p_docente uuid)
returns boolean
language sql stable security definer set search_path = ''
as $$
  select case
    when p_docente is null then public.es_admin()
    else p_docente = auth.uid() and (public.es_docente() or public.es_admin())
  end;
$$;

create or replace function public.autorizar_docente(p_correo text)
returns text
language plpgsql security definer set search_path = ''
as $$
declare
  v_correo text := lower(trim(coalesce(p_correo, '')));
begin
  if not public.es_admin() then
    raise exception 'solo_administrador' using errcode = '42501';
  end if;
  if not public.dominio_permitido(v_correo) then
    raise exception 'dominio_no_permitido' using errcode = '22023';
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

create or replace function public.quitar_docente(p_correo text)
returns void
language plpgsql security definer set search_path = ''
as $$
declare
  v_correo text := lower(trim(coalesce(p_correo, '')));
begin
  if not public.es_admin() then
    raise exception 'solo_administrador' using errcode = '42501';
  end if;
  if exists (
    select 1 from public.secciones s join public.perfiles p on p.id = s.docente_id where p.correo = v_correo
  ) then
    raise exception 'tiene_secciones' using errcode = '23503';
  end if;
  delete from public.docentes_autorizados where correo = v_correo;
  update public.perfiles set rol = 'estudiante' where correo = v_correo and rol = 'docente';
end;
$$;

create or replace function public.listar_docentes()
returns table (correo text, nombre text, estado text, secciones integer)
language plpgsql stable security definer set search_path = ''
as $$
begin
  if not public.es_admin() then
    raise exception 'solo_administrador' using errcode = '42501';
  end if;
  return query
    select p.correo,
           trim(p.nombres || ' ' || p.apellidos),
           'activo'::text,
           (select count(*)::integer from public.secciones s where s.docente_id = p.id)
    from public.perfiles p
    where p.rol = 'docente'
    union all
    select d.correo, ''::text, 'pendiente'::text, 0
    from public.docentes_autorizados d
    where not exists (select 1 from public.perfiles p where p.correo = d.correo)
    order by 3, 2, 1;
end;
$$;

revoke all on function public.quitar_docente(text), public.listar_docentes() from public, anon, authenticated;
grant execute on function public.quitar_docente(text), public.listar_docentes() to authenticated;

alter policy secciones_leer on public.secciones
  using (public.es_admin() or docente_id = auth.uid() or public.esta_matriculado(id));
alter policy secciones_editar on public.secciones
  using (public.es_admin() or docente_id = auth.uid())
  with check (public.es_admin() or docente_id = auth.uid());
alter policy secciones_borrar on public.secciones
  using (public.es_admin() or docente_id = auth.uid());

drop function public.es_responsable();
drop function public.es_responsable_de(uuid);
drop table public.uso_docentes;
drop table public.responsables;
drop table public.historial_cargos;
drop function public.hoy();
