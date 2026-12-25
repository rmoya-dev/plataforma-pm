-- H3 · Retos relámpago en vivo, controlados por el docente (ADR-0014).
-- Reversión: supabase/rollbacks/20261225010000_retos_relampago.down.sql
--
-- Principios:
--   * El docente abre la sala, elige el tiempo y lanza cada pregunta; los estudiantes solo participan.
--   * La respuesta correcta sale del servidor cuando la pregunta ya cerró, nunca antes.
--   * Cada persona ve las alternativas en otro orden, que no permite deducir la correcta.
--   * El tiempo lo mide el servidor. El aviso en vivo solo dice «algo cambió»; los datos se piden aparte.
--   * No llevan nota. El ranking muestra «María Q.», nunca el correo ni el nombre completo (D18).

create type public.estado_sala as enum ('espera', 'en_curso', 'terminada');

create table public.relampago_rondas (
  tema smallint not null references public.temas (numero) on delete restrict,
  ronda smallint not null check (ronda > 0),
  titulo text not null,
  primary key (tema, ronda)
);

create table public.relampago_preguntas (
  tema smallint not null,
  ronda smallint not null,
  numero smallint not null check (numero > 0),
  enunciado text not null,
  opciones text[] not null check (cardinality(opciones) between 2 and 6),
  correcta smallint not null,
  explicacion text not null,
  primary key (tema, ronda, numero),
  foreign key (tema, ronda) references public.relampago_rondas (tema, ronda) on delete cascade,
  check (correcta between 1 and cardinality(opciones))
);
comment on table public.relampago_preguntas is 'Incluye la respuesta: solo la lee el docente. El estudiante la recibe por ver_sala.';

create table public.salas (
  id uuid primary key default gen_random_uuid(),
  seccion_id uuid not null references public.secciones (id) on delete cascade,
  tema smallint not null,
  ronda smallint not null,
  segundos smallint not null check (segundos in (60, 90, 120)),
  estado public.estado_sala not null default 'espera',
  pregunta smallint not null default 0,
  inicia_en timestamptz,
  cierra_en timestamptz,
  abierta_en timestamptz not null default now(),
  terminada_en timestamptz,
  secreto uuid not null default gen_random_uuid(),
  foreign key (tema, ronda) references public.relampago_rondas (tema, ronda) on delete restrict
);
comment on column public.salas.secreto is 'Mezcla las alternativas. Si se conociera, se podría deducir su orden original.';
create unique index salas_una_abierta on public.salas (seccion_id) where estado <> 'terminada';
create index salas_seccion_idx on public.salas (seccion_id, abierta_en desc);
create index salas_ronda_idx on public.salas (tema, ronda);

create table public.sala_participantes (
  sala_id uuid not null references public.salas (id) on delete cascade,
  estudiante_id uuid not null references public.perfiles (id) on delete cascade,
  entro_en timestamptz not null default now(),
  primary key (sala_id, estudiante_id)
);
create index sala_participantes_estudiante_idx on public.sala_participantes (estudiante_id);

create table public.sala_respuestas (
  sala_id uuid not null,
  estudiante_id uuid not null,
  pregunta smallint not null,
  opcion smallint not null,
  correcta boolean not null,
  puntos smallint not null check (puntos between 0 and 10),
  milisegundos integer not null check (milisegundos >= 0),
  primary key (sala_id, estudiante_id, pregunta),
  foreign key (sala_id, estudiante_id)
    references public.sala_participantes (sala_id, estudiante_id) on delete cascade
);

-- ---------------------------------------------------------------------------
-- Nombre para el ranking
-- ---------------------------------------------------------------------------
-- Google entrega el nombre completo sin separar. La persona señala cuál palabra es su nombre y cuál su
-- apellido; no escribe nada, así que no puede poner otro nombre.
alter table public.perfiles add column nombre_ranking text;

create function public.palabras_de_mi_nombre()
returns text[]
language sql stable security definer set search_path = ''
as $$
  select regexp_split_to_array(trim(coalesce(
    nullif(trim(concat_ws(' ', p.nombres, p.apellidos)), ''),
    (select m.nombres_moodle from public.matriculas m
      where m.estudiante_id = p.id and trim(m.nombres_moodle) <> '' order by m.creado_en desc limit 1),
    '')), '\s+')
  from public.perfiles p where p.id = auth.uid();
$$;

