-- Piloto del tema 1 (docs/ENCARGO_MEJORA_PEDAGOGICA.md) y puntos por rapidez a elección del docente.
--
-- Principios:
--   * Los retos conservan su clave: cambia el orden, no la identidad. Ningún avance ni XP se pierde.
--   * La rapidez es una opción de cada sala, apagada al inicio (cambia la D17). Las salas anteriores se jugaron con ella.
--   * El repaso de una sala ya jugada no puede mostrar preguntas que no se hicieron ese día: por eso `desde`.
--
-- Reversión: supabase/rollbacks/20261226050000_piloto_tema_1.down.sql

-- ---------------------------------------------------------------------------
-- Orden de los retos
-- ---------------------------------------------------------------------------
insert into public.certificaciones (clave, tema, retos) values
  ('ecuaciones-lineales', 1, array['investigador', 'terreno', 'porcentajes', 'horas', 'ancho', 'signo', 'factura', 'margen', 'peritaje'])
on conflict (clave) do update set retos = excluded.retos;

-- ---------------------------------------------------------------------------
-- Puntos por rapidez, opcionales
-- ---------------------------------------------------------------------------
alter table public.salas add column rapidez boolean not null default false;
comment on column public.salas.rapidez is 'Si es falso, cada acierto vale 10 puntos y el tiempo solo desempata.';
update public.salas set rapidez = true;
grant select (rapidez) on public.salas to authenticated;

drop function public.abrir_sala(uuid, smallint, smallint, smallint);
create function public.abrir_sala(
  p_seccion uuid, p_tema smallint, p_ronda smallint, p_segundos smallint, p_rapidez boolean default false
)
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
  insert into public.salas (seccion_id, tema, ronda, segundos, rapidez)
  values (p_seccion, p_tema, p_ronda, p_segundos, p_rapidez)
  returning id into v_id;
  return v_id;
exception when unique_violation then
  raise exception 'ya_hay_sala' using errcode = '23505';
end;
$$;

revoke all on function public.abrir_sala(uuid, smallint, smallint, smallint, boolean) from public, anon, authenticated;
grant execute on function public.abrir_sala(uuid, smallint, smallint, smallint, boolean) to authenticated;

create or replace function public.responder_relampago(p_sala uuid, p_pregunta smallint, p_opcion integer)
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
  -- 10 puntos por acierto; el tiempo solo desempata. Si el docente activó la rapidez: 6 por acertar y hasta 4 más
  -- por responder pronto (el tiempo agregado no da puntos).
  insert into public.sala_respuestas (sala_id, estudiante_id, pregunta, opcion, correcta, puntos, milisegundos)
  values (p_sala, auth.uid(), p_pregunta, v_opcion, v_bien,
    case
      when not v_bien then 0
      when v.rapidez then 6 + round(4 * greatest(0, 1 - v_ms / (v.segundos * 1000.0)))
      else 10
    end, v_ms)
  on conflict do nothing;
end;
$$;

-- Igual que antes, más `rapidez`: la sala dice cómo se puntúa.
create or replace function public.ver_sala(p_seccion uuid)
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
      'pista', q.pista,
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
      'rapidez', v.rapidez,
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
-- Preguntas en vivo del tema 1: siguen el orden nuevo y se reemplazan tres
-- ---------------------------------------------------------------------------
alter table public.relampago_preguntas add column desde timestamptz not null default '-infinity';
comment on column public.relampago_preguntas.desde is 'Desde cuándo se juega. El repaso de una sala anterior no la muestra.';

-- Igual que antes, sin las preguntas que se agregaron después de jugar la sala.
create or replace function public.resumen_sala(p_sala uuid)
returns jsonb
language plpgsql stable security definer set search_path = ''
as $$
declare
  v public.salas;
