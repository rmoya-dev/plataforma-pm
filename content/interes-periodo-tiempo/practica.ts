import { num, soles } from '../formato.ts';
import type { GeneradorPractica } from '../tipos.ts';

// Mismos tipos de ejercicio que los retos, con números al azar. Pendiente de revisión de la responsable.

/** Frecuencia, veces por año y nombre de la unidad. */
const CADA = [
  ['cada semestre', 2, 'semestres'],
  ['cada trimestre', 4, 'trimestres'],
  ['cada bimestre', 6, 'bimestres'],
  ['cada mes', 12, 'meses'],
] as const;
const cada = (i: number) => CADA[i] ?? CADA[0];
const decimal = (p: number) => String(Number((p / 100).toFixed(4)));
const factor = (p: number) => (1 + p / 100).toFixed(2);
/** Capital y meta con una división sencilla. */
const METAS = [1.2, 1.25, 1.4, 1.5, 1.6, 1.75, 2, 2.5, 3] as const;
const meta = (azar: (a: number, b: number) => number) => METAS[azar(0, METAS.length - 1)] ?? 2;

const planteaTiempo: GeneradorPractica = (azar) => {
  const [c, q, p] = [azar(1, 9) * 2000, meta(azar), azar(3, 12)];
  const m = Math.round(c * q);
  const f = (arriba: string, abajo: string) => `$t=\\dfrac{${arriba}}{${abajo}}$`;
  return {
    titulo: 'Cómo se halla el tiempo',
    relato: `${soles(c, 0)} crecen al ${p}\u00a0% anual y deben llegar a ${soles(m, 0)}: $${num(c)}\\,(${factor(p)})^{t}=${num(m)}$.`,
    enunciado: '¿Qué expresión da el tiempo?',
    respuesta: {
      tipo: 'opciones',
      correcta: f(`\\ln(${q})`, `\\ln(${factor(p)})`),
      otras: [
        f(String(q), factor(p)),
        f(`\\ln(${factor(p)})`, `\\ln(${q})`),
        f(`\\ln(${num(m)})`, `\\ln(${factor(p)})`),
      ],
      mensajes: [
        'Dividir no baja un exponente: hace falta el logaritmo.',
        'Está al revés: el logaritmo de la base va abajo.',
        `Falta dividir antes entre el capital: $${num(m)}\\div${num(c)}$.`,
      ],
    },
    pista: 'Primero divide entre el capital. Después aplica $\\ln$ a los dos lados.',
    explicacion: `$(${factor(p)})^{t}=${q}$, entonces $t\\cdot\\ln(${factor(p)})=\\ln(${q})$.`,
  };
};

const logaritmoDivision: GeneradorPractica = (azar) => {
  const [c, q] = [azar(2, 9) * 1000, azar(2, 9)];
  const [M, C] = [num(c * q), num(c)];
  return {
    titulo: 'El logaritmo de una división',
    relato: `Debes calcular $\\ln\\left(\\dfrac{${M}}{${C}}\\right)$.`,
    enunciado: '¿Qué cuenta da lo mismo?',
    respuesta: {
      tipo: 'opciones',
      correcta: `$\\ln(${q})$`,
      otras: [`$\\dfrac{\\ln(${M})}{\\ln(${C})}$`, `$\\ln(${num(c * q - c)})$`, `$\\ln(${M})+\\ln(${C})$`],
      mensajes: [
        'Eso divide dos logaritmos. Aquí se divide primero y se aplica uno solo.',
        'Restaste. Dentro del paréntesis hay una división.',
        'Con dos logaritmos sería una resta, no una suma.',
      ],
    },
    pista: 'Haz primero lo que está dentro del paréntesis.',
    explicacion: `$${M}\\div${C}=${q}$, así que es $\\ln(${q})\\approx${Math.log(q).toFixed(4)}$.`,
  };
};