create function public.mi_nombre_ranking()
returns jsonb
language sql stable security definer set search_path = ''
as $$
  select jsonb_build_object(
    'palabras', to_jsonb(array_remove(public.palabras_de_mi_nombre(), '')),
    'listo', p.nombre_ranking is not null or (trim(p.nombres) <> '' and trim(p.apellidos) <> '')
  )
  from public.perfiles p where p.id = auth.uid();
$$;

create function public.elegir_nombre_ranking(p_nombre integer, p_apellido integer)
returns text
language plpgsql security definer set search_path = ''
as $$
declare
  v_palabras text[] := public.palabras_de_mi_nombre();
  v_nombre text;
begin
  if p_nombre is null or p_apellido is null or p_nombre = p_apellido
     or p_nombre not between 1 and cardinality(v_palabras)
     or p_apellido not between 1 and cardinality(v_palabras) then
    raise exception 'nombre_no_valido' using errcode = '22023';
  end if;
  v_nombre := initcap(v_palabras[p_nombre]) || ' ' || upper(left(v_palabras[p_apellido], 1)) || '.';
  update public.perfiles set nombre_ranking = v_nombre where id = auth.uid();
  return v_nombre;
end;
$$;

create function public.nombre_para_ranking(p public.perfiles)
returns text
language sql stable set search_path = ''
as $$
  select coalesce(
    p.nombre_ranking,
    nullif(trim(split_part(trim(p.nombres), ' ', 1)
      || case when trim(p.apellidos) <> '' then ' ' || upper(left(trim(p.apellidos), 1)) || '.' else '' end), ''),
    'Estudiante');
$$;

create or replace function public.ranking_nombres(p_seccion uuid)
returns table (estudiante_id uuid, nombre_ranking text)
language sql stable security definer set search_path = ''
as $$
  select p.id, public.nombre_para_ranking(p)
  from public.matriculas m
  join public.perfiles p on p.id = m.estudiante_id
  where m.seccion_id = p_seccion
    and (public.esta_matriculado(p_seccion) or public.dicta_seccion(p_seccion) or public.es_admin());
$$;

-- ---------------------------------------------------------------------------
-- Control del docente
-- ---------------------------------------------------------------------------
create function public.abrir_sala(p_seccion uuid, p_tema smallint, p_ronda smallint, p_segundos smallint)
returns uuid
language plpgsql security definer set search_path = ''
as $$
declare
  v_id uuid;
begin
  if not (public.es_admin() or public.dicta_seccion(p_seccion)) then
    raise exception 'sin_permiso' using errcode = '42501';
  end if;
  -- Una sala olvidada no impide abrir otra.
  update public.salas set estado = 'terminada', terminada_en = now()
  where seccion_id = p_seccion and estado <> 'terminada' and abierta_en < now() - interval '4 hours';
  insert into public.salas (seccion_id, tema, ronda, segundos)
  values (p_seccion, p_tema, p_ronda, p_segundos)
  returning id into v_id;
  return v_id;
exception when unique_violation then
  raise exception 'ya_hay_sala' using errcode = '23505';
end;
$$;

create function public.sala_que_controlo(p_sala uuid)
returns public.salas
language plpgsql security definer set search_path = ''
as $$
declare
  v public.salas;
begin
  select * into v from public.salas where id = p_sala for update;
  if not found or not (public.es_admin() or public.dicta_seccion(v.seccion_id)) then
    raise exception 'sin_permiso' using errcode = '42501';
  end if;
  return v;
end;
$$;

-- `p_desde` es la pregunta que el docente tenía a la vista: un doble toque no salta dos.
create function public.avanzar_sala(p_sala uuid, p_desde smallint)
returns void
language plpgsql security definer set search_path = ''
as $$
declare
  v public.salas := public.sala_que_controlo(p_sala);
begin
  if v.estado = 'terminada' or v.pregunta <> p_desde then
    return;
  end if;
  if v.cierra_en > now() then
    raise exception 'pregunta_abierta' using errcode = '55000';
  end if;
  if v.pregunta = (select count(*) from public.relampago_preguntas where tema = v.tema and ronda = v.ronda) then
    update public.salas set estado = 'terminada', terminada_en = now() where id = v.id;
  else
    -- Unos segundos de cuenta regresiva, para que todos empiecen a la vez.
    update public.salas set
      estado = 'en_curso', pregunta = v.pregunta + 1,
      inicia_en = now() + interval '4 seconds',
      cierra_en = now() + interval '4 seconds' + make_interval(secs => v.segundos)
    where id = v.id;
  end if;
