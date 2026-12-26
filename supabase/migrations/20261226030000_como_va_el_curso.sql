-- H6 · Tablero «Cómo va el curso» para la administradora y el responsable de asignatura (ADR-0016).
-- Reversión: supabase/rollbacks/20261226030000_como_va_el_curso.down.sql
--
-- Principios:
--   * Solo totales: nunca nombres ni notas de estudiantes.
--   * No guarda datos nuevos: todo sale de lo que la plataforma ya registra.
--   * El porcentaje de aciertos se entrega desde 10 estudiantes; con menos no dice nada del tema
--     y podría señalar a una persona.

-- Sin periodo, elige el que está en curso. El responsable recibe solo los periodos a su cargo.
create function public.como_va_el_curso(p_periodo uuid default null)
returns jsonb
language plpgsql stable security definer set search_path = ''
as $$
declare
  v_admin boolean := public.es_admin();
  v_hoy date := public.hoy();
  v_periodos uuid[];
  v public.periodos;
begin
  select coalesce(array_agg(id), '{}') into v_periodos
  from public.periodos where v_admin or public.es_responsable_de(id);
  if (not v_admin and cardinality(v_periodos) = 0) or (p_periodo is not null and not p_periodo = any (v_periodos)) then
    raise exception 'solo_administrador' using errcode = '42501';
  end if;

  select * into v from public.periodos
  where id = any (v_periodos) and (p_periodo is null or id = p_periodo)
  order by (v_hoy between inicio and fin) desc, activo desc, inicio desc
  limit 1;

  return (
    with seccion as (
      select s.* from public.secciones s where s.periodo_id = v.id
    ),
    alumno as (
      select m.seccion_id, m.estudiante_id
      from public.matriculas m join seccion s on s.id = m.seccion_id
    ),
    abierto as (
      -- Lo que la sección ya abrió, aunque después haya cerrado.
      select a.seccion_id, a.tema, a.actividad
      from public.aperturas a join seccion s on s.id = a.seccion_id
      where a.abre_en <= now()
    ),
    tarea as (
      select e.seccion_id, e.estudiante_id, e.tema, e.enviado_en, e.nota
      from public.entregas e join alumno using (seccion_id, estudiante_id)
    ),
    certificacion as (
      select a.seccion_id, a.estudiante_id, c.tema, a.actualizado_en
      from public.avances a
      join alumno using (seccion_id, estudiante_id)
      join public.certificaciones c on c.clave = a.certificacion
    ),
    actividad as (
      select seccion_id, estudiante_id, enviado_en as en from tarea
      union all
      select seccion_id, estudiante_id, actualizado_en from certificacion
      union all
      select l.seccion_id, l.estudiante_id, sp.entro_en
      from public.sala_participantes sp
      join public.salas sa on sa.id = sp.sala_id
      join alumno l on l.seccion_id = sa.seccion_id and l.estudiante_id = sp.estudiante_id
    ),
    en_vivo as (
      select sa.tema, count(*) as respuestas, count(*) filter (where r.correcta) as correctas,
             count(distinct r.estudiante_id) as estudiantes
      from public.sala_respuestas r
      join public.salas sa on sa.id = r.sala_id
      join alumno l on l.seccion_id = sa.seccion_id and l.estudiante_id = r.estudiante_id
      group by sa.tema
    )
    select jsonb_build_object(
      'hoy', v_hoy,
      'periodo', case when v.id is not null then
        jsonb_build_object('id', v.id, 'nombre', v.nombre, 'inicio', v.inicio, 'fin', v.fin) end,
      'periodos', (
        select coalesce(jsonb_agg(jsonb_build_object('id', p.id, 'nombre', p.nombre) order by p.inicio desc), '[]')
        from public.periodos p where p.id = any (v_periodos)
      ),
      'secciones', (
        select coalesce(jsonb_agg(jsonb_build_object(
          'id', s.id,
          'nombre', s.nombre,
          'modalidad', s.modalidad,
          'docente', coalesce(nullif(trim(d.nombres || ' ' || d.apellidos), ''), d.correo),
          'correo', d.correo,
          'soy_yo', d.id = auth.uid(),
          'estudiantes', (select count(*) from alumno l where l.seccion_id = s.id),
          'ingresaron', (select count(*) from alumno l where l.seccion_id = s.id and l.estudiante_id is not null),
          'activos', (select count(distinct x.estudiante_id) from actividad x
            where x.seccion_id = s.id and x.en > now() - interval '7 days'),
          'participaron', (select count(distinct x.estudiante_id) from actividad x where x.seccion_id = s.id),
          'temas_abiertos', (select coalesce(jsonb_agg(distinct b.tema), '[]') from abierto b where b.seccion_id = s.id),
          'por_calificar', (select count(*) from tarea t where t.seccion_id = s.id and t.nota is null),
          'espera_desde', (select min(t.enviado_en) from tarea t where t.seccion_id = s.id and t.nota is null)
        ) order by d.apellidos, d.nombres, s.nombre), '[]')
        from seccion s join public.perfiles d on d.id = s.docente_id
      ),
      'temas', (
        select jsonb_agg(jsonb_build_object(
          'numero', t.numero,
          'titulo', t.titulo,
          'semana_presencial', t.semana_presencial,
          'semana_semipresencial', t.semana_semipresencial,
          'respondieron', coalesce(r.estudiantes, 0),
          'aciertos', case when r.estudiantes >= 10 then round(100.0 * r.correctas / r.respuestas) end,
          -- Cuántos podían usar cada recurso, porque su sección lo abrió, y cuántos lo usaron.
          'tareas_alcance', (select count(*) from alumno l join abierto b using (seccion_id)
            where b.tema = t.numero and b.actividad = 'tutor'),
          'tareas_uso', (select count(distinct x.estudiante_id) from tarea x where x.tema = t.numero),
          'certificacion_alcance', (select count(*) from alumno l join abierto b using (seccion_id)
            where b.tema = t.numero and b.actividad = 'certificacion'),
          'certificacion_uso', (select count(distinct x.estudiante_id) from certificacion x where x.tema = t.numero)
        ) order by t.numero)
        from public.temas t left join en_vivo r on r.tema = t.numero
      )
    )
  );
end;
$$;

revoke all on function public.como_va_el_curso(uuid) from public, anon, authenticated;
grant execute on function public.como_va_el_curso(uuid) to authenticated;

insert into public.meta_esquema (version, descripcion)
values (17, 'Tablero «Cómo va el curso» (H6)');
