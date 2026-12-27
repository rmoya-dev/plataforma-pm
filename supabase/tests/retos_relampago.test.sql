-- Pruebas de los retos relámpago (H3). Usan la semilla ficticia de supabase/seed.sql.
-- Dentro de una transacción now() no avanza: el reloj se simula moviendo las horas de la pregunta.
begin;
select plan(72);

\set doc1  '''d0000000-0000-4000-8000-000000000001'''
\set doc2  '''d0000000-0000-4000-8000-000000000002'''
\set ana   '''e0000000-0000-4000-8000-000000000001'''
\set bruno '''e0000000-0000-4000-8000-000000000002'''
\set elena '''e0000000-0000-4000-8000-000000000005'''
\set secA  '''c0000000-0000-4000-8000-000000000001'''

create function pg_temp.como(p_id uuid) returns void language sql as $$
  select set_config('request.jwt.claims', json_build_object('sub', p_id, 'role', 'authenticated')::text, true);
$$;
create function pg_temp.sala() returns uuid language sql security definer as $$
  select id from public.salas where seccion_id = 'c0000000-0000-4000-8000-000000000001'
  order by (estado <> 'terminada') desc, abierta_en desc limit 1;
$$;
create function pg_temp.ver() returns jsonb language sql as $$
  select public.ver_sala('c0000000-0000-4000-8000-000000000001') -> 'sala';
$$;
-- Pasan p_segundos desde que apareció la pregunta.
create function pg_temp.pasan(p_segundos numeric) returns void language sql security definer as $$
  update public.salas set inicia_en = now() - make_interval(secs => p_segundos),
    cierra_en = now() - make_interval(secs => p_segundos) + make_interval(secs => segundos)
  where id = pg_temp.sala();
$$;
-- Posición en que la persona actual ve la correcta (o una incorrecta).
create function pg_temp.posicion(p_bien boolean) returns integer language sql security definer as $$
  select n::integer from public.salas s
  join public.relampago_preguntas q on q.tema = s.tema and q.ronda = s.ronda and q.numero = s.pregunta,
  unnest(public.orden_de_opciones(s.secreto, auth.uid(), s.pregunta, cardinality(q.opciones))) with ordinality t (o, n)
  where s.id = pg_temp.sala() and (o = q.correcta) = p_bien order by n limit 1;
$$;

update public.perfiles set consentimiento_en = now(), nombre_ranking = null where id in (:ana, :bruno, :elena);
delete from public.salas;

-- Contenido migrado
select is((select count(distinct tema)::int from public.relampago_preguntas), 14, 'los 14 temas tienen retos en vivo');
select is((select count(*)::int from public.relampago_rondas r
  where (select count(*) from public.relampago_preguntas p where p.tema = r.tema and p.ronda = r.ronda) <> 5), 0,
  'todas las rondas tienen cinco preguntas');

-- Quién controla
select pg_temp.como(:ana);
set local role authenticated;
select throws_ok(format('select public.abrir_sala(%L, 8::smallint, 1::smallint, 60::smallint)', :secA), '42501', 'sin_permiso', 'el estudiante no abre salas');
select is_empty('select * from public.relampago_preguntas', 'ni lee el banco de preguntas');
select throws_ok('select * from public.sala_respuestas', '42501', null, 'ni las respuestas de otros');
select is(pg_temp.ver(), 'null'::jsonb, 'sin sala, no hay nada que ver');
reset role;
select pg_temp.como(:doc2);
set local role authenticated;
select throws_ok(format('select public.abrir_sala(%L, 8::smallint, 1::smallint, 60::smallint)', :secA), '42501', 'sin_permiso', 'otro docente tampoco');
select throws_ok(format('select public.ver_sala(%L)', :secA), '42501', 'sin_permiso', 'ni la ve');
reset role;

select pg_temp.como(:doc1);
set local role authenticated;
select throws_ok(format('select public.abrir_sala(%L, 8::smallint, 1::smallint, 12::smallint)', :secA), '23514', null, 'el tiempo es 1, 1½, 2 o 3 minutos');
select lives_ok(format('select public.abrir_sala(%L, 8::smallint, 1::smallint, 90::smallint, true)', :secA), 'su docente abre la sala, con puntos por rapidez');
select throws_ok(format('select public.abrir_sala(%L, 8::smallint, 2::smallint, 60::smallint)', :secA), '23505', 'ya_hay_sala', 'una a la vez por sección');
select throws_ok('select secreto from public.salas', '42501', null, 'el secreto de la mezcla no se lee, ni siendo docente');
reset role;

