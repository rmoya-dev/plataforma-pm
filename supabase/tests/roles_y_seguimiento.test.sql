-- Pruebas de roles con vigencia y seguimiento a docentes (H6, ADR-0016). Usan la semilla ficticia.
begin;
select plan(37);

\set admin '''a0000000-0000-4000-8000-000000000001'''
\set doc1  '''d0000000-0000-4000-8000-000000000001'''
\set doc2  '''d0000000-0000-4000-8000-000000000002'''
\set est1  '''e0000000-0000-4000-8000-000000000001'''

create function pg_temp.como(p_id uuid) returns void language sql as $$
  select set_config('request.jwt.claims', json_build_object('sub', p_id, 'role', 'authenticated')::text, true);
$$;
create function pg_temp.ficha(p_correo text) returns jsonb language sql as $$
  select f from jsonb_array_elements(public.seguimiento_docentes()) f where f ->> 'correo' = p_correo;
$$;

-- Fechas relativas: la prueba no depende del día en que se ejecute.
update public.periodos set nombre = 'Vigente', inicio = public.hoy() - 30, fin = public.hoy() + 30;
insert into public.periodos (id, nombre, inicio, fin) values
  ('b0000000-0000-4000-8000-000000000008', 'Pasado', public.hoy() - 200, public.hoy() - 100),
  ('b0000000-0000-4000-8000-000000000009', 'Futuro', public.hoy() + 60, public.hoy() + 160);
\set vigente '''b0000000-0000-4000-8000-000000000001'''
\set pasado  '''b0000000-0000-4000-8000-000000000008'''
\set futuro  '''b0000000-0000-4000-8000-000000000009'''

-- ---------------------------------------------------------------- Nombrar
select pg_temp.como(:doc1);
set local role authenticated;
select throws_ok('select public.seguimiento_docentes()', '42501', 'solo_administrador', 'un docente no ve el seguimiento');
select throws_ok(format('select public.asignar_responsable(%L, %L)', 'docente.uno@ejemplo.test', :vigente),
  '42501', 'solo_administrador', 'un docente no se nombra responsable');
select throws_ok('select * from public.historial_cargos', '42501', null, 'el historial no se lee directamente');
select throws_ok('select * from public.uso_docentes', '42501', null, 'el uso no se lee directamente');
select throws_ok('select * from public.responsables', '42501', null, 'los responsables no se leen directamente');

select pg_temp.como(:admin);
select throws_ok(format('select public.asignar_responsable(%L, %L)', 'docente.uno@ejemplo.test', :pasado),
  '22023', 'periodo_no_vigente', 'no se nombra responsable de un periodo terminado');
select throws_ok(format('select public.asignar_responsable(%L, %L)', 'admin@ejemplo.test', :vigente),
  '22023', 'ya_es_administrador', 'la administradora no necesita ser responsable');
select is(public.asignar_responsable('docente.uno@ejemplo.test', :vigente), 'asignado', 'se nombra a un docente');
select is(public.asignar_responsable('docente.uno@ejemplo.test', :vigente), 'ya_era_responsable', 'nombrarlo otra vez no duplica');
select is(public.asignar_responsable('futura@ejemplo.test', :futuro), 'invitado', 'se nombra a quien aún no ingresa');
select is(pg_temp.ficha('futura@ejemplo.test') ->> 'estado', 'pendiente', 'quien no ingresó figura como pendiente');

-- ---------------------------------------------------------------- Lo que puede el responsable
select pg_temp.como(:doc1);
select ok(public.es_responsable(), 'el responsable lo es mientras dura el periodo');
select is(public.autorizar_docente('otra@ejemplo.test'), 'invitado', 'el responsable agrega docentes');
select throws_ok($$ select public.cerrar_acceso('docente.dos@ejemplo.test') $$,
  '42501', 'solo_administrador', 'el responsable no cierra accesos');
select throws_ok($$ select public.asignar_rol('docente.dos@ejemplo.test', 'administrador') $$,
  '42501', 'solo_administrador', 'el responsable no nombra administradores');
select is(jsonb_array_length(pg_temp.ficha('docente.dos@ejemplo.test') -> 'secciones'), 1,
  'el responsable ve los totales de otro docente en su periodo');
