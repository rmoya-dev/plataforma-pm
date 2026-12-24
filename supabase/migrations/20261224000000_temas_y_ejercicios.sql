-- H5 · Temas del curso, apertura por sección y banco de ejercicios editable (ADR-0010).
-- Reversión: supabase/rollbacks/20261224000000_temas_y_ejercicios.down.sql
--
-- Principios:
--   * El contenido se ordena por tema; la modalidad de la sección dice en qué semana va cada uno.
--   * Sin fila en `aperturas`, la actividad está cerrada: el estudiante no ve temas futuros.
--   * Los cambios de un docente valen solo para sus secciones; el banco base no se altera.
--   * La clave de respuestas vive en otra tabla, que el estudiante no puede leer.

create type public.modalidad as enum ('presencial', 'semipresencial');
create type public.actividad as enum ('certificacion', 'tutor');
create type public.dificultad as enum ('basico', 'intermedio', 'avanzado', 'reto');

alter table public.secciones add column modalidad public.modalidad not null default 'presencial';

-- ---------------------------------------------------------------------------
-- Tablas
-- ---------------------------------------------------------------------------
create table public.temas (
  numero smallint primary key check (numero > 0),
  unidad smallint not null check (unidad between 1 and 4),
  titulo text not null,
  semana_presencial smallint not null check (semana_presencial between 1 and 16),
  semana_semipresencial smallint not null check (semana_semipresencial between 1 and 8)
);

create table public.aperturas (
  seccion_id uuid not null references public.secciones (id) on delete cascade,
  tema smallint not null references public.temas (numero) on delete restrict,
  actividad public.actividad not null,
  abre_en timestamptz not null default now(),
  cierra_en timestamptz,
  primary key (seccion_id, tema, actividad),
  check (cierra_en > abre_en)
);
comment on column public.aperturas.cierra_en is 'Vacío: sin fecha de cierre.';

create table public.ejercicios (
  id uuid primary key default gen_random_uuid(),
  docente_id uuid references public.perfiles (id) on delete cascade,
  reemplaza uuid references public.ejercicios (id) on delete set null,
  tema smallint not null references public.temas (numero) on delete restrict,
  carrera public.carrera check (carrera <> 'otra'),
  dificultad public.dificultad not null default 'basico',
  titulo text not null check (length(trim(titulo)) between 1 and 200),
  referencia text not null default '',
  enunciado text not null check (length(trim(enunciado)) between 1 and 10000),
  preguntas text[] not null check (cardinality(preguntas) between 1 and 20),
  creado_en timestamptz not null default now(),
  actualizado_en timestamptz not null default now(),
  unique (docente_id, reemplaza)
);
comment on column public.ejercicios.docente_id is 'Vacío: banco base, que edita la administradora.';
comment on column public.ejercicios.reemplaza is 'Ejercicio del banco base que esta versión sustituye en las secciones del docente.';
comment on column public.ejercicios.carrera is 'Vacío: para ambas carreras.';
create index ejercicios_tema_idx on public.ejercicios (tema);
create index ejercicios_reemplaza_idx on public.ejercicios (reemplaza);

create table public.ejercicio_claves (
  ejercicio_id uuid primary key references public.ejercicios (id) on delete cascade,
  datos text not null default '',
  variables text not null default '',
  resolucion text not null default '',
  interpretacion text not null default ''
);
comment on table public.ejercicio_claves is 'Respuestas de referencia para calificar. Nunca se entregan al estudiante.';

create table public.ejercicios_ocultos (
  docente_id uuid not null references public.perfiles (id) on delete cascade,
  ejercicio_id uuid not null references public.ejercicios (id) on delete cascade,
  primary key (docente_id, ejercicio_id)
);
create index ejercicios_ocultos_ejercicio_idx on public.ejercicios_ocultos (ejercicio_id);

-- ---------------------------------------------------------------------------
-- Funciones de autorización
-- ---------------------------------------------------------------------------
-- El estudiante ve un tema desde que se abre; si ya cerró, lo sigue viendo como cerrado.
create function public.tema_visible(p_tema smallint)
returns boolean
language sql stable security definer set search_path = ''
as $$
  select exists (
    select 1
    from public.aperturas a
    join public.matriculas m on m.seccion_id = a.seccion_id
    where a.tema = p_tema and m.estudiante_id = auth.uid() and a.abre_en <= now()
  );
$$;

-- El estudiante lee un ejercicio solo mientras la práctica de ese tema está abierta en su sección.
create function public.puede_ver_ejercicio(p_ejercicio uuid)
returns boolean
language sql stable security definer set search_path = ''
as $$
  select exists (
    select 1
    from public.ejercicios e
    join public.aperturas a on a.tema = e.tema and a.actividad = 'tutor'
    join public.secciones s on s.id = a.seccion_id
    join public.matriculas m on m.seccion_id = s.id
    join public.perfiles p on p.id = m.estudiante_id
    where e.id = p_ejercicio
      and m.estudiante_id = auth.uid()
      and a.abre_en <= now() and (a.cierra_en is null or a.cierra_en > now())
      and (e.docente_id is null or e.docente_id = s.docente_id)
      and (e.carrera is null or p.carrera is null or p.carrera = 'otra' or e.carrera = p.carrera)
      and not exists (
        select 1 from public.ejercicios_ocultos o
        where o.ejercicio_id = e.id and o.docente_id = s.docente_id
      )
      and not exists (
        select 1 from public.ejercicios v
        where v.reemplaza = e.id and v.docente_id = s.docente_id
      )
  );
