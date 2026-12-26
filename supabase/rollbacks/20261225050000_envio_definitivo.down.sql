-- Revierte supabase/migrations/20261225050000_envio_definitivo.sql
-- Se pierde qué envíos estaban confirmados; las entregas, fotos y notas quedan igual.
delete from public.meta_esquema where version = 13;
drop function if exists public.reabrir_entrega(uuid);
drop function if exists public.confirmar_entregas(uuid[]);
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
  where t.nota is null
  returning t.id into v_id;
  if v_id is null then
    raise exception 'ya_calificada' using errcode = '42501';
  end if;
  return v_id;
end;
$$;
alter table public.entregas drop column if exists confirmado_en;