const cuandoLlega =
  (relato: (c: string, m: string, p: number) => string): GeneradorPractica =>
  (azar) => {
    const [c, q, p] = [azar(1, 9) * 2000, meta(azar), azar(2, 12)];
    const m = Math.round(c * q);
    const t = Math.log(q) / Math.log(1 + p / 100);
    return {
      titulo: 'Cuándo llega a la meta',
      relato: relato(soles(c, 0), soles(m, 0), p),
      enunciado: '¿En cuántos años lo logra? Usa 2 decimales.',
      respuesta: { tipo: 'numero', campo: 'Años', valor: t, decimales: 2 },
      errores: [
        { valor: ((q - 1) * 100) / p, mensaje: 'Eso es con interés simple. Aquí los intereses también ganan.' },
        {
          valor: Math.log(m) / Math.log(1 + p / 100),
          mensaje: 'Falta dividir la meta entre el capital antes de aplicar $\\ln$.',
        },
        { valor: -t, mensaje: 'Divide la meta entre el capital, no al revés.' },
      ],
      pista: 'Divide la meta entre el capital y después aplica $\\ln$.',
      guia: [`$(${factor(p)})^{t}=${q}$.`, `$t=\\dfrac{\\ln(${q})}{\\ln(${factor(p)})}$.`],
      explicacion: `$t\\approx${t.toFixed(2)}$ años.`,
    };
  };

const mismoTiempo: GeneradorPractica = (azar) => {
  const [c, k, p, caso] = [azar(1, 9) * 100, azar(3, 20), azar(3, 12), azar(0, 1)];
  const veces = caso ? 3 : 2;
  const t = (Math.log(veces) / Math.log(1 + p / 100)).toFixed(2);
  const verbo = caso ? 'triplica' : 'duplica';
  return {
    titulo: 'Otro capital, la misma tasa',
    relato: `Al ${p}\u00a0% anual, un depósito de ${soles(c, 0)} se ${verbo} en ${t} años.`,
    enunciado: `¿En cuántos años se ${verbo} uno de ${soles(c * k, 0)} a la misma tasa? Usa 2 decimales.`,
    respuesta: { tipo: 'numero', campo: 'Años', valor: Number(t), decimales: 2 },
    errores: [
      { valor: Number(t) / k, mensaje: 'Más capital no acorta el tiempo. Divide cada meta entre su capital.' },
      { valor: Number(t) * k, mensaje: 'La meta es mayor, pero el capital también. Divide una entre el otro.' },
    ],
    pista: 'Escribe la ecuación y divide entre el capital. ¿Qué queda?',
    guia: [`En los dos casos queda $(${factor(p)})^{t}=${veces}$.`, 'El capital desapareció de la ecuación.'],
    explicacion: `Tarda lo mismo: $${t}$ años. El tiempo depende de la tasa.`,
  };
};

const enPeriodos =
  (enAnios: boolean): GeneradorPractica =>
  (azar) => {
    const [i, c, q, p] = [azar(0, 3), azar(1, 9) * 2000, meta(azar), azar(4, 12)];
    const [frase, n, unidad] = cada(i);
    const periodos = Math.log(q) / Math.log(1 + p / 100 / n);
    const valor = enAnios ? periodos / n : periodos;
    return {
      titulo: enAnios ? 'El tiempo en años' : 'El tiempo en periodos',
      relato: `${soles(c, 0)} deben llegar a ${soles(Math.round(c * q), 0)}. La tasa es ${p}\u00a0% anual, con capitalización ${frase}.`,
      enunciado: `¿Cuántos ${enAnios ? 'años' : unidad} necesita? Usa 2 decimales.`,
      respuesta: { tipo: 'numero', campo: enAnios ? 'Años' : `Cantidad de ${unidad}`, valor, decimales: 2 },
      errores: [
        enAnios
          ? { valor: periodos, mensaje: `Ese resultado está en ${unidad}. Divide entre ${n}.` }
          : { valor: periodos / n, mensaje: `Esos son los años. Te piden ${unidad}.` },
        { valor: Math.log(q) / Math.log(1 + p / 100), mensaje: `Usaste la tasa anual completa. Divídela entre ${n}.` },
        { valor: periodos * n, mensaje: `Para pasar de ${unidad} a años se divide, no se multiplica.` },
      ],
      pista: `La tasa por periodo es la anual entre ${n}.`,
      guia: [
        `Meta entre capital: ${q}.`,
        `En ${unidad}: $\\dfrac{\\ln(${q})}{\\ln\\left(1+\\frac{${decimal(p)}}{${n}}\\right)}\\approx${periodos.toFixed(2)}$.`,
      ],
      explicacion: `Son $${periodos.toFixed(2)}$ ${unidad}, es decir, $${(periodos / n).toFixed(2)}$ años.`,
    };
  };

