import { num, numero } from '../formato.ts';
import type { GeneradorPractica } from '../tipos.ts';

// Mismos tipos de ejercicio que los retos, con números al azar. Pendiente de revisión de la responsable.

const factor = (p: number) => (1 - p / 100).toFixed(2);

const escribeEcuacion =
  (relato: (c: number, b: number, n: string) => string): GeneradorPractica =>
  (azar) => {
    const [c, b, n] = [azar(10, 60, 5), azar(2, 5), azar(1000, 9000, 500)];
    return {
      titulo: 'De la pregunta a la ecuación',
      relato: relato(c, b, numero(n)),
      enunciado: '¿Qué ecuación se resuelve?',
      respuesta: {
        tipo: 'opciones',
        correcta: `$${c}\\cdot${b}^{x}=${num(n)}$`,
        otras: [`$${num(n)}\\cdot${b}^{x}=${c}$`, `$${c * b}^{x}=${num(n)}$`, `$${b}\\cdot${c}^{x}=${num(n)}$`],
        mensajes: [
          'Intercambiaste la cantidad inicial y la final.',
          `El exponente es solo del ${b}: no se puede juntar con ${c}.`,
          `Lo que se repite es multiplicar por ${b}. Ese es el que va elevado.`,
        ],
      },
      pista: 'Cantidad inicial, por el factor elevado a $x$, igual a la cantidad final.',
      explicacion: `Empieza en ${c}, se multiplica por ${b} en cada periodo y debe llegar a ${numero(n)}.`,
    };
  };

const divideInicial: GeneradorPractica = (azar) => {
  const [c, b, v] = [azar(10, 60, 5), azar(2, 5), azar(20, 200)];
  return {
    titulo: 'Deja sola la potencia',
    relato: `Una población sigue el modelo $${c}\\cdot${b}^{x}$ y debe llegar a ${numero(c * v)}.`,
    enunciado: `¿Cuánto vale $${b}^{x}$?`,
    respuesta: { tipo: 'numero', campo: 'Valor de la potencia', valor: v },
    errores: [
      { valor: c * v - c, mensaje: `El ${c} multiplica a la potencia: divide, no restes.` },
      { valor: (c * v) / b, mensaje: `Dividiste entre la base. Divide entre la cantidad inicial, ${c}.` },
    ],
    pista: `El ${c} está multiplicando a la potencia.`,
    guia: [`$${c}\\cdot${b}^{x}=${num(c * v)}$.`, `Divide entre ${c}.`],
    explicacion: `$${b}^{x}=\\dfrac{${num(c * v)}}{${c}}=${v}$.`,
  };
};

const cuandoCrece =
  (relato: (c: number, b: number, n: string) => string, unidad: string): GeneradorPractica =>
  (azar) => {
    const [c, b, v] = [azar(10, 60, 5), azar(2, 5), azar(20, 200)];
    const x = Math.log(v) / Math.log(b);
    return {
      titulo: 'Cuándo llega',
      relato: relato(c, b, numero(c * v)),
      enunciado: `¿En cuántos ${unidad}? Usa 2 decimales.`,
      respuesta: { tipo: 'numero', campo: `Cantidad de ${unidad}`, valor: x, decimales: 2 },
      errores: [
        { valor: Math.log(c * v) / Math.log(b), mensaje: `Falta dividir antes entre ${c}.` },
        { valor: v / b, mensaje: 'Un exponente no se baja dividiendo. Usa logaritmos.' },
        { valor: Math.log(v), mensaje: `Falta dividir entre $\\ln(${b})$.` },
      ],
      pista: `Divide entre ${c} y después aplica $\\ln$.`,
      guia: [`$${b}^{x}=${v}$.`, `$x=\\dfrac{\\ln(${v})}{\\ln(${b})}$.`],
      explicacion: `$x\\approx${x.toFixed(2)}$ ${unidad}.`,
    };
  };