begin
  select * into v from public.salas where id = p_sala;
  if not found or not (
    public.es_admin() or public.dicta_seccion(v.seccion_id)
    or exists (select 1 from public.sala_participantes where sala_id = v.id and estudiante_id = auth.uid())
  ) then
    raise exception 'sin_permiso' using errcode = '42501';
  end if;
  if v.estado <> 'terminada' then
    raise exception 'sala_abierta' using errcode = '55000';
  end if;
  return jsonb_build_object(
    'tema', v.tema,
    'participantes', (select count(*) from public.sala_participantes where sala_id = v.id),
    'preguntas', coalesce((
      select jsonb_agg(jsonb_build_object(
        'numero', q.numero,
        'enunciado', q.enunciado,
        'pista', q.pista,
        'correcta', q.opciones[q.correcta],
        'explicacion', q.explicacion,
        'aciertos', (select count(*) from public.sala_respuestas s
          where s.sala_id = v.id and s.pregunta = q.numero and s.correcta),
        'mi_respuesta', q.opciones[r.opcion],
        'acerte', coalesce(r.correcta, false)
      ) order by q.numero)
      from public.relampago_preguntas q
      left join public.sala_respuestas r
        on r.sala_id = v.id and r.pregunta = q.numero and r.estudiante_id = auth.uid()
      where q.tema = v.tema and q.ronda = v.ronda and q.desde <= v.abierta_en
        -- La última no cuenta si la sala terminó antes de que apareciera.
        and (q.numero < v.pregunta or (q.numero = v.pregunta and v.cierra_en > v.inicia_en))
    ), '[]'::jsonb)
  );
end;
$$;

-- Las respuestas ya dadas siguen a su pregunta; las de una pregunta retirada quedan guardadas fuera de la ronda.
with cambio (ronda, antes, ahora) as (values
  (1, 3, 2),
  (1, 4, 3),
  (1, 2, 4),
  (2, 2, 3),
  (3, 5, 3),
  (3, 3, 4),
  (2, 3, 203),
  (2, 4, 204),
  (3, 4, 304)
)
update public.sala_respuestas r set pregunta = 100 + c.ahora
from cambio c join public.salas s on s.tema = 1 and s.ronda = c.ronda
where r.sala_id = s.id and r.pregunta = c.antes;
update public.sala_respuestas r set pregunta = r.pregunta - 100
from public.salas s where s.id = r.sala_id and s.tema = 1 and r.pregunta > 100;

