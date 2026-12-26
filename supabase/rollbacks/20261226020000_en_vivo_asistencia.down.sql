-- Revierte 20261226020000_en_vivo_asistencia.sql.
delete from public.meta_esquema where version = 16;
drop function if exists public.asistencia_sala(uuid);

create or replace function public.resumen_sala(p_sala uuid)
returns jsonb
language plpgsql stable security definer set search_path = ''
as $$
declare
  v public.salas;
begin
  select * into v from public.salas where id = p_sala;
  if not found or not (
    public.es_admin() or public.dicta_seccion(v.seccion_id)
    or exists (select 1 from public.sala_participantes where sala_id = v.id and estudiante_id = auth.uid())
  ) then
    raise exception 'sin_permiso' using errcode = '42501';
  end if;
  if v.estado <> 'terminada' then
    raise exception 'sala_abierta' using errcode = '55000';
  end if;
  return jsonb_build_object(
    'participantes', (select count(*) from public.sala_participantes where sala_id = v.id),
    'preguntas', coalesce((
      select jsonb_agg(jsonb_build_object(
        'numero', q.numero,
        'enunciado', q.enunciado,
        'pista', q.pista,
        'correcta', q.opciones[q.correcta],
        'explicacion', q.explicacion,
        'aciertos', (select count(*) from public.sala_respuestas s
          where s.sala_id = v.id and s.pregunta = q.numero and s.correcta),
        'mi_respuesta', q.opciones[r.opcion],
        'acerte', coalesce(r.correcta, false)
      ) order by q.numero)
      from public.relampago_preguntas q
      left join public.sala_respuestas r
        on r.sala_id = v.id and r.pregunta = q.numero and r.estudiante_id = auth.uid()
      where q.tema = v.tema and q.ronda = v.ronda
        -- La última no cuenta si la sala terminó antes de que apareciera.
        and (q.numero < v.pregunta or (q.numero = v.pregunta and v.cierra_en > v.inicia_en))
    ), '[]'::jsonb)
  );
end;
$$;
