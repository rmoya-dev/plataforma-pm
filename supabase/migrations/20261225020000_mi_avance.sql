-- H5 · El estudiante ve su avance y su nota ajustada por unidad (ADR-0013).
-- Reversión: supabase/rollbacks/20261225020000_mi_avance.down.sql
--
-- Principios:
--   * Un solo cálculo para docente y estudiante: ambos ven el mismo número.
--   * El estudiante recibe solo sus cuatro resúmenes; nunca datos de otra persona.

-- El cálculo de la v8, ahora interno y con filtro opcional por estudiante. No comprueba permisos:
-- eso lo hacen las dos funciones que lo usan.
create function public.calcular_notas(p_seccion uuid, p_estudiante uuid)
returns table (
  matricula_id uuid, estudiante_id uuid, correo text, nombre text, carrera public.carrera, grupo text, unidades jsonb
)
language sql stable security definer set search_path = ''
as $$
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
    where m.seccion_id = p_seccion and (p_estudiante is null or m.estudiante_id = p_estudiante)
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
        'con_meta', a.meta is not null,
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
  where m.seccion_id = p_seccion and (p_estudiante is null or m.estudiante_id = p_estudiante);
$$;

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
  return query select * from public.calcular_notas(p_seccion, null);
end;
$$;

create function public.mi_avance(p_seccion uuid)
returns jsonb
language plpgsql stable security definer set search_path = ''
as $$
begin
  if auth.uid() is null or not public.esta_matriculado(p_seccion) then
    raise exception 'sin_permiso' using errcode = '42501';
  end if;
  return (select c.unidades from public.calcular_notas(p_seccion, auth.uid()) c);
end;
$$;

revoke all on function public.calcular_notas(uuid, uuid), public.mi_avance(uuid) from public, anon, authenticated;
grant execute on function public.mi_avance(uuid) to authenticated;

insert into public.meta_esquema (version, descripcion)
values (10, 'El estudiante ve su avance y su nota ajustada (H5)');