const entreEnteros: GeneradorPractica = (azar) => {
  const [c, b, k] = [azar(5, 20), azar(2, 3), azar(4, 8)];
  const [bajo, alto] = [c * b ** k, c * b ** (k + 1)];
  // Lejos de los bordes, para que la estimación no sea dudosa.
  const n = Math.round(bajo + ((alto - bajo) * azar(2, 8)) / 10);
  const o = (i: number) => `Entre ${i} y ${i + 1}`;
  return {
    titulo: 'Estima sin despejar',
    relato: `Una población sigue el modelo $N(x)=${c}\\cdot${b}^{x}$, con $x$ en días. Se busca cuándo llega a ${numero(n)}.`,
    enunciado: '¿Entre qué días ocurre?',
    respuesta: {
      tipo: 'opciones',
      correcta: o(k),
      otras: [o(k - 2), o(k + 2), o(Math.round(n / (c * b)) + 20)],
      mensajes: [
        'En ese momento todavía es menor. Prueba con días posteriores.',
        'En ese momento ya se pasó. Prueba con días anteriores.',
        'Dividir no basta: la población se multiplica cada día.',
      ],
    },
    pista: 'Prueba con números enteros hasta encontrar uno que no llegue y otro que se pase.',
    explicacion: `$${c}\\cdot${b}^{${k}}=${num(bajo)}$ y $${c}\\cdot${b}^{${k + 1}}=${num(alto)}$.`,
  };
};

const cuandoBaja =
  (relato: (c: string, p: number, n: string) => string): GeneradorPractica =>
  (azar) => {
    const [c, p, q] = [azar(1, 9) * 1000, azar(2, 12), azar(40, 85, 5)];
    const n = (c * q) / 100;
    const x = Math.log(q / 100) / Math.log(1 - p / 100);
    return {
      titulo: 'Cuándo baja a esa cantidad',
      relato: relato(numero(c), p, numero(n)),
      enunciado: '¿En cuántos años? Usa 2 decimales.',
      respuesta: { tipo: 'numero', campo: 'Años', valor: x, decimales: 2 },
      errores: [
        { valor: -x, mensaje: 'Divide la cantidad final entre la inicial, no al revés.' },
        {
          valor: (100 - q) / p,
          mensaje: 'Restaste siempre el mismo porcentaje del inicio. Cada año se pierde de lo que queda.',
        },
        { valor: Math.log(q / 100) / Math.log(p / 100), mensaje: `El factor es lo que queda: $${factor(p)}$.` },
      ],
      pista: `El factor es $${factor(p)}$. Divide la cantidad final entre la inicial.`,
      guia: [
        `$(${factor(p)})^{x}=${(q / 100).toFixed(2)}$.`,
        `$x=\\dfrac{\\ln(${(q / 100).toFixed(2)})}{\\ln(${factor(p)})}$.`,
      ],
      explicacion: `Los dos logaritmos son negativos y el tiempo sale positivo: $${x.toFixed(2)}$ años.`,
    };
  };

const divisionCorrecta: GeneradorPractica = (azar) => {
  const [c, p, q] = [azar(1, 9) * 1000, azar(2, 12), azar(40, 85, 5)];
  const [C, N, b] = [num(c), num((c * q) / 100), factor(p)];
  const f = (a: string, d: string) => `$x=\\dfrac{\\ln(${a})}{\\ln(${d})}$`;
  return {
    titulo: 'La división en su lugar',
    relato: `Una población baja de ${numero(c)} a ${numero((c * q) / 100)} según el modelo $${C}\\,(${b})^{x}$.`,
    enunciado: '¿Qué expresión da un tiempo positivo y correcto?',
    respuesta: {
      tipo: 'opciones',
      correcta: f(`${N}/${C}`, b),
      otras: [f(`${C}/${N}`, b), f(`${N}/${C}`, `1.${String(p).padStart(2, '0')}`), f(b, `${N}/${C}`)],
      mensajes: [
        'Da un tiempo negativo: invertiste la división.',
        `Ese factor crece. Si pierde ${p}\u00a0%, queda $${b}$.`,
        'El logaritmo del factor va abajo.',
      ],
    },
    pista: `Divide los dos lados entre $${C}$. ¿Qué queda a la derecha?`,
    explicacion: `$(${b})^{x}=\\dfrac{${N}}{${C}}$: la cantidad final entre la inicial.`,
  };
};

