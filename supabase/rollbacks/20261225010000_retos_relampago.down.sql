-- Revierte supabase/migrations/20261225010000_retos_relampago.sql
-- ATENCIÓN: borra las salas, sus resultados y el nombre elegido para el ranking.
delete from public.meta_esquema where version = 9;
drop policy if exists escuchar_seccion on realtime.messages;
drop function if exists public.sala_que_controlo(uuid);
drop table if exists public.sala_respuestas, public.sala_participantes, public.salas,
  public.relampago_preguntas, public.relampago_rondas;
drop function if exists
  public.palabras_de_mi_nombre(), public.mi_nombre_ranking(), public.elegir_nombre_ranking(integer, integer),
  public.abrir_sala(uuid, smallint, smallint, smallint), public.avanzar_sala(uuid, smallint),
  public.cerrar_pregunta(uuid, smallint), public.terminar_sala(uuid),
  public.orden_de_opciones(uuid, uuid, smallint, integer), public.entrar_sala(uuid),
  public.responder_relampago(uuid, smallint, integer), public.ver_sala(uuid), public.escucha_seccion(text),
  public.avisar_sala();
drop type if exists public.estado_sala;

create or replace function public.ranking_nombres(p_seccion uuid)
returns table (estudiante_id uuid, nombre_ranking text)
language sql stable security definer set search_path = ''
as $$
  select p.id,
         trim(split_part(trim(p.nombres), ' ', 1)
              || case when trim(p.apellidos) <> '' then ' ' || upper(left(trim(p.apellidos), 1)) || '.' else '' end)
  from public.matriculas m
  join public.perfiles p on p.id = m.estudiante_id
  where m.seccion_id = p_seccion
    and (public.esta_matriculado(p_seccion) or public.dicta_seccion(p_seccion) or public.es_admin());
$$;
drop function if exists public.nombre_para_ranking(public.perfiles);
alter table public.perfiles drop column if exists nombre_ranking;