$$;

create function public.lee_banco(p_ejercicio uuid)
returns boolean
language sql stable security definer set search_path = ''
as $$
  select public.es_admin() or (public.es_docente() and exists (
    select 1 from public.ejercicios
    where id = p_ejercicio and (docente_id is null or docente_id = auth.uid())
  ));
$$;

-- El docente edita lo suyo; la administradora, además, el banco base.
create function public.edita_ejercicio(p_docente uuid)
returns boolean
language sql stable security definer set search_path = ''
as $$
  select case
    when p_docente is null then public.es_admin()
    else p_docente = auth.uid() and (public.es_docente() or public.es_admin())
  end;
$$;

create function public.edita_clave(p_ejercicio uuid)
returns boolean
language sql stable security definer set search_path = ''
as $$
  select exists (
    select 1 from public.ejercicios where id = p_ejercicio and public.edita_ejercicio(docente_id)
  );
$$;

create function public.validar_ejercicio()
returns trigger
language plpgsql security definer set search_path = ''
as $$
begin
  if new.reemplaza is not null and (
    new.docente_id is null
    or not exists (select 1 from public.ejercicios where id = new.reemplaza and docente_id is null)
  ) then
    raise exception 'solo_se_reemplaza_el_banco_base' using errcode = '23514';
  end if;
  new.actualizado_en := now();
  return new;
end;
$$;

create trigger validar_ejercicio
  before insert or update on public.ejercicios
  for each row execute function public.validar_ejercicio();

-- ---------------------------------------------------------------------------
-- Guardar ejercicio y clave juntos
-- ---------------------------------------------------------------------------
-- Con `id` edita; sin `id` crea. `base: true` lo guarda en el banco base (solo la administradora).
-- Corre con los permisos de quien llama: la seguridad por fila decide.
create function public.guardar_ejercicio(p jsonb)
returns uuid
language plpgsql security invoker set search_path = ''
as $$
declare
  v_id uuid := (p ->> 'id')::uuid;
  v_preguntas text[] := array(
    select trim(q) from jsonb_array_elements_text(coalesce(p -> 'preguntas', '[]'::jsonb)) with ordinality as t (q, n)
    where trim(q) <> '' order by n
  );
  v_clave jsonb := coalesce(p -> 'clave', '{}'::jsonb);
begin
  if v_id is null then
    insert into public.ejercicios
      (docente_id, reemplaza, tema, carrera, dificultad, titulo, referencia, enunciado, preguntas)
    values (
      case when coalesce((p ->> 'base')::boolean, false) then null else auth.uid() end,
      (p ->> 'reemplaza')::uuid,
      (p ->> 'tema')::smallint,
      (p ->> 'carrera')::public.carrera,
      coalesce((p ->> 'dificultad')::public.dificultad, 'basico'),
      trim(p ->> 'titulo'), coalesce(trim(p ->> 'referencia'), ''), trim(p ->> 'enunciado'), v_preguntas
    )
    returning id into v_id;
  else
    update public.ejercicios set
      tema = (p ->> 'tema')::smallint,
      carrera = (p ->> 'carrera')::public.carrera,
      dificultad = coalesce((p ->> 'dificultad')::public.dificultad, 'basico'),
      titulo = trim(p ->> 'titulo'),
      referencia = coalesce(trim(p ->> 'referencia'), ''),
      enunciado = trim(p ->> 'enunciado'),
      preguntas = v_preguntas
    where id = v_id;
    if not found then
      raise exception 'sin_permiso' using errcode = '42501';
    end if;
  end if;

  insert into public.ejercicio_claves (ejercicio_id, datos, variables, resolucion, interpretacion)
  values (
    v_id, coalesce(v_clave ->> 'datos', ''), coalesce(v_clave ->> 'variables', ''),
    coalesce(v_clave ->> 'resolucion', ''), coalesce(v_clave ->> 'interpretacion', '')
  )
  on conflict (ejercicio_id) do update set
    datos = excluded.datos, variables = excluded.variables,
    resolucion = excluded.resolucion, interpretacion = excluded.interpretacion;
  return v_id;
end;
$$;

-- Varios a la vez: si uno falla, no se guarda ninguno.
create function public.guardar_ejercicios(p_lista jsonb)
returns integer
language plpgsql security invoker set search_path = ''
as $$
declare
  v_item jsonb;
  v_total integer := 0;
