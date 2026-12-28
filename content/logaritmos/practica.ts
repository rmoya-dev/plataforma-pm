import { num } from '../formato.ts';
import type { GeneradorPractica } from '../tipos.ts';

// Mismos tipos de ejercicio que los retos, con números al azar. Pendiente de revisión de la responsable.

/** Base y exponente con resultado menor que 1 100. */
const POTENCIAS = [
  [2, 3],
  [2, 4],
  [2, 5],
  [2, 7],
  [2, 8],
  [2, 10],
  [3, 4],
  [3, 5],
  [3, 6],
  [4, 3],
  [4, 5],
  [5, 3],
  [5, 4],
  [10, 3],
] as const;
const potencia = (azar: (a: number, b: number) => number) => POTENCIAS[azar(0, POTENCIAS.length - 1)] ?? POTENCIAS[0];

const mismaIgualdad: GeneradorPractica = (azar) => {
  const [b, k] = potencia(azar);
  const r = num(b ** k);
  return {
    titulo: 'De logaritmo a potencia',
    relato: `Sabes que $\\log_{${b}}(${r})=${k}$.`,
    enunciado: '¿Qué igualdad dice lo mismo?',
    respuesta: {
      tipo: 'opciones',
      correcta: `$${b}^{${k}}=${r}$`,
      otras: [`$${k}^{${b}}=${r}$`, `$${b}\\cdot${k}=${r}$`, `$${r}^{${k}}=${b}$`],
      mensajes: [
        `La base es ${b}, el número pequeño de abajo.`,
        'Un logaritmo es un exponente, no un factor.',
        `${r.replace('\\,', '\u00a0')} es el resultado de la potencia, no la base.`,
      ],
    },
    pista: 'La base del logaritmo es también la base de la potencia.',
    explicacion: `${b} elevado a ${k} da $${r}$.`,
  };
};

const cuantasRondas =
  (relato: (b: number) => string): GeneradorPractica =>
  (azar) => {
    const [b, k] = potencia(azar);
    const r = b ** k;
    return {
      titulo: 'Halla el exponente',
      relato: relato(b),
      enunciado: `¿En cuántas rondas llega a ${num(r).replace('\\,', '\u00a0')} personas?`,
      respuesta: { tipo: 'numero', campo: 'Rondas', valor: k },
      errores: [
        { valor: r / b, mensaje: `Dividiste entre ${b}. Busca a qué exponente elevar ${b}.` },
        { valor: k + 2, mensaje: 'Cuenta otra vez cuántas veces multiplicas.' },
      ],
      pista: `Multiplica ${b} por sí mismo hasta llegar y cuenta.`,
      guia: [`Busca el exponente: $${b}^{x}=${num(r)}$.`, `Es lo mismo que $\\log_{${b}}(${num(r)})$.`],
      explicacion: `$${b}^{${k}}=${num(r)}$: son ${k} rondas.`,
    };
  };

const dondeExiste: GeneradorPractica = (azar) => {
  const [h, resta] = [azar(2, 9), azar(0, 1) === 1];
  const [s, o] = resta ? ['', '-'] : ['-', ''];
  return {
    titulo: 'El dominio de un logaritmo',
    relato: `Observa la función $g(x)=\\log(x${resta ? '-' : '+'}${h})$.`,
    enunciado: '¿Para qué valores de $x$ existe?',
    respuesta: {
      tipo: 'opciones',
      correcta: `$x>${s}${h}$`,
      otras: [`$x\\geq${s}${h}$`, `$x>${o}${h}$`, 'Para todos los números'],
      mensajes: [
        'En el borde quedaría $\\log(0)$, que no existe.',
        `Revisa el signo al despejar $x${resta ? '-' : '+'}${h}>0$.`,
        'El logaritmo solo acepta números positivos.',
      ],
    },
    pista: 'Lo que está dentro debe ser mayor que 0.',
    explicacion: `$x${resta ? '-' : '+'}${h}>0$, es decir, $x>${s}${h}$.`,
  };
};

const dejaSola: GeneradorPractica = (azar) => {
  const [a, b, c, v] = [azar(2, 6), azar(2, 5), azar(1, 9), azar(11, 40)];
  const d = a * (v - c);
  return {
    titulo: 'Deja sola la potencia',
    relato: `Resuelve $${a}\\,(${b}^{x}-${c})=${d}$.`,
    enunciado: `¿Cuánto vale $${b}^{x}$?`,
    respuesta: { tipo: 'numero', campo: 'Valor de la potencia', valor: v },
    errores: [
      { valor: v - c, mensaje: `Falta sumar ${c} a los dos lados.` },
      { valor: v - 2 * c, mensaje: `El ${c} está restando: pasa sumando.` },
      { valor: d + c, mensaje: `Primero divide entre ${a}, que multiplica a todo el paréntesis.` },
    ],
    pista: `Deshaz primero el ${a} y después el ${c}.`,
    guia: [`Divide entre ${a}: $${b}^{x}-${c}=${v - c}$.`, `Suma ${c}.`],
    explicacion: `$${b}^{x}=${v - c}+${c}=${v}$.`,
  };
};

