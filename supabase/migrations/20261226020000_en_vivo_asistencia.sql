-- H3 · En vivo: quiénes entraron, quiénes faltan y tema del repaso (ADR-0018).
-- Reversión: supabase/rollbacks/20261226020000_en_vivo_asistencia.down.sql
--
-- Principios:
--   * La lista de quiénes faltan es solo para quien dicta la sección; no se proyecta.
--   * Quienes entraron se muestran como en el ranking: nombre e inicial, sin correos.

create function public.asistencia_sala(p_sala uuid)
returns jsonb
language plpgsql stable security definer set search_path = ''
as $$
declare
  v public.salas;
begin
  select * into v from public.salas where id = p_sala;
  if not found or not (public.es_admin() or public.dicta_seccion(v.seccion_id)) then
    raise exception 'sin_permiso' using errcode = '42501';
  end if;
  return jsonb_build_object(
    'matriculados', (select count(*) from public.matriculas where seccion_id = v.seccion_id),
    'entraron', coalesce((
      select jsonb_agg(public.nombre_para_ranking(f) order by p.entro_en desc, f.id)
      from public.sala_participantes p join public.perfiles f on f.id = p.estudiante_id
      where p.sala_id = v.id
    ), '[]'::jsonb),
    'faltan', coalesce((
      select jsonb_agg(jsonb_build_object('nombre', x.nombre, 'con_cuenta', x.con_cuenta) order by x.nombre)
      from (
        select m.estudiante_id is not null as con_cuenta,
          coalesce(
            nullif(trim(concat_ws(' ', f.nombres, f.apellidos)), ''),
            nullif(trim(m.nombres_moodle), ''),
            m.correo) as nombre
        from public.matriculas m left join public.perfiles f on f.id = m.estudiante_id
        where m.seccion_id = v.seccion_id and not exists (
          select 1 from public.sala_participantes p where p.sala_id = v.id and p.estudiante_id = m.estudiante_id)
      ) x
    ), '[]'::jsonb)
  );
end;
$$;

revoke all on function public.asistencia_sala(uuid) from public, anon, authenticated;
grant execute on function public.asistencia_sala(uuid) to authenticated;

-- Igual que antes, más `tema`: con él, el estudiante puede ir a practicar lo que falló.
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
    'tema', v.tema,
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

insert into public.meta_esquema (version, descripcion)
values (16, 'En vivo: asistencia a la sala y tema del repaso (H3)');
