-- Revierte supabase/migrations/20261225030000_pistas_relampago.sql
-- Borra las pistas; las rondas, salas y respuestas quedan igual.
delete from public.meta_esquema where version = 11;
create or replace function public.ver_sala(p_seccion uuid)
returns jsonb
language plpgsql stable security definer set search_path = ''
as $$
declare
  v public.salas;
  q public.relampago_preguntas;
  r public.sala_respuestas;
  v_docente boolean := public.es_admin() or public.dicta_seccion(p_seccion);
  v_total integer;
  v_orden integer[];
  v_cerrada boolean;
  v_pregunta jsonb;
  v_ranking jsonb;
  v_yo jsonb;
begin
  if not (v_docente or public.esta_matriculado(p_seccion)) then
    raise exception 'sin_permiso' using errcode = '42501';
  end if;
  -- La abierta; si no hay, la última, por un rato, para ver los resultados.
  select * into v from public.salas
  where seccion_id = p_seccion
    and (estado <> 'terminada' and abierta_en > now() - interval '4 hours'
      or terminada_en > now() - interval '2 hours')
  order by (estado <> 'terminada') desc, abierta_en desc limit 1;
  if not found then
    return jsonb_build_object('ahora', now(), 'sala', null);
  end if;

  select count(*) into v_total from public.relampago_preguntas where tema = v.tema and ronda = v.ronda;
  v_cerrada := v.estado = 'terminada' or coalesce(now() >= v.cierra_en, false);

  if v.estado = 'en_curso' then
    select * into q from public.relampago_preguntas where tema = v.tema and ronda = v.ronda and numero = v.pregunta;
    select * into r from public.sala_respuestas
      where sala_id = v.id and estudiante_id = auth.uid() and pregunta = v.pregunta;
    v_orden := public.orden_de_opciones(v.secreto, auth.uid(), v.pregunta, cardinality(q.opciones));
    v_pregunta := jsonb_build_object(
      'numero', v.pregunta,
      'enunciado', q.enunciado,
      'opciones', (select jsonb_agg(q.opciones[o] order by n) from unnest(v_orden) with ordinality t (o, n)),
      'inicia_en', v.inicia_en,
      'cierra_en', v.cierra_en,
      'mi_opcion', array_position(v_orden, r.opcion::integer),
      'respondieron', (select count(*) from public.sala_respuestas where sala_id = v.id and pregunta = v.pregunta),
      'solucion', case when v_cerrada then jsonb_build_object(
        'correcta', array_position(v_orden, q.correcta::integer),
        'explicacion', q.explicacion,
        'mis_puntos', r.puntos,
        'elegidas', (
          select jsonb_agg(
            (select count(*) from public.sala_respuestas s
              where s.sala_id = v.id and s.pregunta = v.pregunta and s.opcion = o) order by n)
          from unnest(v_orden) with ordinality t (o, n))
      ) end
    );
  end if;

  if v_cerrada then
    with suma as (
      select p.estudiante_id, coalesce(sum(s.puntos), 0) as puntos,
        count(*) filter (where s.correcta) as aciertos,
        coalesce(sum(s.milisegundos) filter (where s.correcta), 0) as ms
      from public.sala_participantes p
      left join public.sala_respuestas s on s.sala_id = p.sala_id and s.estudiante_id = p.estudiante_id
      where p.sala_id = v.id
      group by p.estudiante_id
    ),
    puesto as (
      select suma.*, public.nombre_para_ranking(f) as nombre,
        row_number() over (order by puntos desc, aciertos desc, ms, public.nombre_para_ranking(f), f.id) as n
      from suma join public.perfiles f on f.id = suma.estudiante_id
    )
    select
      jsonb_agg(jsonb_build_object('puesto', n, 'nombre', nombre, 'puntos', puntos, 'aciertos', aciertos,
        'yo', estudiante_id = auth.uid()) order by n) filter (where n <= 10),
      (jsonb_agg(jsonb_build_object('puesto', n, 'puntos', puntos, 'aciertos', aciertos))
        filter (where estudiante_id = auth.uid())) -> 0
    into v_ranking, v_yo from puesto;
  end if;

  return jsonb_build_object(
    'ahora', now(),
    'sala', jsonb_build_object(
      'id', v.id,
      'estado', v.estado,
      'titulo', (select titulo from public.relampago_rondas where tema = v.tema and ronda = v.ronda),
      'segundos', v.segundos,
      'total', v_total,
      'participantes', (select count(*) from public.sala_participantes where sala_id = v.id),
      'entre', exists (select 1 from public.sala_participantes where sala_id = v.id and estudiante_id = auth.uid()),
      'pregunta', v_pregunta,
      'ranking', coalesce(v_ranking, '[]'::jsonb),
      'yo', v_yo
    )
  );
end;
$$;
alter table public.relampago_preguntas drop column if exists pista;