end;
$$;

create function public.cerrar_pregunta(p_sala uuid, p_pregunta smallint)
returns void
language plpgsql security definer set search_path = ''
as $$
declare
  v public.salas := public.sala_que_controlo(p_sala);
begin
  if v.estado = 'en_curso' and v.pregunta = p_pregunta and now() between v.inicia_en and v.cierra_en then
    update public.salas set cierra_en = now() where id = v.id;
  end if;
end;
$$;

create function public.terminar_sala(p_sala uuid)
returns void
language plpgsql security definer set search_path = ''
as $$
declare
  v public.salas := public.sala_que_controlo(p_sala);
begin
  if v.estado <> 'terminada' then
    update public.salas set estado = 'terminada', terminada_en = now(), cierra_en = least(cierra_en, now())
    where id = v.id;
  end if;
end;
$$;

-- ---------------------------------------------------------------------------
-- Participación del estudiante
-- ---------------------------------------------------------------------------
create function public.orden_de_opciones(p_secreto uuid, p_persona uuid, p_pregunta smallint, p_total integer)
returns integer[]
language sql immutable set search_path = ''
as $$
  select array_agg(i order by md5(concat_ws(':', p_secreto, p_persona, p_pregunta, i)))
  from generate_series(1, p_total) i;
$$;

create function public.entrar_sala(p_sala uuid)
returns void
language plpgsql security definer set search_path = ''
as $$
declare
  v public.salas;
begin
  if not exists (select 1 from public.perfiles where id = auth.uid() and consentimiento_en is not null) then
    raise exception 'sin_consentimiento' using errcode = '42501';
  end if;
  select * into v from public.salas where id = p_sala and estado <> 'terminada';
  if not found or not public.esta_matriculado(v.seccion_id) then
    raise exception 'sala_cerrada' using errcode = '42501';
  end if;
  insert into public.sala_participantes (sala_id, estudiante_id) values (p_sala, auth.uid()) on conflict do nothing;
end;
$$;

-- `p_opcion` es la posición en que la persona vio la alternativa. No devuelve si acertó: eso se sabe al cerrar.
-- La primera respuesta vale; repetir el envío por mala conexión no la cambia.
create function public.responder_relampago(p_sala uuid, p_pregunta smallint, p_opcion integer)
returns void
language plpgsql security definer set search_path = ''
as $$
declare
  v public.salas;
  q public.relampago_preguntas;
  v_ms integer;
  v_opcion integer;
  v_bien boolean;
begin
  perform public.entrar_sala(p_sala);
  if exists (
    select 1 from public.sala_respuestas
    where sala_id = p_sala and estudiante_id = auth.uid() and pregunta = p_pregunta
  ) then
    return;
  end if;
  select * into v from public.salas where id = p_sala;
  if v.estado <> 'en_curso' or v.pregunta <> p_pregunta or now() < v.inicia_en or now() >= v.cierra_en then
    raise exception 'pregunta_cerrada' using errcode = '55000';
  end if;
  select * into q from public.relampago_preguntas where tema = v.tema and ronda = v.ronda and numero = p_pregunta;
  v_opcion := (public.orden_de_opciones(v.secreto, auth.uid(), p_pregunta, cardinality(q.opciones)))[p_opcion];
  if v_opcion is null then
    raise exception 'opcion_no_valida' using errcode = '22023';
  end if;
  v_ms := extract(epoch from now() - v.inicia_en) * 1000;
  v_bien := v_opcion = q.correcta;
  -- 6 puntos por acertar y hasta 4 por rapidez, que se agotan al minuto (D17).
  insert into public.sala_respuestas (sala_id, estudiante_id, pregunta, opcion, correcta, puntos, milisegundos)
  values (p_sala, auth.uid(), p_pregunta, v_opcion, v_bien,
    case when v_bien then 6 + round(4 * greatest(0, 1 - v_ms / 60000.0)) else 0 end, v_ms)
  on conflict do nothing;
end;
$$;

-- ---------------------------------------------------------------------------
-- Lo que ve cada quien
-- ---------------------------------------------------------------------------
create function public.ver_sala(p_seccion uuid)
returns jsonb
language plpgsql stable security definer set search_path = ''
as $$
declare
  v public.salas;
  q public.relampago_preguntas;
  r public.sala_respuestas;
  v_docente boolean := public.es_admin() or public.dicta_seccion(p_seccion);
  v_total integer;
  v_orden integer[];
  v_cerrada boolean;
  v_pregunta jsonb;
  v_ranking jsonb;
  v_yo jsonb;