const conBaseE =
  (relato: (c: number, k: string) => string, unidad: string): GeneradorPractica =>
  (azar) => {
    const [c, k, q] = [azar(1, 9) * 100, azar(2, 12), azar(2, 8)];
    const K = `0.${String(k).padStart(2, '0')}`;
    const x = Math.log(q) / (k / 100);
    return {
      titulo: 'El tiempo con base e',
      relato: relato(c, K),
      enunciado: `¿En cuántas ${unidad} serán ${numero(c * q)}? Usa 2 decimales.`,
      respuesta: { tipo: 'numero', campo: `Cantidad de ${unidad}`, valor: x, decimales: 2 },
      errores: [
        { valor: Math.log(q), mensaje: `Falta dividir entre $${K}$.` },
        { valor: q / (k / 100), mensaje: 'Falta aplicar $\\ln$ antes de dividir.' },
        { valor: Math.log(c * q) / (k / 100), mensaje: `Falta dividir antes entre ${c}.` },
      ],
      pista: `Divide entre ${c} y aplica $\\ln$.`,
      guia: [`$e^{${K}x}=${q}$.`, `$${K}x=\\ln(${q})\\approx${Math.log(q).toFixed(6)}$.`],
      explicacion: `$x=\\dfrac{${Math.log(q).toFixed(6)}}{${K}}\\approx${x.toFixed(2)}$ ${unidad}.`,
    };
  };

const llegaONo: GeneradorPractica = (azar) => {
  const [a, m, k, caso] = [azar(4, 12), azar(1, 9) * 100, azar(2, 8), azar(0, 1)];
  const tope = (1 + a) * m;
  const n = caso ? Math.round((tope * 0.8) / 10) * 10 : Math.round((tope * 1.2) / 10) * 10;
  const textos = ['No: supera el tope', 'Sí, en algún momento'];
  const correcta = textos[caso] ?? '';
  return {
    titulo: '¿Es alcanzable?',
    relato: `Una población sigue $P(x)=\\dfrac{${num(tope)}}{1+${a}e^{-0.${k}x}}$, con $x$ en años.`,
    enunciado: `¿Llegará a ${numero(n)}?`,
    respuesta: {
      tipo: 'opciones',
      correcta,
      otras: [textos[1 - caso] ?? '', 'Solo si la población inicial fuera mayor', 'Sí, y después lo duplicará'],
      mensajes: [
        'Compara la cantidad buscada con el número de arriba de la fracción.',
        'La población inicial no cambia el tope.',
        'Esta población se frena: no se duplica sin límite.',
      ],
    },
    pista: 'Cuando $x$ es muy grande, la potencia casi desaparece. ¿Qué queda?',
    explicacion: `Empieza en ${numero(m)} y se acerca a ${numero(tope)}. ${numero(n)} está por ${caso ? 'debajo: sí llega' : 'encima: no llega'}.`,
  };
};

const PREGUNTAS = [
  ['¿Cuántas personas habrá en 6 años?', 0],
  ['¿Cuántos casos habrá dentro de 4 meses?', 0],
  ['¿Qué cantidad queda después de 10 días?', 0],
  ['¿Cuándo llegará a 50\u00a0000 personas?', 1],
  ['¿En cuánto tiempo se triplicará?', 1],
  ['¿Después de cuántos días quedará la mitad?', 1],
] as const;
const quePide: GeneradorPractica = (azar) => {
  const [pregunta, tipo] = PREGUNTAS[azar(0, PREGUNTAS.length - 1)] ?? PREGUNTAS[0];
  const textos = ['Calcular una potencia', 'Usar un logaritmo'];
  return {
    titulo: 'Qué operación pide',
    relato: `Una población sigue $N_0\\cdot b^{x}$ y conoces $N_0$ y $b$. Te preguntan: «${pregunta}»`,
    enunciado: '¿Qué hace falta?',
    respuesta: {
      tipo: 'opciones',
      correcta: textos[tipo] ?? '',
      otras: [textos[1 - tipo] ?? '', 'Sacar una raíz', 'Faltan datos'],
      mensajes: [
        '¿Qué falta: la cantidad o el tiempo?',
        'La raíz sirve cuando se desconoce la base.',
        'Con el modelo y la pregunta alcanza.',
      ],
    },
    pista: '¿Lo que buscas está arriba, en el exponente?',
    explicacion: tipo
      ? 'Se busca el tiempo, que está en el exponente: hace falta logaritmo.'
      : 'Se conoce el tiempo: se reemplaza y se calcula la potencia.',
  };
};

