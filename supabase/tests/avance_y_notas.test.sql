-- Pruebas del avance y la nota ajustada (H5). Usan la semilla ficticia de supabase/seed.sql.
begin;
select plan(31);

\set doc1  '''d0000000-0000-4000-8000-000000000001'''
\set doc2  '''d0000000-0000-4000-8000-000000000002'''
\set admin '''a0000000-0000-4000-8000-000000000001'''
\set ana   '''e0000000-0000-4000-8000-000000000001'''
\set secA  '''c0000000-0000-4000-8000-000000000001'''
\set secC  '''c0000000-0000-4000-8000-000000000003'''

create function pg_temp.como(p_id uuid) returns void language sql as $$
  select set_config('request.jwt.claims', json_build_object('sub', p_id, 'role', 'authenticated')::text, true);
$$;
create function pg_temp.dato(p_unidad int, p_campo text) returns text language sql as $$
  select (r.unidades -> (p_unidad - 1)) ->> p_campo
  from public.registro_notas('c0000000-0000-4000-8000-000000000001') r where r.correo = 't0000001@ejemplo.test';
$$;

-- Escenario propio: sin el banco local ni datos de otras pruebas.
delete from public.entregas;
delete from public.ejercicios;
delete from public.avances;
delete from public.metas_unidad;
delete from public.aperturas where seccion_id in (:secA, :secC);
update public.perfiles set carrera = 'derecho' where id = :ana;
insert into public.ejercicios (id, docente_id, tema, carrera, titulo, enunciado, preguntas) values
  ('f1000000-0000-4000-8000-000000000001', null, 1, 'derecho', 'D1', 'x', '{a}'),
  ('f1000000-0000-4000-8000-000000000002', null, 1, 'derecho', 'D2', 'x', '{a}'),
  ('f1000000-0000-4000-8000-000000000003', null, 1, null, 'Ambas', 'x', '{a}'),
  ('f1000000-0000-4000-8000-000000000004', null, 2, 'derecho', 'D3', 'x', '{a}'),
  ('f1000000-0000-4000-8000-000000000005', null, 1, 'psicologia', 'P1', 'x', '{a}'),
  ('f1000000-0000-4000-8000-000000000006', :doc2, 1, null, 'De otro docente', 'x', '{a}'),
  ('f1000000-0000-4000-8000-000000000007', null, 3, 'derecho', 'Aún cerrado', 'x', '{a}'),
  ('f1000000-0000-4000-8000-000000000008', null, 4, 'derecho', 'Programado', 'x', '{a}');
insert into public.aperturas (seccion_id, tema, actividad, abre_en, cierra_en) values
  (:secA, 1, 'tutor', now() - interval '3 days', now() - interval '1 day'),
  (:secA, 2, 'tutor', now() - interval '3 days', null),
  (:secA, 4, 'tutor', now() + interval '3 days', null),
  (:secA, 8, 'certificacion', now() - interval '3 days', null);

select pg_temp.como(:doc1);
set local role authenticated;
select is((select count(*)::int from public.registro_notas(:secA)),
  (select count(*)::int from public.matriculas where seccion_id = :secA), 'una fila por matrícula');
select is((select jsonb_array_length(unidades) from public.registro_notas(:secA) limit 1), 4, 'con las cuatro unidades');
select is(pg_temp.dato(1, 'exigidos'), '4',
  'cuenta lo ya abierto para su carrera, aunque el tema cerró; no lo programado, lo cerrado ni lo de otro docente');
select is(pg_temp.dato(1, 'avance'), '0', 'sin entregas, avance 0');
select is(pg_temp.dato(1, 'nota_ajustada'), null, 'y sin nota: no es lo mismo que un cero');
select is(pg_temp.dato(2, 'avance'), null, 'una unidad sin abrir no tiene avance');
reset role;

insert into public.entregas (seccion_id, estudiante_id, ejercicio_id, tema, titulo, enunciado, preguntas, fotos, nota, calificado_en) values
  (:secA, :ana, 'f1000000-0000-4000-8000-000000000001', 1, 'D1', 'x', '{a}', '{f.jpg}', 17, now()),
  (:secA, :ana, 'f1000000-0000-4000-8000-000000000003', 1, 'Ambas', 'x', '{a}', '{f.jpg}', 14, now()),
  (:secA, :ana, 'f1000000-0000-4000-8000-000000000004', 2, 'D3', 'x', '{a}', '{f.jpg}', null, null);