begin
  if jsonb_typeof(p_lista) is distinct from 'array' or jsonb_array_length(p_lista) > 300 then
    raise exception 'lista_no_valida' using errcode = '22023';
  end if;
  for v_item in select * from jsonb_array_elements(p_lista) loop
    perform public.guardar_ejercicio(v_item);
    v_total := v_total + 1;
  end loop;
  return v_total;
end;
$$;

-- ---------------------------------------------------------------------------
-- Seguridad por fila
-- ---------------------------------------------------------------------------
alter table public.temas enable row level security;
alter table public.aperturas enable row level security;
alter table public.ejercicios enable row level security;
alter table public.ejercicio_claves enable row level security;
alter table public.ejercicios_ocultos enable row level security;

create policy temas_leer on public.temas
  for select to authenticated
  using (public.es_admin() or public.es_docente() or public.tema_visible(numero));

create policy aperturas_leer on public.aperturas
  for select to authenticated
  using (
    public.es_admin() or public.dicta_seccion(seccion_id)
    or (abre_en <= now() and public.esta_matriculado(seccion_id))
  );
create policy aperturas_gestionar on public.aperturas
  for all to authenticated
  using (public.es_admin() or public.dicta_seccion(seccion_id))
  with check (public.es_admin() or public.dicta_seccion(seccion_id));

create policy ejercicios_leer on public.ejercicios
  for select to authenticated
  using (
    public.es_admin()
    or (public.es_docente() and (docente_id is null or docente_id = auth.uid()))
    or public.puede_ver_ejercicio(id)
  );
create policy ejercicios_crear on public.ejercicios
  for insert to authenticated with check (public.edita_ejercicio(docente_id));
create policy ejercicios_editar on public.ejercicios
  for update to authenticated
  using (public.edita_ejercicio(docente_id)) with check (public.edita_ejercicio(docente_id));
create policy ejercicios_borrar on public.ejercicios
  for delete to authenticated using (public.edita_ejercicio(docente_id));

create policy claves_leer on public.ejercicio_claves
  for select to authenticated using (public.lee_banco(ejercicio_id));
create policy claves_gestionar on public.ejercicio_claves
  for all to authenticated
  using (public.edita_clave(ejercicio_id)) with check (public.edita_clave(ejercicio_id));

create policy ocultos_propios on public.ejercicios_ocultos
  for all to authenticated
  using (docente_id = auth.uid())
  with check (docente_id = auth.uid() and public.lee_banco(ejercicio_id));

-- ---------------------------------------------------------------------------
-- Permisos
-- ---------------------------------------------------------------------------
revoke all on public.temas, public.aperturas, public.ejercicios, public.ejercicio_claves,
  public.ejercicios_ocultos from anon, authenticated;
grant select on public.temas to authenticated;
grant select, insert, update, delete on public.aperturas, public.ejercicios, public.ejercicio_claves,
  public.ejercicios_ocultos to authenticated;

revoke all on function
  public.tema_visible(smallint), public.puede_ver_ejercicio(uuid), public.lee_banco(uuid),
  public.edita_ejercicio(uuid), public.edita_clave(uuid), public.validar_ejercicio(),
  public.guardar_ejercicio(jsonb), public.guardar_ejercicios(jsonb)
  from public, anon, authenticated;
grant execute on function
  public.tema_visible(smallint), public.puede_ver_ejercicio(uuid), public.lee_banco(uuid),
  public.edita_ejercicio(uuid), public.edita_clave(uuid),
  public.guardar_ejercicio(jsonb), public.guardar_ejercicios(jsonb)
  to authenticated;

-- ---------------------------------------------------------------------------
-- Temas del curso (docs/ACUERDO_PRODUCTO.md, sección 5)
-- ---------------------------------------------------------------------------
insert into public.temas (numero, unidad, titulo, semana_presencial, semana_semipresencial) values
  (1, 1, 'Ecuaciones lineales', 1, 1),
  (2, 1, 'Ecuaciones cuadráticas', 2, 1),
  (3, 1, 'Ingreso, costo y utilidad', 3, 2),
  (4, 1, 'Máximos y mínimos', 4, 2),
  (5, 2, 'Sistemas de ecuaciones: métodos', 5, 3),
  (6, 2, 'Aplicaciones con dos incógnitas', 6, 3),
  (7, 2, 'Aplicaciones con tres incógnitas', 7, 4),
  (8, 3, 'Modelado exponencial y su gráfica', 9, 5),
  (9, 3, 'Crecimiento poblacional', 10, 5),
  (10, 3, 'Interés compuesto', 11, 6),
  (11, 3, 'Interés compuesto continuo', 12, 6),
  (12, 4, 'Logaritmos: modelado y gráfica', 13, 7),
  (13, 4, 'Interés compuesto: periodo de tiempo', 14, 7),
  (14, 4, 'Crecimiento poblacional: cálculo del tiempo', 15, 8);

insert into public.meta_esquema (version, descripcion)
values (5, 'Temas, aperturas por sección y banco de ejercicios editable (H5)');
