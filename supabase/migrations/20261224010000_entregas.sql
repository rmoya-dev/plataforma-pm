-- H5 · Entrega de tareas con foto y calificación manual de 0 a 20.
-- Reversión: supabase/rollbacks/20261224010000_entregas.down.sql
--
-- Principios:
--   * El estudiante entrega solo ejercicios abiertos en su sección; lo comprueba el servidor.
--   * Puede cambiar sus fotos mientras no tenga nota. Con nota, la entrega queda fija.
--   * Nadie escribe la tabla directamente: solo `entregar` y `calificar_entrega`.
--   * La entrega guarda una copia del enunciado: editar u ocultar el ejercicio después no la altera.
--   * Las fotos son privadas: las ven su autor, el docente de la sección y la administradora.

create table public.entregas (
  id uuid primary key default gen_random_uuid(),
  seccion_id uuid not null references public.secciones (id) on delete cascade,
  estudiante_id uuid not null references public.perfiles (id) on delete cascade,
  ejercicio_id uuid references public.ejercicios (id) on delete set null,
  tema smallint not null references public.temas (numero) on delete restrict,
  titulo text not null,
  enunciado text not null,
  preguntas text[] not null,
  fotos text[] not null check (cardinality(fotos) between 1 and 3),
  enviado_en timestamptz not null default now(),
  nota smallint check (nota between 0 and 20),
  comentario text not null default '' check (length(comentario) <= 2000),
  calificado_en timestamptz,
  calificado_por uuid references public.perfiles (id) on delete set null,
  unique (estudiante_id, seccion_id, ejercicio_id),
  check ((nota is null) = (calificado_en is null))
);
comment on column public.entregas.ejercicio_id is 'Vacío si el ejercicio se borró después; la copia del enunciado se conserva.';
comment on column public.entregas.fotos is 'Rutas en el almacén privado «entregas»: seccion/estudiante/archivo.jpg.';
create index entregas_cola_idx on public.entregas (seccion_id, enviado_en) where nota is null;
create index entregas_seccion_idx on public.entregas (seccion_id, calificado_en desc);
create index entregas_ejercicio_idx on public.entregas (ejercicio_id);

-- ---------------------------------------------------------------------------
-- Autorización
-- ---------------------------------------------------------------------------
-- Misma regla de siempre, ahora por sección, para saber a cuál corresponde la entrega.
create function public.ejercicio_abierto_en(p_ejercicio uuid, p_seccion uuid)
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
      and s.id = p_seccion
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

create or replace function public.puede_ver_ejercicio(p_ejercicio uuid)
returns boolean
language sql stable security definer set search_path = ''
as $$
  select exists (
    select 1 from public.matriculas m
    where m.estudiante_id = auth.uid() and public.ejercicio_abierto_en(p_ejercicio, m.seccion_id)
  );
$$;

-- Fotos: la ruta dice de quién es cada archivo (seccion/estudiante/archivo.jpg).
create function public.sube_foto(p_ruta text)
returns boolean
language sql stable security definer set search_path = ''
as $$
  select p_ruta ~ '^[0-9a-f-]{36}/[0-9a-f-]{36}/[0-9a-f-]{36}\.jpg$'
    and split_part(p_ruta, '/', 2) = auth.uid()::text
    and exists (
      select 1
      from public.matriculas m
      join public.aperturas a on a.seccion_id = m.seccion_id and a.actividad = 'tutor'
      where m.estudiante_id = auth.uid()
        and m.seccion_id::text = split_part(p_ruta, '/', 1)
        and a.abre_en <= now() and (a.cierra_en is null or a.cierra_en > now())
    );
$$;

create function public.lee_foto(p_ruta text)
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

-- Solo se borran fotos propias que ya no forman parte de ninguna entrega.
create function public.borra_foto(p_ruta text)
returns boolean
language sql stable security definer set search_path = ''
as $$
  select split_part(p_ruta, '/', 2) = auth.uid()::text
    and not exists (
      select 1 from public.entregas where estudiante_id = auth.uid() and p_ruta = any (fotos)
    );
$$;

-- ---------------------------------------------------------------------------
-- Entregar y calificar
-- ---------------------------------------------------------------------------
create function public.entregar(p_ejercicio uuid, p_seccion uuid, p_fotos text[])
returns uuid
language plpgsql security definer set search_path = ''
as $$
declare
  v_id uuid;
  v_carpeta text := p_seccion::text || '/' || auth.uid()::text || '/';