const bajaExponente: GeneradorPractica = (azar) => {
  const [b, v] = [azar(2, 5), azar(6, 300)];
  const x = Math.log(v) / Math.log(b);
  return {
    titulo: 'Baja el exponente',
    relato: `La potencia ya quedó sola: $${b}^{x}=${v}$.`,
    enunciado: '¿Cuánto vale $x$? Usa 2 decimales.',
    respuesta: { tipo: 'numero', campo: 'Valor de x', valor: x, decimales: 2 },
    errores: [
      { valor: v / b, mensaje: 'Dividir no baja un exponente. Usa logaritmos.' },
      { valor: Math.log(v / b), mensaje: 'Son dos logaritmos que se dividen, no el logaritmo de una división.' },
      { valor: Math.log(v), mensaje: `Falta dividir entre $\\ln(${b})$.` },
    ],
    pista: 'Aplica $\\ln$ a los dos lados.',
    guia: [`$x\\cdot\\ln(${b})=\\ln(${v})$.`, `Divide entre $\\ln(${b})$.`],
    explicacion: `$x=\\dfrac{\\ln(${v})}{\\ln(${b})}\\approx${x.toFixed(2)}$.`,
  };
};

const incognitaDentro: GeneradorPractica = (azar) => {
  const [k, a, suma] = [azar(1, 3), azar(1, 8), azar(0, 1) === 1];
  const d = 10 ** k;
  const x = suma ? d - a : d + a;
  return {
    titulo: 'La incógnita dentro',
    relato: `Resuelve $\\log(x${suma ? '+' : '-'}${a})=${k}$.`,
    enunciado: '¿Cuánto vale $x$?',
    respuesta: { tipo: 'numero', campo: 'Valor de x', valor: x },
    errores: [
      { valor: d, mensaje: `Eso vale todo lo de dentro. Falta ${suma ? 'restar' : 'sumar'} ${a}.` },
      { valor: suma ? d + a : d - a, mensaje: `Revisa el signo al pasar el ${a}.` },
      { valor: 10 * k + (suma ? -a : a), mensaje: `$10^{${k}}$ no es $10\\cdot${k}$.` },
    ],
    pista: 'Sin base escrita, la base es 10. Pasa a potencia.',
    guia: [`$x${suma ? '+' : '-'}${a}=10^{${k}}=${num(d)}$.`, `${suma ? 'Resta' : 'Suma'} ${a}.`],
    explicacion: `$x=${num(d)}${suma ? '-' : '+'}${a}=${num(x)}$.`,
  };
};

const quePasoSigue: GeneradorPractica = (azar) => {
  const [b, m] = [`1.${String(azar(2, 12)).padStart(2, '0')}`, `${azar(1, 4)}.${azar(3, 9)}`];
  return {
    titulo: 'Despeja el exponente',
    relato: `Un modelo de deuda lleva a la ecuación $${b}^{t}=${m}$.`,
    enunciado: '¿Cómo se calcula $t$?',
    respuesta: {
      tipo: 'opciones',
      correcta: `$t=\\dfrac{\\ln(${m})}{\\ln(${b})}$`,
      otras: [
        `$t=\\dfrac{${m}}{${b}}$`,
        `$t=\\ln\\left(\\dfrac{${m}}{${b}}\\right)$`,
        `$t=\\dfrac{\\ln(${b})}{\\ln(${m})}$`,
      ],
      mensajes: [
        'Dividir deshace una multiplicación. Aquí $t$ es un exponente.',
        'Ese es el logaritmo de una división. Se dividen los dos logaritmos.',
        'Está al revés: el logaritmo de la base va abajo.',
      ],
    },
    pista: 'Aplica logaritmo a los dos lados y divide entre el logaritmo de la base.',
    explicacion: `$t\\cdot\\ln(${b})=\\ln(${m})$, y se divide entre $\\ln(${b})$.`,
  };
};