const promesa: GeneradorPractica = (azar) => {
  const [p, caso, si] = [azar(4, 12), azar(0, 1), azar(0, 1) === 1];
  const t = Math.log(caso ? 3 : 2) / Math.log(1 + p / 100);
  const dice = si ? Math.ceil(t) + 1 : Math.floor(t) - 1;
  const textos = ['Es posible: tarda menos de lo que promete', 'Es exagerada: tarda más de lo que promete'];
  return {
    titulo: 'Revisa el volante',
    relato: `«Con ${p}\u00a0% anual, tu dinero se ${caso ? 'triplica' : 'duplica'} en ${dice} años». Capitaliza una vez al año.`,
    enunciado: '¿Qué dices de esta promesa?',
    respuesta: {
      tipo: 'opciones',
      correcta: textos[si ? 0 : 1] ?? '',
      otras: [textos[si ? 1 : 0] ?? '', 'Depende de cuánto dinero pongas', 'No se puede calcular'],
      mensajes: [
        'Calcula el tiempo real y compáralo con el del volante.',
        'El capital no cambia el tiempo: se cancela al dividir.',
        'Con la tasa basta: usa logaritmos.',
      ],
    },
    pista: `El tiempo real es el logaritmo de ${caso ? 3 : 2} dividido entre el logaritmo de $${factor(p)}$.`,
    explicacion: `Tiempo real: $\\dfrac{\\ln(${caso ? 3 : 2})}{\\ln(${factor(p)})}\\approx${t.toFixed(2)}$ años. Promete ${dice}.`,
  };
};

const PALABRAS: Readonly<Record<number, string>> = {
  2: 'el doble',
  3: 'el triple',
  4: 'cuatro veces',
  5: 'cinco veces',
  6: 'seis veces',
};
const traduceFrase: GeneradorPractica = (azar) => {
  const [k, interes] = [azar(2, 6), azar(0, 2) > 0];
  const valor = interes ? k + 1 : k;
  return {
    titulo: 'Interés o monto',
    relato: `Un cliente pregunta cuándo ${interes ? 'el interés ganado' : 'el monto total'} será ${PALABRAS[k] ?? ''} lo que depositó.`,
    enunciado: '¿Qué valor de $\\dfrac{M}{C}$ usas?',
    respuesta: { tipo: 'numero', campo: 'Valor de M/C', valor },
    // Los valores son vecinos: el mensaje útil va en la pista.
    pista: 'Supón un depósito de 100 soles. ¿Cuánto hay en total al final?',
    guia: [
      interes
        ? `Interés: $${k}\\cdot100=${k * 100}$. Falta sumar lo depositado.`
        : `Monto: $${k}\\cdot100=${k * 100}$. Ya incluye lo depositado.`,
      'Divide el monto entre 100.',
    ],
    explicacion: interes ? `$M=C+${k}C=${k + 1}C$: se usa ${k + 1}.` : `$M=${k}C$: se usa ${k}.`,
  };
};