delete from public.relampago_preguntas where tema = 1;
update public.relampago_rondas set titulo = 'Comprende: del texto a la ecuación' where tema = 1 and ronda = 1;
insert into public.relampago_preguntas (tema, ronda, numero, enunciado, opciones, correcta, explicacion, pista) values
  (1, 1, 1, 'Un taller cobra S/ 40 fijos y S/ 25 por hora. ¿Cuánto cobra por $x$ horas?',
    array['$40+25x$', '$65x$', '$25+40x$'], 1,
    'Los 40 se cobran una sola vez; los 25, por cada hora.',
    'Prueba con 2 horas y observa qué operaciones haces.'),
  (1, 1, 2, '«El doble de un número, menos 7, es 15». ¿Qué ecuación es?',
    array['$2x-7=15$', '$2(x-7)=15$', '$7-2x=15$'], 1,
    'Primero se duplica y después se resta 7.',
    'Sigue el orden de la frase: ¿qué se hace primero?'),
  (1, 1, 3, 'Un rectángulo mide $x$ de ancho y 30 m de largo. Su perímetro es…',
    array['$2x+60$', '$30x$', '$x+30$'], 1,
    'Dos anchos y dos largos: $2x+2\cdot30$. $30x$ es el área.',
    'El perímetro recorre los cuatro lados.'),
  (1, 1, 4, 'Un precio $x$ sube $10\,\%$. El nuevo precio es…',
    array['$1.10x$', '$x+10$', '$0.10x$'], 1,
    '$x+0.10x=1.10x$.',
    'Es el $100\,\%$ que había más el $10\,\%$ que se agrega.'),
  (1, 1, 5, 'Un descuento de $25\,\%$ sobre $x$ soles. Se paga…',
    array['$0.75x$', '$0.25x$', '$x-25$'], 1,
    '$x-0.25x=0.75x$.',
    'Si se descuenta la cuarta parte, ¿qué parte se paga?'),
  (1, 2, 1, 'Si $3x+5=20$, entonces $x$ vale…',
    array['$5$', '$15$', '$8.33$'], 1,
    '$3x=15$, entonces $x=5$.',
    'Primero quita el 5 que suma; después el 3 que multiplica.'),
  (1, 2, 2, 'Un psicólogo cobra S/ 100 por la evaluación y S/ 50 por cada sesión. Recibió S/ 600. ¿Cuántas sesiones tuvo?',
    array['10', '12', '14'], 1,
    '$100+50x=600$, entonces $50x=500$ y $x=10$ sesiones.',
    'Primero descuenta lo que se paga una sola vez.'),
  (1, 2, 3, 'Si $4x-3=2x+9$, entonces $x$ vale…',
    array['$6$', '$2$', '$3$'], 1,
    '$2x=12$, entonces $x=6$.',
    'Pasa $2x$ a la izquierda restando y el 3 a la derecha sumando.'),
  (1, 2, 4, 'Para resolver $6x-4=2x+12$, alguien escribe $6x+2x=12+4$. ¿Qué debió escribir?',
    array['$6x-2x=12+4$', '$6x+2x=12-4$', '$6x-2x=12-4$'], 1,
    'Se resta $2x$ y se suma 4 en los dos lados: $4x=16$, entonces $x=4$.',
    '$2x$ está sumando a la derecha. ¿Con qué operación lo quitas de ahí? ¿Y el 4, que está restando?'),
  (1, 2, 5, '¿Cómo se comprueba que $x=6$ es solución?',
    array['Reemplazándolo en los dos lados de la ecuación original', 'Resolviendo otra ecuación', 'Viendo que es un número entero'], 1,
    'Si los dos lados dan lo mismo, es solución.',
    'Una ecuación es una balanza: ¿cómo sabes que está en equilibrio?'),
  (1, 3, 1, 'Un total de S/ 236 ya incluye $18\,\%$ de impuesto. El valor sin impuesto es…',
    array['S/ 200', 'S/ 193.52', 'S/ 218'], 1,
    '$\dfrac{236}{1.18}=200$ soles.',
    'Plantea $1.18x=236$.'),
  (1, 3, 2, '¿Por qué no se quita un impuesto de $18\,\%$ restando $18\,\%$ del total?',
    array['Porque el impuesto se calculó sobre el valor sin impuesto', 'Porque los impuestos no se pueden quitar', 'Porque hay que restar $20\,\%$'], 1,
    '$18\,\%$ de 236 es 42.48, pero el impuesto fue 36.',
    '¿Sobre qué cantidad se calculó el impuesto?'),
  (1, 3, 3, 'Un producto cuesta S/ 40 y se quiere ganar $20\,\%$ del precio de venta $p$. ¿Qué ecuación es correcta?',
    array['$p=40+0.20p$', '$p=40+0.20\cdot40$', '$p=40-0.20p$'], 1,
    '$0.80p=40$, entonces $p=50$ soles.',
    'La ganancia es una parte del precio de venta, no del costo.'),
  (1, 3, 4, 'Un equipo de S/ 6 000 dura 5 años y pierde lo mismo cada año. ¿Cuánto vale a los 2 años?',
    array['S/ 3 600', 'S/ 2 400', 'S/ 4 800'], 1,
    'Pierde $1\,200$ por año: $6\,000-2\,400=3\,600$ soles.',
    'Halla primero cuánto pierde en un año.'),
  (1, 3, 5, 'Una impresora costó S/ 2 400 y pierde S/ 300 cada año. ¿Al cabo de cuántos años valdrá S/ 900?',
    array['5', '3', '8'], 1,
    'Debe perder $2\,400-900=1\,500$ soles, y $1\,500\div300=5$ años.',
    'Calcula primero cuánto valor debe perder.');
update public.relampago_preguntas set desde = now()
where tema = 1 and (ronda, numero) in ((2, 2), (2, 4), (3, 5));

insert into public.meta_esquema (version, descripcion)
values (19, 'Piloto del tema 1: orden de retos, preguntas en vivo y rapidez opcional');