begin
  if not exists (select 1 from public.perfiles where id = auth.uid() and consentimiento_en is not null) then
    raise exception 'sin_consentimiento' using errcode = '42501';
  end if;
  if not public.ejercicio_abierto_en(p_ejercicio, p_seccion) then
    raise exception 'ejercicio_cerrado' using errcode = '42501';
  end if;
  if coalesce(cardinality(p_fotos), 0) not between 1 and 3
    or exists (select 1 from unnest(p_fotos) f where f is null or not starts_with(f, v_carpeta))
    or (select count(distinct o.name) from storage.objects o where o.bucket_id = 'entregas' and o.name = any (p_fotos))
      <> cardinality(p_fotos)
  then
    raise exception 'fotos_no_validas' using errcode = '22023';
  end if;

  insert into public.entregas as t
    (seccion_id, estudiante_id, ejercicio_id, tema, titulo, enunciado, preguntas, fotos)
  select p_seccion, auth.uid(), e.id, e.tema, e.titulo, e.enunciado, e.preguntas, p_fotos
  from public.ejercicios e where e.id = p_ejercicio
  on conflict (estudiante_id, seccion_id, ejercicio_id) do update set
    tema = excluded.tema, titulo = excluded.titulo, enunciado = excluded.enunciado,
    preguntas = excluded.preguntas, fotos = excluded.fotos, enviado_en = clock_timestamp()
  where t.nota is null
  returning t.id into v_id;
  if v_id is null then
    raise exception 'ya_calificada' using errcode = '42501';
  end if;
  return v_id;
end;
$$;

-- `p_enviado_en` es la versión que el docente tiene en pantalla: si el estudiante cambió
-- las fotos mientras tanto, no se guarda una nota sobre algo que el docente no vio.
create function public.calificar_entrega(
  p_entrega uuid, p_nota integer, p_comentario text, p_enviado_en timestamptz
)
returns void
language plpgsql security definer set search_path = ''
as $$
declare
  v public.entregas;
begin
  select * into v from public.entregas where id = p_entrega for update;
  if not found or not (public.es_admin() or public.dicta_seccion(v.seccion_id)) then
    raise exception 'sin_permiso' using errcode = '42501';
  end if;
  if p_nota is null or p_nota not between 0 and 20 then
    raise exception 'nota_no_valida' using errcode = '22023';
  end if;
  if v.enviado_en is distinct from p_enviado_en then
    raise exception 'entrega_cambiada' using errcode = '40001';
  end if;
  update public.entregas set
    nota = p_nota, comentario = coalesce(trim(p_comentario), ''),
    calificado_en = now(), calificado_por = auth.uid()
  where id = p_entrega;
end;
$$;

-- ---------------------------------------------------------------------------
-- Seguridad por fila y permisos
-- ---------------------------------------------------------------------------
alter table public.entregas enable row level security;
create policy entregas_leer on public.entregas
  for select to authenticated
  using (estudiante_id = auth.uid() or public.dicta_seccion(seccion_id) or public.es_admin());

revoke all on public.entregas from anon, authenticated;
grant select on public.entregas to authenticated;

revoke all on function
  public.ejercicio_abierto_en(uuid, uuid), public.sube_foto(text), public.lee_foto(text), public.borra_foto(text),
  public.entregar(uuid, uuid, text[]), public.calificar_entrega(uuid, integer, text, timestamptz)
  from public, anon, authenticated;
grant execute on function
  public.sube_foto(text), public.lee_foto(text), public.borra_foto(text),
  public.entregar(uuid, uuid, text[]), public.calificar_entrega(uuid, integer, text, timestamptz)
  to authenticated;

-- ---------------------------------------------------------------------------
-- Almacén privado de fotos (el navegador las reduce antes de subirlas)
-- ---------------------------------------------------------------------------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('entregas', 'entregas', false, 3145728, array['image/jpeg'])
on conflict (id) do update set
  public = false, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;

create policy entregas_fotos_subir on storage.objects
  for insert to authenticated with check (bucket_id = 'entregas' and public.sube_foto(name));
create policy entregas_fotos_leer on storage.objects
  for select to authenticated using (bucket_id = 'entregas' and public.lee_foto(name));
create policy entregas_fotos_borrar on storage.objects
  for delete to authenticated using (bucket_id = 'entregas' and public.borra_foto(name));

insert into public.meta_esquema (version, descripcion)
values (6, 'Entregas con foto y calificación manual (H5)');