const cuantasVeces: GeneradorPractica = (azar) => {
  const [a, d, p] = [azar(20, 30), azar(5, 15), azar(3, 9)];
  const e = (n: number) => `$(1.0${p})^{${n}}$ veces`;
  return {
    titulo: 'Años de ventaja',
    relato: `Dos personas invierten lo mismo al ${p}\u00a0% anual. Una empieza a los ${a} años y la otra, a los ${a + d}. Las dos revisan su cuenta a los 70.`,
    enunciado: '¿Cuántas veces el dinero de la segunda tiene la primera?',
    respuesta: {
      tipo: 'opciones',
      correcta: e(d),
      otras: [e(70 - a), e(70 - a - d), `$1.0${p}\\cdot${d}$ veces`],
      mensajes: [
        'Eso es cuánto creció el dinero de la primera. Compáralo con el de la segunda.',
        'Eso es cuánto creció el dinero de la segunda. Compáralo con el de la primera.',
        'Los años van en el exponente: cada año multiplica otra vez.',
      ],
    },
    pista: '¿Cuántos años más creció el dinero de la primera?',
    explicacion: `Creció ${d} años más, y cada año multiplica por $1.0${p}$. Tiene unas ${((1 + p / 100) ** d).toFixed(2)} veces.`,
  };
};

const quienLlega: GeneradorPractica = (azar) => {
  const [c, q, p, i, extra, ganaA] = [
    azar(1, 9) * 10000,
    meta(azar),
    azar(40, 90, 5) / 10,
    azar(0, 3),
    azar(0, 4) / 20,
    azar(0, 1) === 1,
  ];
  const [frase, n] = cada(i);
  const r = Number((p + extra).toFixed(2));
  const [anual, seguida] = [Math.log(q) / Math.log(1 + r / 100), Math.log(q) / Math.log(1 + p / 100 / n) / n];
  const ofertas = [`${r}\u00a0% y capitaliza cada año`, `${p}\u00a0% y capitaliza ${frase}`];
  const [a, b] = ganaA ? ofertas : [ofertas[1], ofertas[0]];
  const correcta = anual < seguida === ganaA ? 'La Caja A' : 'La Caja B';
  return {
    titulo: 'Quién llega primero',
    relato: `Debes convertir ${soles(c, 0)} en ${soles(Math.round(c * q), 0)} lo antes posible. La Caja A paga ${a ?? ''}. La Caja B paga ${b ?? ''}.`,
    enunciado: '¿Con cuál llegas antes?',
    respuesta: {
      tipo: 'opciones',
      correcta,
      otras: [
        correcta === 'La Caja A' ? 'La Caja B' : 'La Caja A',
        'Con las dos al mismo tiempo',
        'Depende del capital',
      ],
      mensajes: [
        'Calcula los dos tiempos en años y elige el menor.',
        'Los tiempos no coinciden. Calcúlalos con todos los decimales.',
        'El capital se cancela: lo que importa es la tasa y la frecuencia.',
      ],
    },
    pista: 'Calcula cada tiempo en sus periodos y pásalo a años.',
    explicacion: `Una vez al año: $${anual.toFixed(3)}$ años. ${frase.charAt(0).toUpperCase()}${frase.slice(1)}: $${seguida.toFixed(3)}$ años.`,
  };
};

/** Clave de reto → ejercicios de su mismo tipo. */
export const practicaReto: Readonly<Record<string, readonly GeneradorPractica[]>> = {
  aurelio: [planteaTiempo],
  asistente: [logaritmoDivision],
  duplicar: [
    cuandoLlega(
      (c, m, p) =>
        `Un consultorio de psicología deposita ${c} al ${p}\u00a0% anual, con capitalización anual. Su meta es ${m}.`,
    ),
    cuandoLlega(
      (c, m, p) =>
        `Una deuda judicial de ${c} crece ${p}\u00a0% anual, con capitalización anual. Preocupa que llegue a ${m}.`,
    ),
  ],
  capital: [mismoTiempo],
  maria: [enPeriodos(false), enPeriodos(true)],
  detector: [promesa],
  'interes-triple': [traduceFrase],
  edad: [cuantasVeces],
  consignacion: [quienLlega],
};