const cuandoConTope: GeneradorPractica = (azar) => {
  const [a, m, k, q] = [azar(4, 12), azar(1, 9) * 100, azar(2, 8), azar(0, 2)];
  const K = (1 + a) * m;
  // La meta es la mitad, tres cuartos o cuatro quintos del tope.
  const [parte, resto] = (
    [
      [0.5, 1],
      [0.75, 1 / 3],
      [0.8, 0.25],
    ] as const
  )[q as 0 | 1 | 2];
  const n = Math.round(K * parte);
  const x = Math.log(a / resto) / (k / 10);
  return {
    titulo: 'El tiempo en un modelo con tope',
    relato: `Las personas atendidas siguen $P(x)=\\dfrac{${num(K)}}{1+${a}e^{-0.${k}x}}$, con $x$ en años.`,
    enunciado: `¿En cuántos años son ${numero(n)}? Usa 2 decimales.`,
    respuesta: { tipo: 'numero', campo: 'Años', valor: x, decimales: 2 },
    errores: [
      { valor: Math.log(a / resto), mensaje: `Falta dividir entre $0.${k}$.` },
      { valor: -x, mensaje: 'Los dos números son negativos: al dividir, el tiempo sale positivo.' },
      { valor: Math.log((a * n) / K) / (k / 10), mensaje: 'Falta restar 1 al denominador antes de dividir.' },
    ],
    pista: `Halla primero el denominador: $${num(K)}\\div${num(n)}$.`,
    guia: [
      `$1+${a}e^{-0.${k}x}=${(1 / parte).toFixed(4)}$.`,
      `$e^{-0.${k}x}=\\dfrac{${resto.toFixed(4)}}{${a}}\\approx${(resto / a).toFixed(6)}$.`,
      `$-0.${k}x\\approx${Math.log(resto / a).toFixed(6)}$.`,
    ],
    explicacion: `$x\\approx${x.toFixed(2)}$ años.`,
  };
};

/** Clave de reto → ejercicios de su mismo tipo. */
export const practicaReto: Readonly<Record<string, readonly GeneradorPractica[]>> = {
  ecuacion: [
    escribeEcuacion(
      (c, b, n) => `Un rumor lo saben ${c} personas y cada día se multiplica por ${b}. ¿Cuándo lo sabrán ${n}?`,
    ),
    escribeEcuacion(
      (c, b, n) =>
        `Una petición ciudadana empieza con ${c} firmas y cada día se multiplican por ${b}. ¿Cuándo serán ${n}?`,
    ),
  ],
  aisla: [
    divideInicial,
    cuandoCrece(
      (c, b, n) => `Un video educativo tiene ${c} vistas y cada día se multiplican por ${b}. Debe llegar a ${n}.`,
      'días',
    ),
  ],
  entre: [entreEnteros],
  comunidad: [
    cuandoBaja(
      (c, p, n) =>
        `Un centro poblado de ${c} habitantes pierde ${p}\u00a0% cada año. Un programa se activa cuando baja a ${n}.`,
    ),
    cuandoBaja(
      (c, p, n) =>
        `Una lengua originaria tiene ${c} hablantes y pierde ${p}\u00a0% cada año. Se busca cuándo quedarán ${n}.`,
    ),
  ],
  signo: [divisionCorrecta],
  'base-e': [
    conBaseE(
      (c, k) => `Las llamadas a una línea de apoyo siguen $L(x)=${c}\\,e^{${k}x}$, con $x$ en semanas.`,
      'semanas',
    ),
    conBaseE((c, k) => `Las denuncias en línea siguen $D(x)=${c}\\,e^{${k}x}$, con $x$ en semanas.`, 'semanas'),
  ],
  imposible: [llegaONo],
  orden: [quePide],
  represa: [cuandoConTope],
};
