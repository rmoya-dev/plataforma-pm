import { conSigno, num } from '../formato.ts';
import type { Laboratorio } from '../tipos.ts';

export const discriminante: Laboratorio = {
  titulo: 'sube y baja la parábola',
  contexto: 'La curva es $y=x^{2}-4x+3$. Corta al eje $x$ en 1 y en 3: su ecuación tiene dos soluciones.',
  apuestas: [
    {
      situacion: 'Toda la curva sube 5 unidades: el número solo pasa de 3 a 8.',
      pregunta: '¿Cuántas veces cortará al eje $x$?',
      opciones: [
        { clave: 'a', texto: 'Dos veces, igual que antes' },
        { clave: 'b', texto: 'Una vez' },
        { clave: 'c', texto: 'Ninguna' },
      ],
      correcta: 'c',
      valores: { c: 8 },
      explicacion: 'La curva queda por encima del eje. Por eso $\\Delta=16-32=-16$ es negativo: no hay solución real.',
    },
    {
      situacion: 'Ahora la curva baja: el número solo pasa de 3 a $-5$.',
      pregunta: '¿Dónde quedan los cortes con el eje $x$?',
      opciones: [
        { clave: 'a', texto: 'Los dos a la derecha del cero' },
        { clave: 'b', texto: 'Uno a cada lado del cero' },
        { clave: 'c', texto: 'Ya no hay cortes' },
      ],
      correcta: 'b',
      valores: { c: -5 },
      explicacion: 'Al bajar, los cortes se separan: quedan en $-1$ y en 5. Una solución es negativa.',
    },
  ],
  caso: {
    situacion: 'La curva $y=x^{2}-4x+3$ corta al eje $x$ en dos puntos.',
    meta: 'súbela hasta que toque al eje $x$ una sola vez.',
    mueve: ['c'],
    cumple: ({ b = 0, c = 0 }) => b * b === 4 * c,
    logro: 'La curva apenas toca el eje. Ahí $\\Delta=0$ y hay una sola solución.',
  },
  parametros: [
    {
      clave: 'b',
      nombre: 'Número que acompaña a x',
      simbolo: '',
      escribir: String,
      minimo: -6,
      maximo: 6,
      paso: 1,
      inicial: -4,
    },
    { clave: 'c', nombre: 'Número solo', simbolo: '', escribir: String, minimo: -5, maximo: 10, paso: 1, inicial: 3 },
  ],
  dibujo: ({ b = 0, c = 0 }) => ({
    trazos: [{ funcion: { tipo: 'parabola', a: 1, b, c } }],
    x: [-8, 8],
    y: [-16, 20],
  }),
  tiradores: ({ c = 0 }) => [{ x: 0, y: c, eje: 'y', mover: (_, py) => ({ c: py }) }],
  lectura: ({ b = 0, c = 0 }) => {
    const d = b * b - 4 * c;
    const caso =
      d > 0
        ? 'corta al eje $x$ en dos puntos: dos soluciones'
        : d === 0
          ? 'toca al eje $x$ en un punto: una solución'
          : 'no toca al eje $x$: ninguna solución real';
    return `$x^{2}${conSigno(b, 'x')}${conSigno(c)}=0$ tiene $\\Delta=${d}$: ${caso}.`;
  },
};

const factor = (r: number) => (r === 0 ? 'x' : `(x${conSigno(-r)})`);