select is((select count(*)::int from public.relampago_preguntas where pista is null), 0, 'cada pregunta tiene pista');
select is((select count(*)::int from public.relampago_preguntas where position(opciones[correcta] in pista) > 0), 0, 'ninguna pista copia la respuesta');

-- Entrar
select pg_temp.como(:elena);
set local role authenticated;
select throws_ok(format('select public.entrar_sala(%L)', pg_temp.sala()), '42501', 'sala_cerrada', 'no entra quien es de otra sección');
reset role;
select pg_temp.como(:ana);
set local role authenticated;
select lives_ok(format('select public.entrar_sala(%L)', pg_temp.sala()), 'su estudiante sí');
select throws_ok(format('select public.asistencia_sala(%L)', pg_temp.sala()), '42501', 'sin_permiso', 'pero no ve quiénes faltan');
select is(pg_temp.ver() ->> 'entre', 'true', 'y queda en la sala');
select throws_ok(format('select public.avanzar_sala(%L, 0::smallint)', pg_temp.sala()), '42501', 'sin_permiso', 'pero no controla el ritmo');
reset role;
select pg_temp.como(:bruno);
set local role authenticated;
select lives_ok(format('select public.entrar_sala(%L)', pg_temp.sala()), 'entra otro');
reset role;
insert into public.matriculas (seccion_id, periodo_id, correo, nombres_moodle)
  values (:secA, 'b0000000-0000-4000-8000-000000000001', 't0000008@ejemplo.test', 'GINA ENSAYO OCHO');
select pg_temp.como(:doc2);
set local role authenticated;
select throws_ok(format('select public.asistencia_sala(%L)', pg_temp.sala()), '42501', 'sin_permiso', 'otro docente no ve la asistencia');
reset role;
select pg_temp.como(:doc1);
set local role authenticated;
select is((public.asistencia_sala(pg_temp.sala()) ->> 'matriculados')::int, 3, 'su docente ve cuántos hay en la sección');
select ok(public.asistencia_sala(pg_temp.sala()) -> 'entraron' @> '["Ana P.", "Bruno E."]', 'quiénes entraron, con nombre e inicial');
select is(public.asistencia_sala(pg_temp.sala()) -> 'faltan', '[{"nombre": "GINA ENSAYO OCHO", "con_cuenta": false}]'::jsonb, 'y quién falta, aunque nunca haya ingresado');
reset role;
set local role anon;
select throws_ok(format('select public.asistencia_sala(%L)', gen_random_uuid()), '42501', null, 'sin sesión no hay lista');
reset role;

-- Primera pregunta
select pg_temp.como(:doc1);
set local role authenticated;
select public.avanzar_sala(pg_temp.sala(), 0::smallint);
select public.avanzar_sala(pg_temp.sala(), 0::smallint);
select is(pg_temp.ver() -> 'pregunta' ->> 'numero', '1', 'un doble toque no salta dos preguntas');
select is((pg_temp.ver() -> 'pregunta' ->> 'inicia_en')::timestamptz, now() + interval '10 seconds', 'la primera da 10 segundos para volver a la plataforma');
select throws_ok(format('select public.sumar_tiempo(%L, 1::smallint)', pg_temp.sala()), '55000', 'pregunta_cerrada', 'en la cuenta regresiva no se suma tiempo');
reset role;
select pg_temp.como(:ana);
set local role authenticated;
select throws_ok(format('select public.responder_relampago(%L, 1::smallint, 1)', pg_temp.sala()), '55000', 'pregunta_cerrada', 'en la cuenta regresiva no se responde');
select pg_temp.pasan(30);
select is(pg_temp.ver() -> 'pregunta' -> 'solucion', 'null'::jsonb, 'mientras está abierta no viaja la solución');
select ok(pg_temp.ver()::text !~* 'correcta|explicacion|secreto', 'ni nada que la delate');
select ok(pg_temp.ver() -> 'pregunta' ->> 'pista' like 'Compara la base%', 'la pista llega mientras responde');
select throws_ok(format('select public.responder_relampago(%L, 1::smallint, 9)', pg_temp.sala()), '22023', 'opcion_no_valida', 'solo valen las alternativas mostradas');
select public.responder_relampago(pg_temp.sala(), 1::smallint, pg_temp.posicion(true));
select public.responder_relampago(pg_temp.sala(), 1::smallint, pg_temp.posicion(false));
select is((pg_temp.ver() -> 'pregunta' ->> 'mi_opcion')::int, pg_temp.posicion(true), 'vale la primera respuesta');
select ok(pg_temp.ver() -> 'ranking' = '[]'::jsonb and pg_temp.ver() -> 'yo' = 'null'::jsonb, 'los puntos tampoco delatan si acertó');
reset role;
select pg_temp.como(:bruno);
set local role authenticated;
select pg_temp.pasan(70);
select public.responder_relampago(pg_temp.sala(), 1::smallint, pg_temp.posicion(true));
reset role;

