-- Revierte supabase/migrations/20261225020000_mi_avance.sql
-- No borra datos: devuelve `registro_notas` a su versión anterior.
delete from public.meta_esquema where version = 10;
drop function if exists public.mi_avance(uuid);
create or replace function public.registro_notas(p_seccion uuid)
returns table (
  matricula_id uuid, estudiante_id uuid, correo text, nombre text, carrera public.carrera, grupo text, unidades jsonb
)
language plpgsql stable security definer set search_path = ''
as $$
begin
  if not (public.es_admin() or public.dicta_seccion(p_seccion)) then
    raise exception 'sin_permiso' using errcode = '42501';
  end if;

  return query
  with abiertos as (
    -- Lo que la sección ya abrió, aunque después haya cerrado. Mismas reglas que `ejercicio_abierto_en`.
    select e.carrera, t.unidad
    from public.secciones s
    join public.aperturas a on a.seccion_id = s.id and a.actividad = 'tutor' and a.abre_en <= now()
    join public.temas t on t.numero = a.tema
    join public.ejercicios e on e.tema = t.numero and (e.docente_id is null or e.docente_id = s.docente_id)
    where s.id = p_seccion
      and not exists (
        select 1 from public.ejercicios_ocultos o where o.ejercicio_id = e.id and o.docente_id = s.docente_id
      )
      and not exists (
        select 1 from public.ejercicios v where v.reemplaza = e.id and v.docente_id = s.docente_id
      )
  ),
  entregado as (
    select n.estudiante_id, t.unidad, count(*) as entregas, count(n.nota) as calificadas, avg(n.nota) as promedio
    from public.entregas n join public.temas t on t.numero = n.tema
    where n.seccion_id = p_seccion
    group by 1, 2
  ),
  certificacion as (
    select c.clave, c.retos, t.unidad
    from public.certificaciones c
    join public.temas t on t.numero = c.tema
    join public.aperturas a
      on a.tema = c.tema and a.seccion_id = p_seccion and a.actividad = 'certificacion' and a.abre_en <= now()
  ),
  calculo as (
    select
      m.id as matricula, u.unidad, mu.ejercicios as meta,
      (select count(*) from abiertos b
        where b.unidad = u.unidad
          and (b.carrera is null or p.carrera is null or p.carrera = 'otra' or b.carrera = p.carrera)) as abiertos,
      coalesce(d.entregas, 0) as entregas, coalesce(d.calificadas, 0) as calificadas, d.promedio,
      (select count(*) from certificacion c where c.unidad = u.unidad) as cert_total,
      (select count(*) from certificacion c join public.avances v on v.certificacion = c.clave
        where c.unidad = u.unidad and v.seccion_id = p_seccion and v.estudiante_id = m.estudiante_id
          and v.completado_en is not null) as cert_completas
    from public.matriculas m
    cross join (select distinct t.unidad from public.temas t) u
    left join public.perfiles p on p.id = m.estudiante_id
    left join public.metas_unidad mu on mu.seccion_id = p_seccion and mu.unidad = u.unidad
    left join entregado d on d.estudiante_id = m.estudiante_id and d.unidad = u.unidad
    where m.seccion_id = p_seccion
  ),
  avance as (
    select k.*, coalesce(k.meta, k.abiertos) as exigidos,
      case
        when coalesce(k.meta, k.abiertos) > 0 then least(1, k.calificadas::numeric / coalesce(k.meta, k.abiertos))
        when k.calificadas > 0 then 1 -- ya no se exige nada, pero lo calificado vale
      end as proporcion
    from calculo k
  )
  select
    m.id, m.estudiante_id, m.correo,
    coalesce(nullif(trim(concat_ws(' ', p.nombres, p.apellidos)), ''), nullif(trim(m.nombres_moodle), ''), m.correo),
    p.carrera, m.grupo_moodle,
    (select jsonb_agg(jsonb_build_object(
        'unidad', a.unidad,
        'exigidos', a.exigidos,
        'entregados', a.entregas,
        'calificados', a.calificadas,
        'avance', round(a.proporcion * 100),
        'promedio', round(a.promedio, 1),
        'nota_ajustada', round(a.promedio * a.proporcion, 1),
        'certificaciones', a.cert_total,
        'certificaciones_completas', a.cert_completas
      ) order by a.unidad)
      from avance a where a.matricula = m.id)
  from public.matriculas m
  left join public.perfiles p on p.id = m.estudiante_id
  where m.seccion_id = p_seccion;
end;
$$;
drop function if exists public.calcular_notas(uuid, uuid);
