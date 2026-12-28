import { num, soles } from '../formato.ts';
import type { GeneradorPractica } from '../tipos.ts';

// Mismos tipos de ejercicio que los retos, con números al azar. Pendiente de revisión de la responsable.

/** Frecuencia y veces por año. */
const CADA = [
  ['cada semestre', 2],
  ['cada trimestre', 4],
  ['cada bimestre', 6],
  ['cada mes', 12],
] as const;
const cada = (i: number) => CADA[i] ?? CADA[0];
const monto = (c: number, p: number, n: number, t: number) => c * (1 + p / 100 / n) ** (n * t);
const decimal = (p: number) => String(Number((p / 100).toFixed(4)));

const interesDelSegundo =
  (relato: (c: string, p: number) => string): GeneradorPractica =>
  (azar) => {
    const [c, p] = [azar(1, 9) * 10000, azar(2, 12)];
    const primero = (c * p) / 100;
    const valor = Math.round(((c + primero) * p) / 100);
    return {
      titulo: 'El interés del segundo año',
      relato: relato(soles(c, 0), p),
      enunciado: '¿Cuántos soles de interés se generan en el segundo año?',
      respuesta: { tipo: 'numero', campo: 'Interés del segundo año (S/)', valor },
      errores: [
        { valor: primero, mensaje: 'Ese es el interés del primer año. En el segundo se calcula sobre un poco más.' },
        { valor: primero + valor, mensaje: 'Esos son los intereses de los dos años juntos.' },
        { valor: c + primero, mensaje: 'Ese es el monto al final del primer año. Calcula su interés.' },
      ],
      pista: '¿Cuánto dinero hay al empezar el segundo año?',
      guia: [
        `Fin del primer año: $${num(c)}+${num(primero)}=${num(c + primero)}$.`,
        `Segundo año: $${num(c + primero)}\\cdot${decimal(p)}$.`,
      ],
      explicacion: `$${num(c + primero)}\\cdot${decimal(p)}=${num(valor)}$ soles.`,
    };
  };

const leeEstado: GeneradorPractica = (azar) => {
  const [compuesto, c, p] = [azar(0, 1) === 1, azar(1, 9) * 10000, azar(2, 9)];
  const m = [0, 1, 2].map((t) => Math.round(compuesto ? monto(c, p, 1, t) : c * (1 + (p * t) / 100)));
  const [si, no] = compuesto ? ['Compuesto', 'Simple'] : ['Simple', 'Compuesto'];
  return {
    titulo: 'Lee los montos',
    relato: `Al final de los años 0, 1 y 2, una cuenta tiene ${m.map((x) => soles(x, 0)).join('; ')}.`,
    enunciado: '¿Qué interés paga y a qué tasa anual?',
    respuesta: {
      tipo: 'opciones',
      correcta: `${si}, al ${p}\u00a0%`,
      otras: [`${no}, al ${p}\u00a0%`, `${si}, al ${p}0\u00a0%`, `${no}, al 1.0${p}\u00a0%`],
      mensajes: [
        'Resta los montos seguidos. ¿Aumenta siempre lo mismo?',
        `Un ${p}0\u00a0% sería mucho más. Divide el primer aumento entre el capital.`,
        `$1.0${p}$ es el factor, no la tasa. Y revisa si aumenta siempre lo mismo.`,
      ],
    },
    pista: 'Resta y divide los montos seguidos: ¿cuál de los dos resultados se repite?',
    explicacion: compuesto
      ? `Los aumentos no son iguales, pero el factor sí: $1.0${p}$. Es compuesto.`
      : `Cada año aumenta lo mismo: ${soles((c * p) / 100, 0)}. Es simple.`,
  };
};

const cuantoMas: GeneradorPractica = (azar) => {
  const [c, p, t] = [azar(1, 9) * 1000, azar(4, 12), azar(5, 12)];
  const [simple, compuesto] = [c * (1 + (p * t) / 100), monto(c, p, 1, t)];
  return {
    titulo: 'Compuesto menos simple',
    relato: `Guardas ${soles(c, 0)} al ${p}\u00a0% anual durante ${t} años. Con interés simple tendrías ${soles(simple, 0)}.`,
    enunciado: '¿Cuántos soles más tendrías con interés compuesto anual? Usa 2 decimales.',
    respuesta: { tipo: 'numero', campo: 'Diferencia (S/)', valor: compuesto - simple, decimales: 2 },
    errores: [
      { valor: compuesto, mensaje: 'Ese es el monto compuesto. Falta restar el simple.' },
      {
        valor: compuesto - c,
        mensaje: 'Restaste el capital: eso es el interés compuesto. Te piden la diferencia con el simple.',
      },
    ],
    pista: 'Calcula primero el monto compuesto.',
    guia: [`$${num(c)}\\,(1+${decimal(p)})^{${t}}\\approx${num(compuesto, 2)}$.`, `Resta $${num(simple)}$.`],
    explicacion: `$${num(compuesto, 2)}-${num(simple)}\\approx${num(compuesto - simple, 2)}$ soles.`,
  };
};

