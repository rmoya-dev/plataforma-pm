-- Pruebas del tablero «Cómo va el curso» (H6). Usan la semilla ficticia.
begin;
select plan(20);

\set admin '''a0000000-0000-4000-8000-000000000001'''
\set doc1  '''d0000000-0000-4000-8000-000000000001'''
\set doc2  '''d0000000-0000-4000-8000-000000000002'''
\set est1  '''e0000000-0000-4000-8000-000000000001'''
\set est2  '''e0000000-0000-4000-8000-000000000002'''
\set secA  '''c0000000-0000-4000-8000-000000000001'''
\set vigente '''b0000000-0000-4000-8000-000000000001'''
\set pasado  '''b0000000-0000-4000-8000-000000000008'''

create function pg_temp.como(p_id uuid) returns void language sql as $$
  select set_config('request.jwt.claims', json_build_object('sub', p_id, 'role', 'authenticated')::text, true);
$$;
create function pg_temp.seccion_a() returns jsonb language sql as $$
  select s from jsonb_array_elements(public.como_va_el_curso() -> 'secciones') s
  where s ->> 'id' = 'c0000000-0000-4000-8000-000000000001';
$$;
create function pg_temp.tema(p integer) returns jsonb language sql as $$
  select t from jsonb_array_elements(public.como_va_el_curso() -> 'temas') t where (t ->> 'numero')::int = p;
$$;

update public.periodos set nombre = 'Vigente', inicio = public.hoy() - 30, fin = public.hoy() + 30;
insert into public.periodos (id, nombre, inicio, fin) values (:pasado, 'Pasado', public.hoy() - 200, public.hoy() - 100);

-- Sección A: tema 1 abierto en ambas actividades, tema 2 programado para mañana.
delete from public.aperturas where seccion_id = :secA;
insert into public.aperturas (seccion_id, tema, actividad, abre_en) values
  (:secA, 1, 'tutor', now() - interval '20 days'),
  (:secA, 1, 'certificacion', now() - interval '20 days'),
  (:secA, 2, 'tutor', now() + interval '1 day');
insert into public.entregas (seccion_id, estudiante_id, tema, titulo, enunciado, preguntas, fotos, enviado_en, nota, calificado_en) values
  (:secA, :est1, 1, 'Prueba', 'Prueba', '{Prueba}', '{a.jpg}', now() - interval '9 days', null, null),
  (:secA, :est1, 1, 'Prueba', 'Prueba', '{Prueba}', '{b.jpg}', now() - interval '12 days', 15, now());
insert into public.avances (seccion_id, estudiante_id, certificacion)
select :secA, :est2, clave from public.certificaciones where tema = 1;

-- ---------------------------------------------------------------- Permisos
select pg_temp.como(:doc1);
set local role authenticated;
select throws_ok('select public.como_va_el_curso()', '42501', 'solo_administrador', 'un docente sin encargo no ve el tablero');
select pg_temp.como(:est1);
select throws_ok('select public.como_va_el_curso()', '42501', 'solo_administrador', 'un estudiante tampoco');

