-- Revierte supabase/migrations/20261224010000_entregas.sql
-- Borra entregas y notas: exporta esos datos antes si importan.
-- El almacén «entregas» y sus fotos no se borran aquí: Supabase solo lo permite desde su API o su panel.
-- Sin estas políticas, nadie con cuenta de estudiante o docente puede leerlo.
delete from public.meta_esquema where version = 6;

drop policy if exists entregas_fotos_subir on storage.objects;
drop policy if exists entregas_fotos_leer on storage.objects;
drop policy if exists entregas_fotos_borrar on storage.objects;

create or replace function public.puede_ver_ejercicio(p_ejercicio uuid)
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

drop function if exists public.calificar_entrega(uuid, integer, text, timestamptz);
drop function if exists public.entregar(uuid, uuid, text[]);
drop function if exists public.borra_foto(text);
drop function if exists public.lee_foto(text);
drop function if exists public.sube_foto(text);
drop function if exists public.ejercicio_abierto_en(uuid, uuid);
drop table if exists public.entregas;