const vecesAlAnio =
  (quien: string): GeneradorPractica =>
  (azar) => {
    const [m, t] = [[1, 2, 3, 4, 6][azar(0, 4)] ?? 1, azar(2, 7)];
    const n = 12 / m;
    return {
      titulo: 'Cuenta las capitalizaciones',
      relato: `${quien} capitaliza cada ${m === 1 ? 'mes' : `${m} meses`}.`,
      enunciado: `¿Cuántas capitalizaciones hay en ${t} años?`,
      respuesta: { tipo: 'numero', campo: 'Capitalizaciones', valor: n * t },
      errores: [
        { valor: m * t, mensaje: 'Multiplicaste los meses por los años. ¿Cuántas veces cabe ese periodo en 12 meses?' },
        { valor: n, mensaje: 'Eso es en un solo año.' },
        { valor: 12 * t, mensaje: 'Esos son los meses. No capitaliza todos los meses.' },
      ],
      pista: 'Primero halla cuántas veces capitaliza en un año.',
      guia: [`En un año: $12\\div${m}=${n}$.`, `En ${t} años: $${n}\\cdot${t}$.`],
      explicacion: `$${n}\\cdot${t}=${n * t}$ capitalizaciones.`,
    };
  };

const calculaMonto =
  (relato: string): GeneradorPractica =>
  (azar) => {
    const [i, c, p, t] = [azar(0, 3), azar(2, 40) * 1000, azar(3, 12), azar(2, 6)];
    const [frase, n] = cada(i);
    const valor = monto(c, p, n, t);
    return {
      titulo: 'Calcula el monto',
      relato: `${relato} ${soles(c, 0)} al ${p}\u00a0% anual, con capitalización ${frase}, durante ${t} años.`,
      enunciado: '¿Cuál es el monto final? Usa 2 decimales.',
      respuesta: { tipo: 'numero', campo: 'Monto (S/)', valor, decimales: 2 },
      errores: [
        {
          valor: c * (1 + p / 100) ** (n * t),
          mensaje: `La tasa es para todo el año. Repártela: divídela entre ${n}.`,
        },
        { valor: c * (1 + p / 100 / n) ** t, mensaje: `El exponente cuenta capitalizaciones: ${n} por año.` },
        { valor: monto(c, p, 1, t), mensaje: `Así capitaliza una vez al año. Aquí es ${frase}.` },
        { valor: valor - c, mensaje: 'Ese es el interés. El monto incluye el capital.' },
      ],
      pista: `¿Cuántas veces capitaliza en un año?`,
      guia: [
        `$n=${n}$ y el exponente es $${n}\\cdot${t}=${n * t}$.`,
        `Base: $1+\\dfrac{${decimal(p)}}{${n}}$, sin redondear.`,
      ],
      explicacion: `$M=${num(c)}\\left(1+\\dfrac{${decimal(p)}}{${n}}\\right)^{${n * t}}\\approx${num(valor, 2)}$ soles.`,
    };
  };

const depositoDeHoy =
  (relato: (m: string, t: number) => string): GeneradorPractica =>
  (azar) => {
    const [i, m, p, t] = [azar(0, 3), azar(5, 60) * 1000, azar(3, 12), azar(2, 6)];
    const [frase, n] = cada(i);
    const f = (1 + p / 100 / n) ** (n * t);
    return {
      titulo: 'Cuánto depositar hoy',
      relato: `${relato(soles(m, 0), t)} El banco paga ${p}\u00a0% anual, con capitalización ${frase}.`,
      enunciado: '¿Cuánto debe depositar hoy? Usa 2 decimales.',
      respuesta: { tipo: 'numero', campo: 'Depósito de hoy (S/)', valor: m / f, decimales: 2 },
      errores: [
        { valor: m * f, mensaje: 'Sale más que la meta. Para volver al presente se divide.' },
        { valor: m / (1 + p / 100) ** t, mensaje: `Así capitaliza una vez al año. Aquí es ${frase}.` },
        { valor: m / (1 + p / 100) ** (n * t), mensaje: `Falta dividir la tasa entre ${n}.` },
      ],
      pista: 'El depósito debe ser menor que la meta.',
      guia: [
        `Exponente: $${n}\\cdot${t}=${n * t}$.`,
        `$C=\\dfrac{${num(m)}}{\\left(1+\\frac{${decimal(p)}}{${n}}\\right)^{${n * t}}}$.`,
      ],
      explicacion: `$C\\approx${num(m / f, 2)}$ soles.`,
    };
  };

