-- Pruebas de temas, aperturas y ejercicios (H5). Usan la semilla ficticia de supabase/seed.sql.
begin;
select plan(27);

\set admin '''a0000000-0000-4000-8000-000000000001'''
\set doc1  '''d0000000-0000-4000-8000-000000000001'''
\set doc2  '''d0000000-0000-4000-8000-000000000002'''
\set ana   '''e0000000-0000-4000-8000-000000000001'''
\set carla '''e0000000-0000-4000-8000-000000000003'''
\set elena '''e0000000-0000-4000-8000-000000000005'''
\set secA  '''c0000000-0000-4000-8000-000000000001'''
\set secB  '''c0000000-0000-4000-8000-000000000002'''
\set secC  '''c0000000-0000-4000-8000-000000000003'''

create function pg_temp.como(p_id uuid) returns void language sql as $$
  select set_config('request.jwt.claims', json_build_object('sub', p_id, 'role', 'authenticated')::text, true);
$$;
create function pg_temp.ej(p_titulo text, p_extra jsonb default '{}') returns jsonb language sql as $$
  select jsonb_build_object('tema', 1, 'titulo', p_titulo, 'enunciado', 'Enunciado de prueba',
    'preguntas', '["a) Primera", " ", "b) Segunda"]'::jsonb, 'clave', '{"resolucion": "secreta"}'::jsonb) || p_extra;
$$;

select is((select count(*)::int from public.temas), 14, 'hay 14 temas');

-- ---------------------------------------------------------------- Banco base
select pg_temp.como(:admin);
set local role authenticated;
select is(
  public.guardar_ejercicios(jsonb_build_array(
    pg_temp.ej('Base ambas', '{"base": true}'),
    pg_temp.ej('Base derecho', '{"base": true, "carrera": "derecho"}'),
    pg_temp.ej('Base tema 8', '{"base": true, "tema": 8}')
  )), 3, 'la administradora carga el banco base'
);
select throws_ok(
  $$ select public.guardar_ejercicios(jsonb_build_array(
       pg_temp.ej('Bueno', '{"base": true}'), pg_temp.ej('Sin preguntas', '{"base": true, "preguntas": []}'))) $$,
  '23514', null, 'un lote con un error se rechaza'
);
select is((select count(*)::int from public.ejercicios), 3, 'y no deja nada a medias');
reset role;

-- ---------------------------------------------------------------- Todo cerrado por defecto
select pg_temp.como(:ana);
set local role authenticated;
select is_empty('select * from public.temas', 'sin aperturas, el estudiante no ve ningún tema');
select is_empty('select * from public.ejercicios', 'sin aperturas, el estudiante no ve ejercicios');
select throws_ok(
  format($$ insert into public.aperturas (seccion_id, tema, actividad) values (%L, 1, 'tutor') $$, :secA),
  '42501', null, 'el estudiante no puede abrir temas'
);
select throws_ok(
  $$ select public.guardar_ejercicio(pg_temp.ej('Intruso')) $$,
  '42501', null, 'el estudiante no puede crear ejercicios'
);
reset role;

-- ---------------------------------------------------------------- Docente
select pg_temp.como(:doc1);
set local role authenticated;
insert into public.aperturas (seccion_id, tema, actividad, abre_en, cierra_en) values
  (:secA, 1, 'tutor', now() - interval '1 hour', now() + interval '14 days'),
  (:secA, 8, 'tutor', now() + interval '1 day', null),
  (:secB, 1, 'tutor', now() - interval '1 hour', null);