begin
  if not (v_docente or public.esta_matriculado(p_seccion)) then
    raise exception 'sin_permiso' using errcode = '42501';
  end if;
  -- La abierta; si no hay, la última, por un rato, para ver los resultados.
  select * into v from public.salas
  where seccion_id = p_seccion
    and (estado <> 'terminada' and abierta_en > now() - interval '4 hours'
      or terminada_en > now() - interval '2 hours')
  order by (estado <> 'terminada') desc, abierta_en desc limit 1;
  if not found then
    return jsonb_build_object('ahora', now(), 'sala', null);
  end if;

  select count(*) into v_total from public.relampago_preguntas where tema = v.tema and ronda = v.ronda;
  v_cerrada := v.estado = 'terminada' or coalesce(now() >= v.cierra_en, false);

  if v.estado = 'en_curso' then
    select * into q from public.relampago_preguntas where tema = v.tema and ronda = v.ronda and numero = v.pregunta;
    select * into r from public.sala_respuestas
      where sala_id = v.id and estudiante_id = auth.uid() and pregunta = v.pregunta;
    v_orden := public.orden_de_opciones(v.secreto, auth.uid(), v.pregunta, cardinality(q.opciones));
    v_pregunta := jsonb_build_object(
      'numero', v.pregunta,
      'enunciado', q.enunciado,
      'opciones', (select jsonb_agg(q.opciones[o] order by n) from unnest(v_orden) with ordinality t (o, n)),
      'inicia_en', v.inicia_en,
      'cierra_en', v.cierra_en,
      'mi_opcion', array_position(v_orden, r.opcion::integer),
      'respondieron', (select count(*) from public.sala_respuestas where sala_id = v.id and pregunta = v.pregunta),
      'solucion', case when v_cerrada then jsonb_build_object(
        'correcta', array_position(v_orden, q.correcta::integer),
        'explicacion', q.explicacion,
        'mis_puntos', r.puntos,
        'elegidas', (
          select jsonb_agg(
            (select count(*) from public.sala_respuestas s
              where s.sala_id = v.id and s.pregunta = v.pregunta and s.opcion = o) order by n)
          from unnest(v_orden) with ordinality t (o, n))
      ) end
    );
  end if;

  if v_cerrada then
    with suma as (
      select p.estudiante_id, coalesce(sum(s.puntos), 0) as puntos,
        count(*) filter (where s.correcta) as aciertos,
        coalesce(sum(s.milisegundos) filter (where s.correcta), 0) as ms
      from public.sala_participantes p
      left join public.sala_respuestas s on s.sala_id = p.sala_id and s.estudiante_id = p.estudiante_id
      where p.sala_id = v.id
      group by p.estudiante_id
    ),
    puesto as (
      select suma.*, public.nombre_para_ranking(f) as nombre,
        row_number() over (order by puntos desc, aciertos desc, ms, public.nombre_para_ranking(f), f.id) as n
      from suma join public.perfiles f on f.id = suma.estudiante_id
    )
    select
      jsonb_agg(jsonb_build_object('puesto', n, 'nombre', nombre, 'puntos', puntos, 'aciertos', aciertos,
        'yo', estudiante_id = auth.uid()) order by n) filter (where n <= 10),
      (jsonb_agg(jsonb_build_object('puesto', n, 'puntos', puntos, 'aciertos', aciertos))
        filter (where estudiante_id = auth.uid())) -> 0
    into v_ranking, v_yo from puesto;
  end if;

  return jsonb_build_object(
    'ahora', now(),
    'sala', jsonb_build_object(
      'id', v.id,
      'estado', v.estado,
      'titulo', (select titulo from public.relampago_rondas where tema = v.tema and ronda = v.ronda),
      'segundos', v.segundos,
      'total', v_total,
      'participantes', (select count(*) from public.sala_participantes where sala_id = v.id),
      'entre', exists (select 1 from public.sala_participantes where sala_id = v.id and estudiante_id = auth.uid()),
      'pregunta', v_pregunta,
      'ranking', coalesce(v_ranking, '[]'::jsonb),
      'yo', v_yo
    )
  );
end;
$$;