export const factores: Laboratorio = {
  titulo: 'mueve las soluciones',
  contexto: 'La curva corta al eje $x$ en $-1$ y en 4. Su ecuación es $(x+1)(x-4)=0$, es decir, $x^{2}-3x-4=0$.',
  apuestas: [
    {
      situacion: 'La primera solución pasa de $-1$ a $-4$. La otra no cambia.',
      pregunta: '¿Qué factor le corresponde ahora?',
      opciones: [
        { clave: 'a', texto: '$(x+4)$' },
        { clave: 'b', texto: '$(x-4)$' },
        { clave: 'c', texto: '$(x-1)$' },
      ],
      correcta: 'a',
      valores: { r: -4 },
      explicacion: 'El factor vale cero cuando $x=-4$: $-4+4=0$. Dentro del paréntesis, el signo se ve al revés.',
    },
    {
      situacion: 'Ahora las soluciones son $-1$ y 1.',
      pregunta: '¿Qué pasa con el término $-3x$?',
      opciones: [
        { clave: 'a', texto: 'Queda igual' },
        { clave: 'b', texto: 'Desaparece' },
        { clave: 'c', texto: 'Pasa a ser $3x$' },
      ],
      correcta: 'b',
      valores: { s: 1 },
      explicacion: 'Ese término sale de sumar las soluciones, y $-1+1=0$. Queda $x^{2}-1=0$.',
    },
  ],
  caso: {
    situacion: 'Conoces una ecuación y quieres ver sus soluciones en la gráfica.',
    meta: 'mueve las dos soluciones hasta formar $x^{2}-x-6=0$.',
    cumple: ({ r = 0, s = 0 }) => r + s === 1 && r * s === -6,
    logro: 'Las soluciones son $-2$ y 3: multiplicadas dan $-6$ y sumadas dan 1.',
  },
  parametros: [
    {
      clave: 'r',
      nombre: 'Primera solución',
      simbolo: '',
      escribir: String,
      minimo: -5,
      maximo: 5,
      paso: 1,
      inicial: -1,
    },
    {
      clave: 's',
      nombre: 'Segunda solución',
      simbolo: '',
      escribir: String,
      minimo: -5,
      maximo: 5,
      paso: 1,
      inicial: 4,
    },
  ],
  dibujo: ({ r = 0, s = 0 }) => ({
    trazos: [{ funcion: { tipo: 'parabola', a: 1, b: -(r + s), c: r * s } }],
    puntos: [
      [r, 0],
      [s, 0],
    ],
    x: [-8, 8],
    y: [-28, 30],
  }),
  tiradores: ({ r = 0, s = 0 }) => [
    { x: r, y: 0, eje: 'x', mover: (px) => ({ r: px }) },
    { x: s, y: 0, eje: 'x', mover: (px) => ({ s: px }) },
  ],
  lectura: ({ r = 0, s = 0 }) =>
    `$${factor(r)}${factor(s)}=0$ equivale a $x^{2}${conSigno(-(r + s), 'x')}${conSigno(r * s)}=0$. Dentro del paréntesis, el signo se ve al revés.`,
};

export const charla: Laboratorio = {
  titulo: 'la misma ganancia, dos veces',
  contexto:
    'Un centro de mediación organiza una charla. Con $x$ asistentes gana $40x-x^{2}$ soles. Con 10 asistentes gana S/ 300.',
  apuestas: [
    {
      situacion: 'Si llega más gente, hay que contratar más personal y la ganancia deja de subir.',
      pregunta: '¿Con cuántos asistentes volvería a ganar S/ 300?',
      opciones: [
        { clave: 'a', texto: '20' },
        { clave: 'b', texto: '30' },
        { clave: 'c', texto: '40' },
      ],
      correcta: 'b',
      valores: { x: 30 },
      explicacion: '$40\\cdot30-30^{2}=1\\,200-900=300$. La curva pasa dos veces por esa altura: al subir y al bajar.',
    },
    {
      situacion: 'El centro quiere ganar S/ 300, pero en la sala solo caben 20 personas.',
      pregunta: '¿Cuántos asistentes necesita?',
      opciones: [
        { clave: 'a', texto: '10' },
        { clave: 'b', texto: '20' },
        { clave: 'c', texto: '30' },
      ],
      correcta: 'a',
      valores: { x: 10 },
      explicacion: '10 y 30 cumplen la ecuación, pero 30 no caben. Con 20 ganaría $800-400=400$ soles, otra cantidad.',
    },
  ],
  caso: {
    situacion: 'La sala admite 20 personas y el centro gana $40x-x^{2}$ soles con $x$ asistentes.',
    meta: 'halla con cuántos asistentes gana S/ 375 sin pasar del límite de la sala.',
    cumple: ({ x }) => x === 15,
    logro: '$40\\cdot15-15^{2}=600-225=375$. Con 25 ganaría lo mismo, pero no caben.',
  },
  parametros: [
    { clave: 'x', nombre: 'Asistentes', simbolo: '', escribir: String, minimo: 0, maximo: 40, paso: 1, inicial: 5 },
  ],
  dibujo: ({ x = 0 }) => ({
    trazos: [{ funcion: { tipo: 'parabola', a: -1, b: 40, c: 0 } }],
    puntos: [[x, 40 * x - x * x]],
    x: [0, 42],
    y: [-50, 450],
    ejes: { x: 'Asistentes', y: 'Soles' },
    desdeCero: true,
  }),
  tiradores: ({ x = 0 }) => [{ x, y: 40 * x - x * x, eje: 'x', mover: (px) => ({ x: px }) }],
  lectura: ({ x = 0 }) =>
    `Con ${x} asistentes gana $40\\cdot${x}-${x}^{2}=${num(40 * x - x * x)}$ soles.${x > 20 ? ' No caben en la sala.' : ''}`,
};