const evaluaModelo =
  (relato: string): GeneradorPractica =>
  (azar) => {
    const [a, b, t] = [azar(70, 95, 5), azar(10, 20), azar(0, 1) * 90 + 9];
    const k = Math.log10(t + 1);
    return {
      titulo: 'Evalúa el modelo',
      relato: `${relato} $f(t)=${a}-${b}\\log(t+1)$, con $t$ en semanas.`,
      enunciado: `¿Cuál es el puntaje cuando $t=${t}$?`,
      respuesta: { tipo: 'numero', campo: 'Puntaje', valor: a - b * k },
      errores: [
        { valor: a, mensaje: 'Ese es el puntaje al inicio, cuando $t=0$.' },
        { valor: (a - b) * k, mensaje: 'Primero multiplica por el logaritmo y después resta.' },
        { valor: a + b * k, mensaje: 'El modelo resta: el puntaje baja.' },
      ],
      pista: `¿Cuánto vale $\\log(${t + 1})$? Piensa en potencias de 10.`,
      guia: [`Dentro: $${t}+1=${t + 1}$.`, `$\\log(${t + 1})=${k}$.`],
      explicacion: `$${a}-${b}\\cdot${k}=${a - b * k}$ puntos.`,
    };
  };

const cuandoQueda: GeneradorPractica = (azar) => {
  const [c, k, m] = [azar(60, 120, 10), azar(1, 4), azar(5, 30, 5)];
  const x = Math.log(c / m) / (k / 10);
  return {
    titulo: 'Cuándo queda esa cantidad',
    relato: `Un medicamento sigue $C(x)=${c}e^{-0.${k}x}$ mg, con $x$ en horas.`,
    enunciado: `¿Después de cuántas horas quedan ${m} mg? Usa 2 decimales.`,
    respuesta: { tipo: 'numero', campo: 'Horas', valor: x, decimales: 2 },
    errores: [
      { valor: Math.log(c / m), mensaje: `Falta dividir entre $0.${k}$.` },
      { valor: c / m / (k / 10), mensaje: 'Falta aplicar $\\ln$ antes de dividir.' },
      { valor: Math.log(c - m) / (k / 10), mensaje: `El ${c} multiplica a la potencia: divide, no restes.` },
    ],
    pista: `Deja sola la potencia: divide entre ${c}.`,
    guia: [
      `$e^{-0.${k}x}=\\dfrac{${m}}{${c}}$.`,
      `$-0.${k}x=\\ln\\left(\\dfrac{${m}}{${c}}\\right)\\approx${Math.log(m / c).toFixed(4)}$.`,
    ],
    explicacion: `$x=\\dfrac{${Math.log(m / c).toFixed(4)}}{-0.${k}}\\approx${x.toFixed(2)}$ horas.`,
  };
};

const enQueMomento: GeneradorPractica = (azar) => {
  const [a, b, h, k] = [azar(70, 95, 5), azar(10, 20), azar(1, 5), azar(1, 2)];
  const v = a - b * k;
  const t = 10 ** k - h;
  return {
    titulo: 'En qué momento',
    relato: `El recuerdo promedio de un grupo sigue $f(t)=${a}-${b}\\log(t+${h})$, con $t$ en días.`,
    enunciado: `¿En qué día el promedio es ${v}?`,
    respuesta: { tipo: 'numero', campo: 'Días', valor: t },
    errores: [
      { valor: 10 ** k, mensaje: `Eso vale $t+${h}$. Falta restar ${h}.` },
      {
        valor: a - b * Math.log10(v + h),
        mensaje: 'Reemplazaste el puntaje en lugar de $t$. Iguala la función a ese valor.',
      },
      { valor: 10 ** k + h, mensaje: `El ${h} suma: pasa restando.` },
    ],
    pista: 'Deja solo el logaritmo y pásalo a potencia de 10.',
    guia: [`$-${b}\\log(t+${h})=${v}-${a}=-${a - v}$.`, `$\\log(t+${h})=${k}$, es decir, $t+${h}=10^{${k}}$.`],
    explicacion: `$t=${10 ** k}-${h}=${t}$ días.`,
  };
};

/** Clave de reto → ejercicios de su mismo tipo. */
export const practicaReto: Readonly<Record<string, readonly GeneradorPractica[]>> = {
  definicion: [mismaIgualdad],
  cadena: [
    cuantasRondas((b) => `Un rumor multiplica por ${b} su alcance en cada ronda. Empezó en una persona.`),
    cuantasRondas((b) => `Una campaña legal multiplica por ${b} sus inscritos en cada ronda. Empezó con una persona.`),
  ],
  dominio: [dondeExiste],
  'potencia-sola': [dejaSola, bajaExponente],
  dentro: [incognitaDentro],
  error: [quePasoSigue],
  'puntaje-inicial': [
    evaluaModelo('El puntaje de memoria de un grupo sigue'),
    evaluaModelo('El recuerdo de un artículo de ley sigue'),
  ],
  dosis: [cuandoQueda],
  testimonio: [enQueMomento],
};
