-- Pruebas de entregas y calificación (H5). Usan la semilla ficticia de supabase/seed.sql.
begin;
select plan(46);

\set admin '''a0000000-0000-4000-8000-000000000001'''
\set doc1  '''d0000000-0000-4000-8000-000000000001'''
\set doc2  '''d0000000-0000-4000-8000-000000000002'''
\set ana   '''e0000000-0000-4000-8000-000000000001'''
\set bruno '''e0000000-0000-4000-8000-000000000002'''
\set secA  '''c0000000-0000-4000-8000-000000000001'''
\set secC  '''c0000000-0000-4000-8000-000000000003'''

create function pg_temp.como(p_id uuid) returns void language sql as $$
  select set_config('request.jwt.claims', json_build_object('sub', p_id, 'role', 'authenticated')::text, true);
$$;
-- Ruta de foto de prueba: sección A, estudiante y número.
create function pg_temp.ruta(p_est uuid, n int) returns text language sql as $$
  select 'c0000000-0000-4000-8000-000000000001/' || p_est || '/f0000000-0000-4000-8000-00000000000' || n || '.jpg';
$$;
create function pg_temp.subir(p_ruta text) returns void language sql as $$
  insert into storage.objects (bucket_id, name) values ('entregas', p_ruta);
$$;

update public.perfiles set consentimiento_en = now() where id = :ana;
update public.perfiles set consentimiento_en = null where id = :bruno;
delete from public.aperturas where seccion_id in (:secA, :secC);
insert into public.ejercicios (id, tema, titulo, enunciado, preguntas) values
  ('10000000-0000-4000-8000-000000000001', 1, 'Abierto', 'Enunciado original', array['a) Una']),
  ('10000000-0000-4000-8000-000000000002', 2, 'Cerrado', 'Otro', array['a) Una']);
insert into public.aperturas (seccion_id, tema, actividad, abre_en, cierra_en) values
  (:secA, 1, 'tutor', now() - interval '1 day', now() + interval '1 day'),
  (:secA, 2, 'tutor', now() - interval '2 days', now() - interval '1 day');

select is((select public from storage.buckets where id = 'entregas'), false, 'el almacén de fotos es privado');

-- ---------------------------------------------------------------- Fotos
select pg_temp.como(:ana);
set local role authenticated;
select lives_ok(format('select pg_temp.subir(%L)', pg_temp.ruta(:ana, 1)), 'la estudiante sube su foto');
select lives_ok(format('select pg_temp.subir(%L)', pg_temp.ruta(:ana, 2)), 'y otra más');
select throws_ok(format('select pg_temp.subir(%L)', pg_temp.ruta(:bruno, 1)), '42501', null,
  'no sube fotos a la carpeta de otro');
select throws_ok(format('select pg_temp.subir(%L)', replace(pg_temp.ruta(:ana, 3), 'c0000000-0000-4000-8000-000000000001', 'c0000000-0000-4000-8000-000000000003')),
  '42501', null, 'ni a una sección donde no está');
select throws_ok(format('select pg_temp.subir(%L)', replace(pg_temp.ruta(:ana, 3), '.jpg', '.html')), '42501', null,
  'ni archivos con otro nombre');

-- ---------------------------------------------------------------- Entregar
select throws_ok(
  format($$ select public.entregar('10000000-0000-4000-8000-000000000002', %L, array[%L]) $$, :secA, pg_temp.ruta(:ana, 1)),
  '42501', 'ejercicio_cerrado', 'no entrega un ejercicio cerrado');
select throws_ok(
  format($$ select public.entregar('10000000-0000-4000-8000-000000000001', %L, array[%L]) $$, :secC, pg_temp.ruta(:ana, 1)),
  '42501', 'ejercicio_cerrado', 'ni en una sección que no es la suya');
select throws_ok(
  format($$ select public.entregar('10000000-0000-4000-8000-000000000001', %L, '{}') $$, :secA),
  '22023', 'fotos_no_validas', 'ni sin fotos');
select throws_ok(
  format($$ select public.entregar('10000000-0000-4000-8000-000000000001', %L, array[%L]) $$, :secA, pg_temp.ruta(:ana, 9)),
  '22023', 'fotos_no_validas', 'ni con una foto que no se subió');
select throws_ok(
  format($$ select public.entregar('10000000-0000-4000-8000-000000000001', %L, array[%L, %L]) $$, :secA, pg_temp.ruta(:ana, 1), pg_temp.ruta(:ana, 1)),
  '22023', 'fotos_no_validas', 'ni con la misma foto repetida');
select lives_ok(
  format($$ select public.entregar('10000000-0000-4000-8000-000000000001', %L, array[%L]) $$, :secA, pg_temp.ruta(:ana, 1)),
  'entrega un ejercicio abierto');
select lives_ok(
  format($$ select public.entregar('10000000-0000-4000-8000-000000000001', %L, array[%L]) $$, :secA, pg_temp.ruta(:ana, 2)),
  'puede cambiar la foto antes de la nota');
select results_eq('select fotos[1], enunciado from public.entregas',
  format($$ values (%L::text, 'Enunciado original'::text) $$, pg_temp.ruta(:ana, 2)),
  'queda una sola entrega, con la foto nueva y la copia del enunciado');
select is(public.borra_foto(pg_temp.ruta(:ana, 1)), true, 'puede borrar la foto que ya no usa');
select is(public.borra_foto(pg_temp.ruta(:ana, 2)), false, 'no puede borrar la foto entregada');