const revisaFormula: GeneradorPractica = (azar) => {
  const [i, c, p, t] = [azar(0, 3), azar(2, 40) * 1000, azar(3, 12), azar(2, 6)];
  const [frase, n] = cada(i);
  const f = (base: string, e: number) => `$${num(c)}\\left(${base}\\right)^{${e}}$`;
  const [repartida, entera] = [`1+\\dfrac{${decimal(p)}}{${n}}`, `1+${decimal(p)}`];
  return {
    titulo: 'La fórmula correcta',
    relato: `Un préstamo de ${soles(c, 0)} al ${p}\u00a0% anual capitaliza ${frase} durante ${t} años.`,
    enunciado: '¿Qué expresión da la deuda final?',
    respuesta: {
      tipo: 'opciones',
      correcta: f(repartida, n * t),
      otras: [f(entera, n * t), f(repartida, t), f(entera, t)],
      mensajes: [
        'Aplica toda la tasa anual en cada periodo. Falta repartirla.',
        `El exponente solo cuenta años. Faltan las ${n} capitalizaciones de cada uno.`,
        'Así capitaliza una sola vez al año.',
      ],
    },
    pista: 'La tasa se divide y los años se multiplican por el mismo número.',
    explicacion: `Con $n=${n}$: la tasa se divide entre ${n} y el exponente es $${n}\\cdot${t}=${n * t}$.`,
  };
};

const comparaOfertas =
  (titulo: string, iguales: boolean): GeneradorPractica =>
  (azar) => {
    const p = azar(40, 90, 5) / 10;
    const [i, extra, ganaA] = [azar(0, 3), iguales ? 0 : azar(1, 4) / 20, azar(0, 1) === 1];
    const [frase, n] = cada(i);
    const c = azar(1, 9) * 10000;
    const t = azar(4, 10);
    // Una capitaliza una vez al año, con la misma tasa o un poco más; la otra, más seguido.
    const [q, anual, seguida] = [Number((p + extra).toFixed(2)), monto(c, p + extra, 1, t), monto(c, p, n, t)];
    const ofertas = [`${q}\u00a0% y capitaliza cada año`, `${p}\u00a0% y capitaliza ${frase}`];
    const [a, b] = ganaA ? ofertas : [ofertas[1], ofertas[0]];
    const mejorEsAnual = anual > seguida;
    const correcta = mejorEsAnual === ganaA ? 'El Banco A' : 'El Banco B';
    const dif = Math.abs(anual - seguida);
    return {
      titulo,
      relato: `Vas a invertir ${soles(c, 0)} durante ${t} años. El Banco A paga ${a ?? ''}. El Banco B paga ${b ?? ''}.`,
      enunciado: '¿Con cuál terminas con más dinero?',
      respuesta: {
        tipo: 'opciones',
        correcta,
        otras: [
          correcta === 'El Banco A' ? 'El Banco B' : 'El Banco A',
          'Con los dos igual',
          'Depende de cuánto inviertas',
        ],
        mensajes: [
          'Calcula el monto final de cada uno y compara.',
          'Cambia la tasa o la frecuencia: los montos no coinciden.',
          'Con otro capital cambia la diferencia, pero no cuál gana.',
        ],
      },
      pista: 'Calcula los dos montos con el mismo capital y plazo.',
      explicacion: `Una vez al año: ${soles(anual)}. ${frase.charAt(0).toUpperCase()}${frase.slice(1)}: ${soles(seguida)}. La diferencia es ${soles(dif)}.`,
    };
  };

/** Clave de reto → ejercicios de su mismo tipo. */
export const practicaReto: Readonly<Record<string, readonly GeneradorPractica[]>> = {
  'segundo-anio': [
    interesDelSegundo((c, p) => `Un fondo de ${c} gana ${p}\u00a0% anual y capitaliza cada año.`),
    interesDelSegundo((c, p) => `Una indemnización impaga de ${c} genera ${p}\u00a0% anual y capitaliza cada año.`),
  ],
  tabla: [leeEstado],
  diferencia: [cuantoMas],
  frecuencias: [vecesAlAnio('Una caja municipal'), vecesAlAnio('Un préstamo'), vecesAlAnio('Un fondo de ahorro')],
  investigacion: [
    calculaMonto('Un equipo de psicología deposita'),
    calculaMonto('Un juzgado ordena depositar'),
    calculaMonto('Una familia ahorra'),
  ],
  'valor-presente': [
    depositoDeHoy((m, t) => `Un consultorio necesitará ${m} dentro de ${t} años para mudarse.`),
    depositoDeHoy((m, t) => `Un estudio deberá pagar ${m} dentro de ${t} años.`),
  ],
  practicante: [revisaFormula],
  'dos-bancos': [comparaOfertas('Misma tasa, distinta frecuencia', true)],
  defensoria: [comparaOfertas('Tasa contra frecuencia', false)],
};
