-- Pruebas de quién está conectado a una certificación (H6). Usan la semilla ficticia de supabase/seed.sql.
begin;
select plan(9);

\set doc1  '''d0000000-0000-4000-8000-000000000001'''
\set doc2  '''d0000000-0000-4000-8000-000000000002'''
\set ana   '''e0000000-0000-4000-8000-000000000001'''
\set bruno '''e0000000-0000-4000-8000-000000000002'''
\set secA  '''c0000000-0000-4000-8000-000000000001'''

create function pg_temp.como(p_id uuid) returns void language sql as $$
  select set_config('request.jwt.claims', json_build_object('sub', p_id, 'role', 'authenticated')::text, true);
$$;
update public.perfiles set consentimiento_en = now() where id in (:ana, :bruno);
delete from public.avances where seccion_id = :secA;
delete from public.aperturas where seccion_id = :secA;
insert into public.aperturas (seccion_id, tema, actividad, abre_en) values
  (:secA, 8, 'certificacion', now() - interval '1 day');

select pg_temp.como(:ana);
set local role authenticated;
select lives_ok(format('select public.avisar_presencia(%L, %L)', :secA, 'modelado-exponencial'),
  'avisar antes de entrar no falla');
select is_empty('select * from public.avances', 'ni crea una fila: solo la crea entrar a la certificación');
select public.registrar_avance(:secA, 'modelado-exponencial', '{multa}');
select public.avisar_presencia(:secA, 'modelado-exponencial');
reset role;

select pg_temp.como(:bruno);
set local role authenticated;
select public.avisar_presencia(:secA, 'modelado-exponencial');
select is_empty(format('select public.conectados(%L, %L)', :secA, 'modelado-exponencial'),
  'un estudiante no ve quién más está conectado');
reset role;

select pg_temp.como(:doc2);
set local role authenticated;
select is_empty(format('select public.conectados(%L, %L)', :secA, 'modelado-exponencial'),
  'un docente de otra sección tampoco');
reset role;

select pg_temp.como(:doc1);
set local role authenticated;
select results_eq(format('select public.conectados(%L, %L)', :secA, 'modelado-exponencial'),
  format('select %L::uuid', :ana), 'su docente ve a quien entró');
select is_empty(format('select public.conectados(%L, %L)', :secA, 'logaritmos'), 'solo en esa certificación');
reset role;

update public.avances set visto_en = now() - interval '61 seconds' where estudiante_id = :ana;
set local role authenticated;
select is_empty(format('select public.conectados(%L, %L)', :secA, 'modelado-exponencial'),
  'pasado un minuto sin avisos deja de estar conectado');
select is((select retos from public.avances), '{multa}'::text[], 'y su avance sigue igual');
reset role;

set local role anon;
select throws_ok(format('select public.conectados(%L, %L)', :secA, 'modelado-exponencial'), '42501', null,
  'sin cuenta no se consulta');
reset role;

select * from finish();
rollback;