select pg_temp.como(:admin);
select is(public.como_va_el_curso() #>> '{periodo,nombre}', 'Vigente', 'sin elegir, muestra el periodo en curso');
select is(jsonb_array_length(public.como_va_el_curso() -> 'periodos'), 2, 'la administradora puede ver los periodos pasados');
select is(jsonb_array_length(public.como_va_el_curso(:pasado) -> 'secciones'), 0, 'cada periodo muestra solo sus secciones');
select is(jsonb_array_length(public.como_va_el_curso() -> 'secciones'), 3, 've las secciones de todos los docentes');
select public.asignar_responsable('docente.dos@ejemplo.test', :vigente);

select pg_temp.como(:doc2);
select is(jsonb_array_length(public.como_va_el_curso() -> 'secciones'), 3, 'el responsable ve las secciones de su periodo');
select is(jsonb_array_length(public.como_va_el_curso() -> 'periodos'), 1, 'y solo ese periodo');
select throws_ok(format('select public.como_va_el_curso(%L)', :pasado), '42501', 'solo_administrador', 'no puede pedir otro periodo');
select ok(public.como_va_el_curso()::text !~ 't000000[1-7]@|Ana|Bruno|Carla', 'no incluye correos ni nombres de estudiantes');

-- ---------------------------------------------------------------- Totales
select is(pg_temp.seccion_a() -> 'temas_abiertos', '[1]'::jsonb, 'cuenta lo abierto una vez y no lo programado');
select is((pg_temp.seccion_a() ->> 'por_calificar')::int, 1, 'cuenta lo que espera nota');
select ok((pg_temp.seccion_a() ->> 'espera_desde')::timestamptz < now() - interval '8 days'
  and (pg_temp.seccion_a() ->> 'espera_desde')::timestamptz > now() - interval '10 days',
  'la espera se mide desde la más antigua sin nota');
select is((pg_temp.seccion_a() ->> 'activos')::int, 1, 'activos: solo quien hizo algo en los últimos 7 días');
select is((pg_temp.seccion_a() ->> 'participaron')::int, 2, 'participaron: quien hizo algo alguna vez');
select is(pg_temp.tema(1) - 'titulo' - 'semana_presencial' - 'semana_semipresencial',
  '{"numero": 1, "respondieron": 0, "aciertos": null, "tareas_alcance": 2, "tareas_uso": 1,
    "certificacion_alcance": 2, "certificacion_uso": 1}'::jsonb,
  'por tema: cuántos podían usar cada recurso y cuántos lo usaron');

-- ---------------------------------------------------------------- Aciertos: desde 10 estudiantes
reset role;
select set_config('request.jwt.claims', '', true);
insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, created_at, updated_at,
  confirmation_token, recovery_token, email_change_token_new, email_change)
select '00000000-0000-0000-0000-000000000000', ('e1000000-0000-4000-8000-' || lpad(n::text, 12, '0'))::uuid,
  'authenticated', 'authenticated', 'x' || n || '@ejemplo.test', '', now(), '{}', '{}', now(), now(), '', '', '', ''
from generate_series(1, 10) n;
insert into public.matriculas (seccion_id, periodo_id, correo, origen)
select :secA, :vigente, 'x' || n || '@ejemplo.test', 'manual' from generate_series(1, 10) n;
update public.matriculas m set estudiante_id = p.id from public.perfiles p
where p.correo = m.correo and m.estudiante_id is null;
insert into public.salas (id, seccion_id, tema, ronda, segundos, estado, pregunta)
select 'f0000000-0000-4000-8000-000000000001', :secA, tema, ronda, 60, 'terminada', 1
from public.relampago_rondas where tema = 1 order by ronda limit 1;
insert into public.sala_participantes (sala_id, estudiante_id)
select 'f0000000-0000-4000-8000-000000000001', id from public.perfiles where correo ~ '^x\d+@';
insert into public.sala_respuestas (sala_id, estudiante_id, pregunta, opcion, correcta, puntos, milisegundos)
select 'f0000000-0000-4000-8000-000000000001', id, 1, 1, correo ~ '^x[1-4]@', 0, 1000
from public.perfiles where correo ~ '^x[1-9]@';

select pg_temp.como(:admin);
set local role authenticated;
select is(pg_temp.tema(1) -> 'aciertos', 'null'::jsonb, 'con 9 estudiantes no hay porcentaje');
reset role;
insert into public.sala_respuestas (sala_id, estudiante_id, pregunta, opcion, correcta, puntos, milisegundos)
select 'f0000000-0000-4000-8000-000000000001', id, 1, 1, false, 0, 1000 from public.perfiles where correo = 'x10@ejemplo.test';
set local role authenticated;
select is((pg_temp.tema(1) ->> 'aciertos')::int, 40, 'con 10 sí: 4 aciertos de 10');
select is((pg_temp.tema(1) ->> 'respondieron')::int, 10, 'y dice cuántos respondieron');
select is((pg_temp.seccion_a() ->> 'activos')::int, 11, 'entrar a un reto en vivo cuenta como actividad');
reset role;

select * from finish();
rollback;
