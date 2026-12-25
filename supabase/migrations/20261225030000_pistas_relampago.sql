-- H3 · Pistas en los retos relámpago (ADR-0014).
-- Reversión: supabase/rollbacks/20261225030000_pistas_relampago.down.sql
--
-- Principios:
--   * La pista recuerda la regla; no dice cuál es la alternativa correcta.
--   * Se ve desde que se abre la pregunta y sigue visible al cerrar, junto a la explicación.
--   * Es opcional: una pregunta sin pista funciona igual.

alter table public.relampago_preguntas add column pista text check (trim(pista) <> '');
comment on column public.relampago_preguntas.pista is
  'La ve el estudiante mientras responde: no debe revelar la respuesta.';

-- Igual que antes, más `pista`.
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

-- Reglas tomadas de la teoría de la certificación original (legacy/certificaciones-html).
update public.relampago_preguntas p set pista = v.pista
from (values
  (1, 1, 'Compara la base $a$ con 1: si $a>1$, la función crece; si $0<a<1$, decrece.'),
  (1, 2, 'Compara la base $a$ con 1: si $a>1$, la función crece; si $0<a<1$, decrece.'),
  (1, 3, 'Prueba con $x=0$: ¿cuánto vale $a^{0}$?'),
  (1, 4, 'El exponente dice cuántas veces se multiplica la base: $a^{3}=a\cdot a\cdot a$.'),
  (1, 5, 'Una exponencial debe crecer o decrecer. ¿Con qué base el valor no cambia nunca?'),
  (2, 1, 'Exponente negativo: $a^{-n}=\dfrac{1}{a^{n}}$. No vuelve negativo el resultado.'),
  (2, 2, 'Resuelve primero todo el exponente y después calcula la potencia.'),
  (2, 3, 'Potencia de una potencia: los exponentes se multiplican, $(a^{m})^{n}=a^{mn}$.'),
  (2, 4, '$e$ es un número, como cualquier otra base. ¿Cuánto vale $a^{0}$?'),
  (2, 5, 'Exponente negativo: $a^{-n}=\dfrac{1}{a^{n}}$.'),
  (3, 1, 'En $f(x)=a\cdot b^{x}+k$, el número $k$ sube o baja toda la curva. La asíntota es $y=k$.'),
  (3, 2, 'Ubica la asíntota $y=k$. Si $a>0$, la curva queda por encima; si $a<0$, por debajo.'),
  (3, 3, 'Un cambio en el exponente mueve la curva hacia los lados. Solo $k$, el número que se suma fuera, mueve la asíntota.'),
  (3, 4, 'El dominio son los valores que puede tomar $x$. ¿Hay algún exponente que no se pueda usar?'),
  (3, 5, 'Mira el signo delante de la potencia: si es positivo, la curva queda por encima de la asíntota; si es negativo, por debajo.'),
  (4, 1, 'El valor inicial se obtiene con $t=0$. Recuerda que $b^{0}=1$.'),
  (4, 2, 'Si $k>0$, $e^{kt}$ crece y $e^{-kt}$ decrece.'),
  (4, 3, 'Imagina un $n$ muy grande: $e^{-0.01n}$ se acerca a 0. ¿Qué queda?'),
  (4, 4, 'En $e^{-kt}$, el número $k$ indica qué tan rápido cambia la cantidad. Compara los dos valores.'),
  (4, 5, 'Cuando $x$ crece, $e^{-kx}$ se acerca a 0 y $e^{kx}$ aumenta sin límite. Revisa qué le pasa a cada fórmula.'),
  (5, 1, 'En un producto de potencias de igual base, la base se conserva y los exponentes se suman.'),
  (5, 2, 'Un redondeo temprano pasa a todas las operaciones que siguen.'),
  (5, 3, 'Compara $e^{-0.3t}$ con $(-0.3t)\cdot e$. ¿Qué lugar ocupa $-0.3t$ en cada una?'),
  (5, 4, 'No basta con que la base sea positiva. Compárala con 1: si $a>1$, crece; si $0<a<1$, decrece.'),
  (5, 5, 'Piensa en la asíntota: ¿la curva llega a tocarla?'),
  (6, 1, 'En $f(x)=a\cdot b^{x}+k$, el número $k$ sube o baja la curva y ubica su asíntota.'),
  (6, 2, 'En $x=0$ se cumple $b^{0}=1$, así que $f(0)=a+k$.'),
  (6, 3, 'En $x=1$ queda $f(1)=a\cdot b+k$. Reemplaza lo que ya conoces.'),
  (6, 4, 'Compara la base con 1: si $b>1$, la curva crece; si $0<b<1$, decrece.'),
  (6, 5, 'La asíntota te da $k$. Luego usa $f(0)=a+k$.'),
  (7, 1, 'Mira el signo del exponente: si $k>0$, $e^{kt}$ crece y $e^{-kt}$ decrece.'),
  (7, 2, 'Imagina un $n$ muy grande: $e^{-0.01n}$ se acerca a 0. ¿Qué número queda?'),
  (7, 3, 'Cada mes se debe el 100 % anterior más el aumento. Escríbelo como un solo número decimal.'),
  (7, 4, 'Cada día se recuerda solo una parte de lo del día anterior. ¿La base es mayor o menor que 1?'),
  (7, 5, 'Piensa en la asíntota: la curva se acerca a ella. ¿La alcanza?')
) as v (ronda, numero, pista)
where p.tema = 8 and p.ronda = v.ronda and p.numero = v.numero;

insert into public.meta_esquema (version, descripcion)
values (11, 'Pistas en los retos relámpago (H3)');