-- Envío definitivo
select is(public.confirmar_entregas(array(select id from public.entregas)), 1, 'confirma su envío');
select is(public.confirmar_entregas(array(select id from public.entregas)), 0, 'confirmar otra vez no cambia nada');
select throws_ok(
  format($$ select public.entregar('10000000-0000-4000-8000-000000000001', %L, array[%L]) $$, :secA, pg_temp.ruta(:ana, 2)),
  '42501', 'ya_confirmada', 'confirmado, ya no cambia las fotos');
select throws_ok($$ select public.reabrir_entrega(id) from public.entregas $$,
  '42501', 'sin_permiso', 'ni se reabre a sí misma');
select throws_ok($$ update public.entregas set confirmado_en = null $$, '42501', null, 'ni escribiendo la tabla');
select throws_ok($$ update public.entregas set nota = 20 $$, '42501', null, 'no puede ponerse nota');
select throws_ok(
  $$ select public.calificar_entrega(id, 20, '', enviado_en) from public.entregas $$,
  '42501', 'sin_permiso', 'ni con la función de calificar');
reset role;

select pg_temp.como(:bruno);
set local role authenticated;
select is_empty('select * from public.entregas', 'otro estudiante no ve la entrega');
select is_empty($$ select * from storage.objects where bucket_id = 'entregas' $$, 'ni sus fotos');
select throws_ok(
  format($$ select public.entregar('10000000-0000-4000-8000-000000000001', %L, array[%L]) $$, :secA, pg_temp.ruta(:bruno, 1)),
  '42501', 'sin_consentimiento', 'sin consentimiento no se guarda nada');
reset role;

-- ---------------------------------------------------------------- Calificar
create temp table vista as select id, enviado_en from public.entregas where estudiante_id = :ana;
grant select on vista to authenticated;

select pg_temp.como(:bruno);
set local role authenticated;
select is(public.confirmar_entregas(array(select id from vista)), 0, 'nadie confirma el envío de otra persona');
reset role;

select pg_temp.como(:doc2);
set local role authenticated;
select throws_ok('select public.reabrir_entrega(id) from vista', '42501', 'sin_permiso', 'otro docente no lo reabre');
select is_empty('select * from public.entregas', 'un docente no ve entregas de otra sección');
select is_empty($$ select * from storage.objects where bucket_id = 'entregas' $$, 'ni sus fotos');
select throws_ok($$ select public.calificar_entrega(id, 15, '', enviado_en) from vista $$,
  '42501', 'sin_permiso', 'ni puede calificarlas');
reset role;

select pg_temp.como(:doc1);
set local role authenticated;
select lives_ok('select public.reabrir_entrega(id) from vista', 'su docente reabre el envío');
select is((select confirmado_en from public.entregas), null, 'y queda sin confirmar');
select is((select count(*)::int from storage.objects where name = pg_temp.ruta(:ana, 2)), 1, 'su docente ve la foto');
select throws_ok($$ select public.calificar_entrega(id, 21, '', enviado_en) from vista $$,
  '22023', 'nota_no_valida', 'la nota va de 0 a 20');
select throws_ok($$ select public.calificar_entrega(id, 15, '', enviado_en - interval '1 second') from vista $$,
  '40001', 'entrega_cambiada', 'no califica una versión que ya cambió');
select lives_ok($$ select public.calificar_entrega(id, 15, ' Buen planteo ', enviado_en) from vista $$, 'califica');
select lives_ok($$ select public.calificar_entrega(id, 16, 'Buen planteo', enviado_en) from vista $$, 'y corrige la nota');
select throws_ok('select public.reabrir_entrega(id) from vista', '42501', 'ya_calificada', 'con nota no se reabre');
reset role;

select pg_temp.como(:ana);
set local role authenticated;
select results_eq('select nota::int, comentario from public.entregas', $$ values (16, 'Buen planteo'::text) $$,
  'la estudiante ve su nota y el comentario');
select throws_ok(
  format($$ select public.entregar('10000000-0000-4000-8000-000000000001', %L, array[%L]) $$, :secA, pg_temp.ruta(:ana, 1)),
  '42501', 'ya_calificada', 'con nota, ya no cambia las fotos');
select is(public.confirmar_entregas(array(select id from public.entregas)), 0, 'ni hace falta confirmar');
reset role;

-- ---------------------------------------------------------------- Eliminar un ejercicio ya entregado
select pg_temp.como(:doc1);
set local role authenticated;
select is_empty($$ delete from public.ejercicios where id = '10000000-0000-4000-8000-000000000001' returning id $$,
  'un docente no elimina ejercicios del banco base');
reset role;
select pg_temp.como(:admin);
set local role authenticated;
select isnt_empty($$ delete from public.ejercicios where id = '10000000-0000-4000-8000-000000000001' returning id $$,
  'la administradora sí');
reset role;
select pg_temp.como(:ana);
set local role authenticated;
select results_eq('select ejercicio_id, enunciado, nota::int from public.entregas',
  $$ values (null::uuid, 'Enunciado original'::text, 16) $$, 'la entrega conserva el enunciado y la nota');
reset role;
insert into public.ejercicios (id, docente_id, tema, titulo, enunciado, preguntas)
values ('10000000-0000-4000-8000-000000000009', :doc1, 1, 'Propio', 'E', array['a) Una']);
select pg_temp.como(:doc1);
set local role authenticated;
select isnt_empty($$ delete from public.ejercicios where id = '10000000-0000-4000-8000-000000000009' returning id $$,
  'un docente elimina los suyos');
reset role;

select * from finish();
rollback;
