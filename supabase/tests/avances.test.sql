-- Pruebas del avance de certificaciones (H2). Usan la semilla ficticia de supabase/seed.sql.
begin;
select plan(13);

\set doc1  '''d0000000-0000-4000-8000-000000000001'''
\set doc2  '''d0000000-0000-4000-8000-000000000002'''
\set ana   '''e0000000-0000-4000-8000-000000000001'''
\set bruno '''e0000000-0000-4000-8000-000000000002'''
\set secA  '''c0000000-0000-4000-8000-000000000001'''
\set secC  '''c0000000-0000-4000-8000-000000000003'''

create function pg_temp.como(p_id uuid) returns void language sql as $$
  select set_config('request.jwt.claims', json_build_object('sub', p_id, 'role', 'authenticated')::text, true);
$$;
create function pg_temp.avanzar(p_seccion uuid, p_retos text[]) returns text[] language sql as $$
  select public.registrar_avance(p_seccion, 'modelado-exponencial', p_retos);
$$;
update public.perfiles set consentimiento_en = now() where id = :ana;
update public.perfiles set consentimiento_en = null where id = :bruno;
delete from public.aperturas where seccion_id in (:secA, :secC);

select pg_temp.como(:ana);
set local role authenticated;
select throws_ok(format('select pg_temp.avanzar(%L, %L)', :secA, '{multa}'), '42501', 'certificacion_cerrada',
  'no guarda avance de un tema que no se abrió');
reset role;

insert into public.aperturas (seccion_id, tema, actividad, abre_en, cierra_en) values
  (:secA, 8, 'certificacion', now() - interval '2 days', now() - interval '1 day'),
  (:secC, 8, 'certificacion', now() - interval '2 days', null);

set local role authenticated;
select throws_ok(format('select pg_temp.avanzar(%L, %L)', :secC, '{multa}'), '42501', 'certificacion_cerrada',
  'ni en una sección que no es la suya');
select is(pg_temp.avanzar(:secA, '{olvido,multa,inventado}'), '{multa,olvido}'::text[],
  'guarda los retos que existen, aunque el tema ya cerró');
select is(pg_temp.avanzar(:secA, '{rumor}'), '{multa,olvido,rumor}'::text[], 'otro dispositivo suma, no reemplaza');
select is(pg_temp.avanzar(:secA, null), '{multa,olvido,rumor}'::text[], 'una lista vacía no borra nada');
select is((select completado_en from public.avances), null, 'aún no está completa');
select is(cardinality(pg_temp.avanzar(:secA, (select retos from public.certificaciones where clave = 'modelado-exponencial'))), 9, 'resuelve todos');
select isnt((select completado_en from public.avances), null, 'y queda la fecha en que se completó');
select throws_ok('update public.avances set completado_en = now()', '42501', null, 'no escribe la tabla directamente');
reset role;

select pg_temp.como(:bruno);
set local role authenticated;
select is_empty('select * from public.avances', 'otro estudiante no ve el avance');
select throws_ok(format('select pg_temp.avanzar(%L, %L)', :secA, '{multa}'), '42501', 'sin_consentimiento',
  'sin consentimiento no se guarda nada');
reset role;

select pg_temp.como(:doc2);
set local role authenticated;
select is_empty('select * from public.avances', 'un docente no ve avances de otra sección');
reset role;
select pg_temp.como(:doc1);
set local role authenticated;
select is((select count(*)::int from public.avances), 1, 'su docente sí');
reset role;

select * from finish();
rollback;