-- ---------------------------------------------------------------------------
-- Aviso en vivo
-- ---------------------------------------------------------------------------
-- Canal privado `seccion:<id>`: solo lo escuchan sus estudiantes y su docente.
create function public.escucha_seccion(p_canal text)
returns boolean
language plpgsql stable security definer set search_path = ''
as $$
declare
  v_seccion uuid;
begin
  if p_canal !~ '^seccion:[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$' then
    return false;
  end if;
  v_seccion := substr(p_canal, 9)::uuid;
  return public.esta_matriculado(v_seccion) or public.dicta_seccion(v_seccion) or public.es_admin();
end;
$$;

create policy escuchar_seccion on realtime.messages
  for select to authenticated
  using (extension = 'broadcast' and public.escucha_seccion((select realtime.topic())));

create function public.avisar_sala()
returns trigger
language plpgsql security definer set search_path = ''
as $$
begin
  perform realtime.send('{}'::jsonb, 'sala', 'seccion:' || new.seccion_id, true);
  return null;
end;
$$;

create trigger avisar_sala after insert or update on public.salas
  for each row execute function public.avisar_sala();

-- ---------------------------------------------------------------------------
-- Permisos
-- ---------------------------------------------------------------------------
alter table public.relampago_rondas enable row level security;
alter table public.relampago_preguntas enable row level security;
alter table public.salas enable row level security;
alter table public.sala_participantes enable row level security;
alter table public.sala_respuestas enable row level security;

create policy relampago_rondas_leer on public.relampago_rondas
  for select to authenticated using ((select public.es_docente() or public.es_admin()));
create policy relampago_preguntas_leer on public.relampago_preguntas
  for select to authenticated using ((select public.es_docente() or public.es_admin()));
create policy salas_leer on public.salas
  for select to authenticated using (public.dicta_seccion(seccion_id) or (select public.es_admin()));
-- Sin reglas para participantes y respuestas: solo se llega a ellas por las funciones.

revoke all on public.relampago_rondas, public.relampago_preguntas, public.salas, public.sala_participantes,
  public.sala_respuestas from anon, authenticated;
grant select on public.relampago_rondas, public.relampago_preguntas to authenticated;
grant select (id, seccion_id, tema, ronda, segundos, estado, abierta_en, terminada_en) on public.salas to authenticated;

revoke all on function
  public.palabras_de_mi_nombre(), public.mi_nombre_ranking(), public.elegir_nombre_ranking(integer, integer),
  public.nombre_para_ranking(public.perfiles), public.abrir_sala(uuid, smallint, smallint, smallint),
  public.sala_que_controlo(uuid), public.avanzar_sala(uuid, smallint), public.cerrar_pregunta(uuid, smallint),
  public.terminar_sala(uuid), public.orden_de_opciones(uuid, uuid, smallint, integer), public.entrar_sala(uuid),
  public.responder_relampago(uuid, smallint, integer), public.ver_sala(uuid), public.escucha_seccion(text),
  public.avisar_sala()
  from public, anon, authenticated;
grant execute on function
  public.mi_nombre_ranking(), public.elegir_nombre_ranking(integer, integer),
  public.abrir_sala(uuid, smallint, smallint, smallint), public.avanzar_sala(uuid, smallint),
  public.cerrar_pregunta(uuid, smallint), public.terminar_sala(uuid), public.entrar_sala(uuid),
  public.responder_relampago(uuid, smallint, integer), public.ver_sala(uuid), public.escucha_seccion(text)
  to authenticated;

-- ---------------------------------------------------------------------------
-- Preguntas del tema 8, migradas de la certificación original (legacy/certificaciones-html)
-- ---------------------------------------------------------------------------
insert into public.relampago_rondas (tema, ronda, titulo) values
  (8, 1, 'Explora: ¿crece o decae?'),
  (8, 2, 'Evalúa: cálculo rápido'),
  (8, 3, 'Grafica: asíntota y rango'),
  (8, 4, 'Interpreta: lee el modelo'),
  (8, 5, 'Investiga: detective'),
  (8, 6, 'Desafío: construye tu función'),
  (8, 7, 'Aplica: Derecho y Psicología');