select pg_temp.como(:doc1);
set local role authenticated;
select throws_ok(format('select public.avanzar_sala(%L, 1::smallint)', pg_temp.sala()), '55000', 'pregunta_abierta', 'no avanza con la pregunta abierta');
select public.sumar_tiempo(pg_temp.sala(), 1::smallint);
select is((pg_temp.ver() -> 'pregunta' ->> 'cierra_en')::timestamptz, now() + interval '50 seconds', 'el docente suma 30 segundos');
select public.sumar_tiempo(pg_temp.sala(), 1::smallint) from generate_series(1, 3);
select throws_ok(format('select public.sumar_tiempo(%L, 1::smallint)', pg_temp.sala()), '55000', 'tiempo_maximo', 'hasta 2 minutos más');
select throws_ok(format('select public.resumen_sala(%L)', pg_temp.sala()), '55000', 'sala_abierta', 'sin repaso mientras la sala sigue');
select is(pg_temp.ver() -> 'pregunta' ->> 'respondieron', '2', 'el docente ve cuántos respondieron');
select public.cerrar_pregunta(pg_temp.sala(), 1::smallint);
select is((pg_temp.ver() -> 'pregunta' -> 'solucion' -> 'elegidas' ->> (pg_temp.posicion(true) - 1))::int, 2, 'al cerrarla ve qué eligieron');
reset role;

select pg_temp.como(:ana);
set local role authenticated;
select is((pg_temp.ver() -> 'pregunta' -> 'solucion' ->> 'correcta')::int, pg_temp.posicion(true), 'al cerrar, el estudiante ve la correcta');
select is(pg_temp.ver() -> 'pregunta' -> 'solucion' ->> 'mis_puntos', '9', 'a los 30 s de 90: 6 + 3 de rapidez');
select is(pg_temp.ver() -> 'ranking' -> 0 ->> 'nombre', 'Ana P.', 'el ranking muestra nombre e inicial');
select is(pg_temp.ver() -> 'ranking' -> 1 ->> 'puntos', '7', 'a los 70 s de 90 todavía hay 1 punto por rapidez');
select ok(pg_temp.ver()::text !~ '@|e0000000', 'sin correos ni identificadores de nadie');
select throws_ok(format('select public.responder_relampago(%L, 2::smallint, 1)', pg_temp.sala()), '55000', 'pregunta_cerrada', 'no se adelanta a la siguiente');
select throws_ok(format('select public.sumar_tiempo(%L, 1::smallint)', pg_temp.sala()), '42501', 'sin_permiso', 'ni suma tiempo');
select throws_ok(format('select public.resumen_sala(%L)', pg_temp.sala()), '55000', 'sala_abierta', 'ni ve el repaso antes de terminar');
reset role;

-- Hasta el final
select pg_temp.como(:doc1);
set local role authenticated;
do $$ begin
  for i in 1..5 loop
    perform public.avanzar_sala(pg_temp.sala(), i::smallint);
    perform pg_temp.pasan(100);
  end loop;