select is(pg_temp.ficha('docente.dos@ejemplo.test') -> 'historial', '[]'::jsonb, 'el responsable no ve el historial de cargos');
select is(pg_temp.ficha('admin@ejemplo.test'), null, 'el responsable no ve a los administradores');
select is((select count(*)::int from public.secciones where docente_id = :doc2), 0, 'el responsable no abre secciones ajenas');
select is((select count(*)::int from public.matriculas where seccion_id = 'c0000000-0000-4000-8000-000000000003'), 0,
  'el responsable no ve a los estudiantes de otro docente');
select lives_ok($$ select public.guardar_ejercicio('{"base": true, "tema": 8, "titulo": "Prueba", "enunciado": "Prueba", "preguntas": ["Prueba"]}') $$,
  'el responsable edita el banco base');

select pg_temp.como(:doc2);
select throws_ok($$ select public.guardar_ejercicio('{"base": true, "tema": 8, "titulo": "Prueba", "enunciado": "Prueba", "preguntas": ["Prueba"]}') $$,
  '42501', null, 'un docente sin encargo no edita el banco base');

-- ---------------------------------------------------------------- El encargo termina con el periodo
reset role;
update public.periodos set fin = public.hoy() - 1 where id = :vigente;
select pg_temp.como(:doc1);
set local role authenticated;
select ok(not public.es_responsable(), 'al terminar el periodo deja de ser responsable');
select throws_ok('select public.seguimiento_docentes()', '42501', 'solo_administrador', 'y pierde el seguimiento');
select is((select count(*)::int from public.secciones where docente_id = :doc1), 2, 'pero sigue siendo docente');

-- ---------------------------------------------------------------- Último uso
select lives_ok('select public.registrar_uso()', 'sin aceptar el aviso no falla');
reset role;
select is((select count(*)::int from public.uso_docentes), 0, 'sin aceptar el aviso no se guarda el uso');
select set_config('request.jwt.claims', '', true);
update public.perfiles set consentimiento_en = now() where id in (:doc1, :est1);
select pg_temp.como(:doc1);
select public.registrar_uso();
select public.registrar_uso();
select pg_temp.como(:est1);
select public.registrar_uso();
select results_eq('select perfil_id, ultimo_dia from public.uso_docentes',
  format('select %L::uuid, public.hoy()', :doc1), 'se guarda un solo día por docente y nada de los estudiantes');

-- ---------------------------------------------------------------- Cerrar y reabrir
select pg_temp.como(:admin);
set local role authenticated;
select lives_ok($$ select public.cerrar_acceso('docente.uno@ejemplo.test') $$,
  'se cierra el acceso aunque tenga secciones de un periodo terminado');
select is(jsonb_array_length(pg_temp.ficha('docente.uno@ejemplo.test') -> 'secciones'), 2, 'sus secciones se conservan');
select ok((pg_temp.ficha('docente.uno@ejemplo.test') #>> '{historial,0,hasta}') is not null, 'su historial tiene fecha de fin');

select pg_temp.como(:doc1);
select is((select count(*)::int from public.secciones), 0, 'con el acceso cerrado no ve sus antiguas secciones');
select ok(not public.dicta_seccion('c0000000-0000-4000-8000-000000000001'), 'ni conserva permisos sobre ellas');
select is((select count(*)::int from public.perfiles), 1, 'ni ve a sus antiguos estudiantes');

reset role;
update public.periodos set fin = public.hoy() + 30 where id = :vigente;
select pg_temp.como(:admin);
set local role authenticated;
select public.asignar_responsable('docente.dos@ejemplo.test', :vigente);
select pg_temp.como(:doc2);
select throws_ok($$ select public.autorizar_docente('docente.uno@ejemplo.test') $$,
  '42501', 'acceso_cerrado', 'el responsable no reabre un acceso cerrado');
select pg_temp.como(:admin);
select is(public.autorizar_docente('docente.uno@ejemplo.test'), 'asignado', 'la administradora sí lo reabre');
select is(
  (select jsonb_array_length(jsonb_path_query_array(pg_temp.ficha('docente.uno@ejemplo.test') -> 'historial', '$[*] ? (@.cargo == "docente")'))),
  2, 'el historial guarda los dos periodos como docente');
reset role;

select * from finish();
rollback;