insert into public.relampago_preguntas (tema, ronda, numero, enunciado, opciones, correcta, explicacion) values
  (8, 1, 1, '¿Qué hace $f(x)=3^{x}$ cuando $x$ aumenta?',
    array['Crece', 'Decrece', 'Se queda constante'], 1,
    'Base $3>1$: crece.'),
  (8, 1, 2, '¿Qué hace $f(x)=0.4^{x}$ cuando $x$ aumenta?',
    array['Crece', 'Decrece', 'Se queda constante'], 2,
    'Base entre 0 y 1: decrece.'),
  (8, 1, 3, '¿Por qué punto pasa toda $f(x)=a^{x}$?',
    array['$(0,\,1)$', '$(1,\,0)$', '$(0,\,0)$'], 1,
    'Porque $a^{0}=1$.'),
  (8, 1, 4, 'Si $f(x)=2^{x}$, ¿cuánto vale $f(3)$?',
    array['$6$', '$8$', '$9$', '$5$'], 2,
    '$2^{3}=8$.'),
  (8, 1, 5, '¿Cuál NO puede ser la base de una exponencial?',
    array['$a=1$', '$a=2$', '$a=0.5$'], 1,
    'Con $a=1$ queda $y=1$ (una recta constante).'),
  (8, 2, 1, '¿Cuánto es $4^{-1}$?',
    array['$-4$', '$\dfrac14$', '$4$', '$-\dfrac14$'], 2,
    '$a^{-n}=\dfrac{1}{a^{n}}$.'),
  (8, 2, 2, '¿Cuánto es $2^{3+2}$?',
    array['$12$', '$32$', '$10$', '$25$'], 2,
    '$2^{3}\cdot2^{2}=8\cdot4=32$.'),
  (8, 2, 3, '¿Cuánto es $\left(3^{2}\right)^{2}$?',
    array['$36$', '$81$', '$18$', '$9$'], 2,
    '$(a^{m})^{n}=a^{mn}$ → $3^{4}=81$.'),
  (8, 2, 4, '¿Cuánto es $e^{0}$?',
    array['$0$', '$1$', '$e$', 'No existe'], 2,
    'Cualquier base elevada a 0 da 1.'),
  (8, 2, 5, '¿Cuánto es $10^{-2}$?',
    array['$-20$', '$0.01$', '$0.1$', '$-100$'], 2,
    '$10^{-2}=\dfrac{1}{100}=0.01$.'),
  (8, 3, 1, 'Asíntota de $f(x)=2^{x}+5$:',
    array['$y=5$', '$y=0$', '$y=-5$'], 1,
    'El $+5$ sube la asíntota a $y=5$.'),
  (8, 3, 2, 'Rango de $f(x)=3^{x}-1$:',
    array['$(-1,+\infty)$', '$(0,+\infty)$', '$(1,+\infty)$'], 1,
    'Asíntota $y=-1$ y la curva queda por encima.'),
  (8, 3, 3, 'Asíntota de $f(x)=2^{x-3}$:',
    array['$y=0$', '$y=3$', '$y=-3$'], 1,
    'Mover la curva en $x$ no cambia la asíntota.'),
  (8, 3, 4, '¿Cuál es el dominio de cualquier exponencial?',
    array['$\mathbb{R}$ (todos los reales)', '$x>0$', '$x\neq0$'], 1,
    'Está definida para todo $x$ real.'),
  (8, 3, 5, 'Rango de $f(x)=-2^{x}$:',
    array['$(-\infty,0)$', '$(0,+\infty)$', '$\mathbb{R}$'], 1,
    'El signo menos voltea la curva hacia abajo.'),
  (8, 4, 1, 'En $N(t)=50\cdot1.5^{t}$, ¿cuánto vale el valor inicial $N(0)$?',
    array['$50$', '$1.5$', '$75$', '$0$'], 1,
    'En $t=0$ la potencia vale 1: $N(0)=50$.'),
  (8, 4, 2, 'En $R(t)=75e^{-0.3t}$, el signo menos del exponente indica…',
    array['Decaimiento', 'Crecimiento', 'Valor constante'], 1,
    'Exponente negativo: la cantidad decrece hacia 0.'),
  (8, 4, 3, 'En $Q(n)=1200\left(1-e^{-0.01n}\right)$, ¿qué representa el $1200$?',
    array['El tope al que tiende', 'El valor inicial', 'La tasa de crecimiento'], 1,
    'Cuando $n$ crece, $e^{-0.01n}\to0$ y $Q\to1200$.'),
  (8, 4, 4, 'Si el exponente pasa de $-0.1t$ a $-0.5t$, el decaimiento es…',
    array['Más rápido', 'Más lento', 'Igual'], 1,
    'A mayor tamaño del coeficiente, más rápido decae.'),
  (8, 4, 5, '¿Qué forma describe «crece y se estabiliza»?',
    array['$a\left(1-e^{-kx}\right)$', '$a\,e^{kx}$', '$a\,e^{-kx}$'], 1,
    'Es el patrón de crecimiento con tope.'),
  (8, 5, 1, 'Alguien afirma que $2^{3}\cdot2^{2}=2^{6}$. ¿Es correcto?',
    array['No: es $2^{5}$', 'Sí: se multiplican los exponentes', 'No: es $4^{5}$'], 1,
    'En un producto de potencias de igual base, los exponentes se suman.'),
  (8, 5, 2, 'Un perito redondea a 1 decimal antes de seguir calculando. ¿Qué riesgo hay?',
    array['El error se amplifica', 'Ninguno', 'El resultado siempre sube'], 1,
    'Se redondea solo al final.'),
  (8, 5, 3, 'Un compañero calcula $e^{-0.3t}$ como $(-0.3t)\cdot e$. ¿Qué error cometió?',
    array['Trató el exponente como un factor', 'Confundió la base con 1', 'Ninguno'], 1,
    'El exponente completo va arriba, como potencia de $e$.'),
  (8, 5, 4, 'Alguien dice que $0.9^{x}$ crece «porque 0.9 es positivo». ¿Es correcto?',
    array['No: decrece, la base es menor que 1', 'Sí: crece siempre', 'Es constante'], 1,
    'Lo que decide es si la base es mayor o menor que 1.'),
  (8, 5, 5, 'Un informe dice que la masa «llegó a 0 en 30 días» con el modelo $ae^{-kx}$. Esto es…',
    array['Imposible: solo se acerca a 0', 'Correcto', 'Posible si $k$ es grande'], 1,
    'La asíntota $y=0$ nunca se alcanza.'),
  (8, 6, 1, 'En $f(x)=a\cdot b^{x}+k$ la asíntota es $y=4$. ¿Cuánto vale $k$?',
    array['$4$', '$0$', '$-4$'], 1,
    'La asíntota es $y=k$.'),
  (8, 6, 2, 'Con $k=2$ y $f(0)=7$, ¿cuánto vale $a$?',
    array['$5$', '$7$', '$9$', '$2$'], 1,
    '$f(0)=a+k$, así que $a=7-2=5$.'),
  (8, 6, 3, 'Con $a=3$, $k=0$ y $f(1)=12$, ¿cuánto vale $b$?',
    array['$4$', '$9$', '$36$', '$3$'], 1,
    '$3b=12$ → $b=4$.'),
  (8, 6, 4, 'Si $a>0$, ¿qué base hace que la curva decrezca?',
    array['$b=0.5$', '$b=2$', '$b=1$'], 1,
    'Decrece cuando $0<b<1$.'),
  (8, 6, 5, 'Pasa por $(0,3)$ y tiene asíntota $y=1$. ¿Cuánto vale $a$?',
    array['$2$', '$3$', '$4$', '$1$'], 1,
    '$a=f(0)-k=3-1=2$.'),
  (8, 7, 1, 'En la dosis $R(t)=75e^{-0.3t}$, al pasar las horas la cantidad…',
    array['Disminuye hacia 0', 'Aumenta sin límite', 'Se mantiene igual'], 1,
    'Exponente negativo: decaimiento.'),
  (8, 7, 2, '$Q(n)=1200\left(1-e^{-0.01n}\right)$ tiende a…',
    array['$1200$', '$0$', 'Infinito'], 1,
    '$e^{-0.01n}\to0$, queda 1200.'),
  (8, 7, 3, 'Una deuda crece 5 % mensual: la base del modelo es…',
    array['$1.05$', '$0.05$', '$5$'], 1,
    'Crecer 5 % = multiplicar por 1.05.'),
  (8, 7, 4, 'La curva del olvido es un modelo de…',
    array['Decaimiento exponencial', 'Crecimiento sin límite', 'Función lineal'], 1,
    'Se olvida una fracción cada día.'),
  (8, 7, 5, '¿Una exponencial decreciente puede valer exactamente 0?',
    array['Nunca: solo se acerca', 'Sí, tras suficientes horas', 'Solo si $x$ es negativo'], 1,
    'Esa es la asíntota $y=0$.');

insert into public.meta_esquema (version, descripcion)
values (9, 'Retos relámpago en vivo (H3)');