end $$;
select is(pg_temp.ver() ->> 'estado', 'terminada', 'después de la quinta, la sala termina');
select is(jsonb_array_length(public.resumen_sala(pg_temp.sala()) -> 'preguntas'), 5, 'el repaso trae las cinco preguntas');
select is(public.resumen_sala(pg_temp.sala()) ->> 'tema', '8', 'y el tema, para ir a practicarlo');
select is(public.resumen_sala(pg_temp.sala()) -> 'preguntas' -> 0 ->> 'aciertos', '2', 'y cuántos acertaron cada una');
reset role;
select pg_temp.como(:ana);
set local role authenticated;
select is(public.resumen_sala(pg_temp.sala()) -> 'preguntas' -> 0 ->> 'acerte', 'true', 'el estudiante ve lo que acertó');
select is(public.resumen_sala(pg_temp.sala()) -> 'preguntas' -> 1 -> 'mi_respuesta', 'null'::jsonb, 'y lo que dejó sin responder');
select ok(public.resumen_sala(pg_temp.sala())::text !~ '@|e0000000', 'sin datos de otras personas');
reset role;
select pg_temp.como(:elena);
set local role authenticated;
select throws_ok(format('select public.resumen_sala(%L)', pg_temp.sala()), '42501', 'sin_permiso', 'quien no participó no lo ve');
reset role;
select pg_temp.como(:doc1);
set local role authenticated;
select lives_ok(format('select public.abrir_sala(%L, 8::smallint, 2::smallint, 60::smallint)', :secA), 'y se puede abrir otra');
select is(pg_temp.ver() ->> 'rapidez', 'false', 'si no se pide, no hay puntos por rapidez');
select public.avanzar_sala(pg_temp.sala(), 0::smallint);
reset role;
select pg_temp.como(:ana);
set local role authenticated;
select pg_temp.pasan(50);
select public.responder_relampago(pg_temp.sala(), 1::smallint, pg_temp.posicion(true));
reset role;
select pg_temp.como(:doc1);
set local role authenticated;
select public.cerrar_pregunta(pg_temp.sala(), 1::smallint);
select is(pg_temp.ver() -> 'ranking' -> 0 ->> 'puntos', '10', 'a los 50 s de 60, el acierto vale 10');
select public.terminar_sala(pg_temp.sala());
select is(jsonb_array_length(public.resumen_sala((select id from public.salas where tema = 8 and ronda = 2)) -> 'preguntas'), 1, 'el repaso trae lo que se jugó');
reset role;
update public.relampago_preguntas set desde = now() + interval '1 minute' where tema = 8 and ronda = 2 and numero = 1;
set local role authenticated;
select is(public.resumen_sala((select id from public.salas where tema = 8 and ronda = 2)) -> 'preguntas', '[]'::jsonb, 'una pregunta agregada después no aparece en el repaso');
reset role;
select is((select retos[1:6] from public.certificaciones where clave = 'ecuaciones-lineales'),
  array['investigador', 'terreno', 'porcentajes', 'horas', 'ancho', 'signo'], 'el tema 1 sigue la secuencia del piloto');
select pg_temp.como(:ana);
set local role authenticated;
select throws_ok(format('select public.entrar_sala(%L)', pg_temp.sala()), '42501', 'sala_cerrada', 'a una sala terminada no se entra');

-- Nombre para el ranking
select is(public.mi_nombre_ranking() ->> 'listo', 'true', 'con nombre y apellido separados no se pregunta nada');
reset role;
update public.perfiles set nombres = 'MARÍA FERNANDA QUISPE MAMANI', apellidos = '' where id = :ana;
set local role authenticated;
select is(public.mi_nombre_ranking() ->> 'listo', 'false', 'si llega todo junto, sí');
select is(public.elegir_nombre_ranking(1, 3), 'María Q.', 'la persona señala su nombre y su apellido');
select is(public.mi_nombre_ranking() ->> 'nombre', 'María Q.', 'y ve cómo aparece');
select throws_ok('select public.elegir_nombre_ranking(1, 9)', '22023', 'nombre_no_valido', 'solo entre sus propias palabras');

select throws_ok('select public.proponer_nombre_ranking()', '42501', null, 'la propuesta automática es interna');
reset role;
update public.perfiles set nombre_ranking = null where id = :ana;
select public.proponer_nombre_ranking();
select is((select nombre_ranking from public.perfiles where id = :ana), 'María Q.', 'si no eligió, se propone nombre y primer apellido');
set local role authenticated;

-- Aviso en vivo
select ok(public.escucha_seccion('seccion:c0000000-0000-4000-8000-000000000001')
  and not public.escucha_seccion('seccion:c0000000-0000-4000-8000-000000000003')
  and not public.escucha_seccion('otro'), 'solo escucha el canal de su sección');
reset role;

select * from finish();
rollback;