select throws_ok(
  format($$ insert into public.aperturas (seccion_id, tema, actividad) values (%L, 1, 'tutor') $$, :secC),
  '42501', null, 'un docente no abre temas en la sección de otro'
);
select throws_ok(
  $$ select public.guardar_ejercicio(pg_temp.ej('Base ajena', '{"base": true}')) $$,
  '42501', null, 'un docente no agrega al banco base'
);
select throws_ok(
  $$ select public.guardar_ejercicio(pg_temp.ej('Cambio', jsonb_build_object('id',
       (select id from public.ejercicios where titulo = 'Base ambas')))) $$,
  '42501', 'sin_permiso', 'un docente no modifica el banco base'
);
select lives_ok(
  $$ select public.guardar_ejercicio(pg_temp.ej('Versión propia', jsonb_build_object('reemplaza',
       (select id from public.ejercicios where titulo = 'Base ambas')))) $$,
  'pero sí guarda su versión'
);
select lives_ok($$ select public.guardar_ejercicio(pg_temp.ej('Nuevo propio')) $$, 'y crea ejercicios propios');
select is(
  (select preguntas from public.ejercicios where titulo = 'Nuevo propio'), array['a) Primera', 'b) Segunda'],
  'se descartan las preguntas vacías'
);
select is(
  (select count(*)::int from public.ejercicio_claves where resolucion = 'secreta'), 5,
  'el docente ve las claves del banco base y las suyas'
);
reset role;

-- ---------------------------------------------------------------- Lo que ve cada estudiante
select pg_temp.como(:ana);
set local role authenticated;
select results_eq('select numero::int from public.temas', array[1], 've el tema abierto, no el que abre mañana');
select is((select count(*)::int from public.aperturas), 1, 'tampoco ve la fecha futura ni otras secciones');
select results_eq(
  'select titulo from public.ejercicios order by titulo',
  array['Base derecho', 'Nuevo propio', 'Versión propia'],
  've la versión de su docente en lugar de la original'
);
select is_empty('select * from public.ejercicio_claves', 'nunca ve las claves');
reset role;

select pg_temp.como(:carla);
set local role authenticated;
select results_eq(
  'select titulo from public.ejercicios order by titulo', array['Nuevo propio', 'Versión propia'],
  'de Psicología no ve los ejercicios de Derecho'
);
reset role;

-- ---------------------------------------------------------------- Otro docente no se ve afectado
select pg_temp.como(:doc2);
set local role authenticated;
insert into public.aperturas (seccion_id, tema, actividad, abre_en) values (:secC, 1, 'tutor', now() - interval '1 hour');
select is(
  (select count(*)::int from public.ejercicios where docente_id is not null), 0,
  'un docente no ve los ejercicios propios de otro'
);
insert into public.ejercicios_ocultos (docente_id, ejercicio_id)
select :doc2, id from public.ejercicios where titulo = 'Base derecho';
reset role;

select pg_temp.como(:elena);
set local role authenticated;
select results_eq(
  'select titulo from public.ejercicios', array['Base ambas'],
  'en la otra sección sigue el original, sin el que su docente ocultó'
);
reset role;

-- ---------------------------------------------------------------- Cierre
select pg_temp.como(:doc1);
set local role authenticated;
update public.aperturas set abre_en = now() - interval '2 hours', cierra_en = now() - interval '1 hour'
where seccion_id = :secA and tema = 1;
reset role;
select pg_temp.como(:ana);
set local role authenticated;
select is_empty('select * from public.ejercicios', 'al cerrar, el estudiante deja de ver los ejercicios');
select is((select count(*)::int from public.temas), 1, 'pero el tema sigue en su lista, como cerrado');
reset role;

-- ---------------------------------------------------------------- Reglas
select throws_ok(
  format($$ insert into public.aperturas values (%L, 2, 'tutor', now(), now() - interval '1 day') $$, :secA),
  '23514', null, 'no se puede cerrar antes de abrir'
);
select throws_ok(
  format($$ insert into public.ejercicios (docente_id, reemplaza, tema, titulo, enunciado, preguntas)
     select %L, id, 1, 'x', 'x', array['x'] from public.ejercicios where titulo = 'Nuevo propio' $$, :doc2),
  '23514', 'solo_se_reemplaza_el_banco_base', 'solo se reemplazan ejercicios del banco base'
);
set local role anon;
select throws_ok('select * from public.temas', '42501', null, 'sin sesión no se lee nada');

select * from finish();
rollback;
