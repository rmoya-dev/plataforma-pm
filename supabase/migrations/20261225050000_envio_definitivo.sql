-- H5 · Envío definitivo de tareas.
-- Reversión: supabase/rollbacks/20261225050000_envio_definitivo.down.sql
--
-- Principios:
--   * Enviar una foto la guarda y todavía se puede cambiar. Confirmar cierra lo enviado de ese tema.
--   * Lo que falta enviar se puede enviar después, mientras el tema siga abierto.
--   * El docente puede calificar aunque no se haya confirmado: nadie pierde su nota por olvidar un botón.
--   * Si la foto confirmada no sirve, solo el docente de la sección la reabre, y antes de poner nota.

alter table public.entregas add column confirmado_en timestamptz;
comment on column public.entregas.confirmado_en is 'Cuándo el estudiante confirmó el envío. Desde entonces ya no cambia sus fotos.';

create or replace function public.entregar(p_ejercicio uuid, p_seccion uuid, p_fotos text[])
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
  where t.nota is null and t.confirmado_en is null
  returning t.id into v_id;
  if v_id is null then
    if exists (
      select 1 from public.entregas
      where estudiante_id = auth.uid() and seccion_id = p_seccion and ejercicio_id = p_ejercicio and nota is not null
    ) then
      raise exception 'ya_calificada' using errcode = '42501';
    end if;
    raise exception 'ya_confirmada' using errcode = '42501';
  end if;
  return v_id;
end;
$$;

-- `p_entregas` son las que el estudiante tiene en pantalla: no se cierra nada que no haya visto.
create function public.confirmar_entregas(p_entregas uuid[])
returns integer
language plpgsql security definer set search_path = ''
as $$
declare
  v_total integer;
begin
  update public.entregas set confirmado_en = now()
  where id = any (p_entregas) and estudiante_id = auth.uid() and confirmado_en is null and nota is null;
  get diagnostics v_total = row_count;
  return v_total;
end;
$$;

create function public.reabrir_entrega(p_entrega uuid)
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
  if v.nota is not null then
    raise exception 'ya_calificada' using errcode = '42501';
  end if;
  update public.entregas set confirmado_en = null where id = p_entrega;
end;
$$;

revoke all on function public.confirmar_entregas(uuid[]), public.reabrir_entrega(uuid) from public, anon, authenticated;
grant execute on function public.confirmar_entregas(uuid[]), public.reabrir_entrega(uuid) to authenticated;

insert into public.meta_esquema (version, descripcion)
values (13, 'Envío definitivo de tareas');