set local role authenticated;
select is(pg_temp.dato(1, 'entregados'), '3', 'cuenta lo entregado');
select is(pg_temp.dato(1, 'calificados'), '2', 'y aparte lo calificado');
select is(pg_temp.dato(1, 'avance'), '50', 'el avance usa solo lo calificado: 2 de 4');
select is(pg_temp.dato(1, 'promedio'), '15.5', 'promedio de lo calificado');
select is(pg_temp.dato(1, 'nota_ajustada'), '7.8', 'nota ajustada = 15,5 × 50 %');

insert into public.metas_unidad values (:secA, 1, 2);
select is(pg_temp.dato(1, 'exigidos'), '2', 'la meta del docente reemplaza a lo abierto');
select is(pg_temp.dato(1, 'nota_ajustada'), '15.5', 'al cumplir la meta, la nota es el promedio');
update public.metas_unidad set ejercicios = 1 where seccion_id = :secA and unidad = 1;
select is(pg_temp.dato(1, 'avance'), '100', 'hacer más de lo pedido no pasa de 100 %');
select is(pg_temp.dato(1, 'con_meta'), 'true', 'e indica que el 100 % es una meta');
delete from public.metas_unidad where seccion_id = :secA;

insert into public.ejercicios_ocultos (docente_id, ejercicio_id) values (:doc1, 'f1000000-0000-4000-8000-000000000001');
select is(pg_temp.dato(1, 'exigidos'), '3', 'lo que el docente oculta deja de exigirse');
select is(pg_temp.dato(1, 'calificados'), '2', 'pero lo ya calificado se conserva');
insert into public.ejercicios_ocultos (docente_id, ejercicio_id)
select :doc1, e.id from public.ejercicios e where e.docente_id is null on conflict do nothing;
select is(pg_temp.dato(1, 'nota_ajustada'), '15.5', 'si oculta todos, vale el promedio de lo calificado');
select throws_ok(format('insert into public.metas_unidad values (%L, 1, 0)', :secA), '23514', null, 'la meta no puede ser cero');
select is(pg_temp.dato(3, 'certificaciones'), '1', 'informa las certificaciones abiertas');
reset role;

insert into public.avances (estudiante_id, seccion_id, certificacion, retos, completado_en)
values (:ana, :secA, 'modelado-exponencial', (select retos from public.certificaciones where clave = 'modelado-exponencial'), now());
set local role authenticated;
select is(pg_temp.dato(3, 'certificaciones_completas'), '1', 'y las completadas');
select is(pg_temp.dato(3, 'nota_ajustada'), null, 'que no dan nota');
reset role;

select pg_temp.como(:doc2);
set local role authenticated;
select throws_ok(format('select * from public.registro_notas(%L)', :secA), '42501', 'sin_permiso', 'otro docente no ve el registro');
select throws_ok(format('insert into public.metas_unidad values (%L, 1, 3)', :secA), '42501', null, 'ni cambia sus metas');
reset role;
select pg_temp.como(:ana);
set local role authenticated;
select throws_ok(format('select * from public.registro_notas(%L)', :secA), '42501', 'sin_permiso', 'el estudiante tampoco');
select is(public.mi_avance(:secA) -> 0 ->> 'nota_ajustada', '15.5', 'pero ve su propia nota ajustada, la misma que ve su docente');
select is(public.mi_avance(:secA) -> 2 ->> 'certificaciones_completas', '1', 'y sus certificaciones');
select is(jsonb_typeof(public.mi_avance(:secA)) || jsonb_array_length(public.mi_avance(:secA)), 'array4', 'solo sus cuatro unidades, sin filas de otros');
select throws_ok(format('select public.mi_avance(%L)', :secC), '42501', 'sin_permiso', 'no la de una sección ajena');
select throws_ok(format('select * from public.calcular_notas(%L, null)', :secA), '42501', null, 'ni puede llamar al cálculo interno');
reset role;
select pg_temp.como(:admin);
set local role authenticated;
select isnt_empty(format('select * from public.registro_notas(%L)', :secA), 'la administradora sí');
reset role;

select * from finish();
rollback;
