import { soles } from '../formato.ts';
import type { Laboratorio } from '../tipos.ts';

export const meta: Laboratorio = {
  titulo: 'busca cuándo llega a la meta',
  contexto: 'Dejas S/ 10 000 al 5 % anual. Para llegar a S/ 15 000 necesitas unos $8.31$ años.',
  apuestas: [
    {
      situacion: 'La meta sube de S/ 15 000 a S/ 20 000: son otros 5 000.',
      pregunta: '¿Cuánto tardas en total?',
      opciones: [
        { clave: 'a', texto: 'Unos 16.6 años: el doble' },
        { clave: 'b', texto: 'Unos 14.2 años' },
        { clave: 'c', texto: 'Unos 11 años' },
      ],
      correcta: 'b',
      valores: { m: 20 },
      explicacion:
        'Los segundos 5 000 llegan más rápido que los primeros: en 5.9 años en vez de 8.31. Ya hay más dinero trabajando.',
    },
    {
      situacion: 'La meta vuelve a S/ 15 000, pero la tasa sube de 5 % a 10 %.',
      pregunta: '¿Cuánto tardas?',
      opciones: [
        { clave: 'a', texto: 'Un poco más de la mitad: 4.25 años' },
        { clave: 'b', texto: 'La cuarta parte: 2 años' },
        { clave: 'c', texto: 'Casi lo mismo: 8 años' },
      ],
      correcta: 'a',
      valores: { r: 10 },
      explicacion: 'Con el doble de tasa el tiempo baja casi a la mitad, no exactamente. Por eso se calcula.',
    },
  ],
  caso: {
    situacion: 'Una familia tiene S/ 10 000 y necesita S/ 18 000 en 10 años o menos.',
    meta: 'pon la meta en 18 y halla la tasa más baja que lo logra.',
    cumple: ({ r = 0, m }) => m === 18 && (1 + r / 100) ** 10 >= 1.8 && (1 + (r - 1) / 100) ** 10 < 1.8,
    logro: 'Con 7 % lo logra en 8.69 años. Con 6 % tardaría 10.09: se pasa por un mes.',
  },
  parametros: [
    {
      clave: 'r',
      nombre: 'Tasa anual en %',
      simbolo: '',
      escribir: String,
      minimo: 2,
      maximo: 12,
      paso: 1,
      inicial: 5,
    },
    {
      clave: 'm',
      nombre: 'Meta en miles de soles',
      simbolo: '',
      escribir: String,
      minimo: 11,
      maximo: 30,
      paso: 1,
      inicial: 15,
    },
  ],
  dibujo: ({ r = 5, m = 15 }) => ({
    trazos: [{ funcion: { tipo: 'exponencial', c: 10, b: 1 + r / 100, k: 0 } }],
    guias: [{ y: m }],
    puntos: [[Math.log(m / 10) / Math.log(1 + r / 100), m]],
    x: [-4, 60],
    y: [-3, 35],
    ejes: { x: 'años', y: 'miles de soles (la línea punteada es la meta)' },
  }),
  tiradores: ({ m = 15 }) => [{ x: 55, y: m, eje: 'y', guia: true, mover: (_, py) => ({ m: py }) }],
  lectura: ({ r = 5, m = 15 }) =>
    `${soles(10000, 0)} llegan a ${soles(m * 1000, 0)} en $t=\\dfrac{\\ln(${(m / 10).toFixed(1)})}{\\ln(${(1 + r / 100).toFixed(2)})}\\approx${(Math.log(m / 10) / Math.log(1 + r / 100)).toFixed(2)}$ años.`,
};

export const duplicar: Laboratorio = {
  titulo: '¿el capital cambia el tiempo?',
  contexto: 'Dejas S/ 2 000 al 6 % anual. Se duplican en unos 11.90 años.',
  apuestas: [
    {
      situacion: 'En vez de S/ 2 000 dejas S/ 5 000, a la misma tasa.',
      pregunta: '¿Cuándo se duplican?',
      opciones: [
        { clave: 'a', texto: 'Antes' },
        { clave: 'b', texto: 'Después' },
        { clave: 'c', texto: 'En el mismo tiempo' },
      ],
      correcta: 'c',
      valores: { c: 5 },
      explicacion: 'También en 11.90 años. La meta pasó a S/ 10 000: creció igual que el capital.',
    },
    {
      situacion: 'Dejas S/ 2 000, pero la tasa pasa de 6 % a 12 %.',
      pregunta: '¿Cuándo se duplican?',
      opciones: [
        { clave: 'a', texto: 'En unos 6.1 años' },
        { clave: 'b', texto: 'En unos 9 años' },
        { clave: 'c', texto: 'También en 11.90 años' },
      ],
      correcta: 'a',
      valores: { r: 12 },
      explicacion: 'La tasa sí cambia el tiempo. La regla del 70 lo anticipa: $70\\div12\\approx5.8$.',
    },
  ],
  caso: {
    situacion: 'Un estudio jurídico quiere duplicar su fondo de reserva en 8 años o menos.',
    meta: 'halla la tasa más baja que lo permite.',
    cumple: ({ r = 0 }) => (1 + r / 100) ** 8 >= 2 && (1 + (r - 1) / 100) ** 8 < 2,
    logro: 'Con 10 % se duplica en $7.27$ años, tenga el estudio poco o mucho dinero.',
  },
  parametros: [
    {
      clave: 'c',
      nombre: 'Capital en miles de soles',
      simbolo: '',
      escribir: String,
      minimo: 1,
      maximo: 10,
      paso: 1,
      inicial: 2,
    },
    {
      clave: 'r',
      nombre: 'Tasa anual en %',
      simbolo: '',
      escribir: String,
      minimo: 2,
      maximo: 12,
      paso: 1,
      inicial: 6,
    },
  ],
  dibujo: ({ c = 2, r = 6 }) => ({
    trazos: [{ funcion: { tipo: 'exponencial', c, b: 1 + r / 100, k: 0 } }],
    guias: [{ y: 2 * c }],
    puntos: [[Math.log(2) / Math.log(1 + r / 100), 2 * c]],
    x: [-3, 40],
    y: [-2, 22],
    ejes: { x: 'años', y: 'miles de soles (la línea punteada es el doble)' },
  }),
  tiradores: ({ c = 2 }) => [{ x: 0, y: c, eje: 'y', mover: (_, py) => ({ c: py }) }],
  lectura: ({ c = 2, r = 6 }) => {
    const b = Math.log(1 + r / 100);
    return `Con ${soles(c * 1000, 0)} al ${r}\u00a0%: se duplica en ${(Math.log(2) / b).toFixed(2)} años y se triplica en ${(Math.log(3) / b).toFixed(2)}. Cambia el capital: el tiempo no se mueve.`;
  },
};

const MENSUAL = (1 + 0.09 / 12) ** 12;
const doble = (base: number) => Math.log(2) / Math.log(base);

export const carrera: Laboratorio = {
  titulo: 'carrera hacia el doble',
  contexto:
    'Tienes S/ 10 000 y quieres llegar a S/ 20 000. La Caja Mensual paga 9 % y capitaliza cada mes: tarda unos $7.73$ años. La Caja Anual capitaliza una vez al año.',
  apuestas: [
    {
      situacion: 'La Caja Anual también ofrece 9 %.',
      pregunta: '¿Cuál llega antes al doble?',
      opciones: [
        { clave: 'a', texto: 'La Mensual, por unos 4 meses' },
        { clave: 'b', texto: 'La Mensual, por varios años' },
        { clave: 'c', texto: 'Llegan juntas' },
      ],
      correcta: 'a',
      valores: { r: 9 },
      explicacion: 'La Anual tarda $8.04$ años. Con la misma tasa, capitalizar más seguido acorta un poco el tiempo.',
    },
    {
      situacion: 'La Caja Anual sube a 10 %.',
      pregunta: '¿Y ahora?',
      opciones: [
        { clave: 'a', texto: 'Sigue llegando antes la Mensual' },
        { clave: 'b', texto: 'Llega antes la Anual' },
        { clave: 'c', texto: 'Llegan juntas' },
      ],
      correcta: 'b',
      valores: { r: 10 },
      explicacion: 'Tarda $7.27$ años. Un punto más de tasa vale más que capitalizar cada mes.',
    },
  ],
  caso: {
    situacion: 'La Caja Anual quiere llegar antes que la Mensual pagando lo menos posible.',
    meta: 'halla la tasa más baja con la que gana la carrera.',
    cumple: ({ r = 0 }) => 1 + r / 100 > MENSUAL && 1 + (r - 0.1) / 100 <= MENSUAL,
    logro: 'Con $9.4$ % llega antes, por muy poco. Por eso no basta mirar cuál tasa es más alta.',
  },
  parametros: [
    {
      clave: 'r',
      nombre: 'Tasa de la Caja Anual',
      simbolo: '',
      escribir: (x) => `${x.toFixed(1)}\u00a0%`,
      minimo: 6,
      maximo: 12,
      paso: 0.1,
      inicial: 8,
      decimales: 1,
    },
  ],
  dibujo: ({ r = 8 }) => ({
    trazos: [
      { nombre: 'Caja Anual', funcion: { tipo: 'exponencial', c: 10, b: 1 + r / 100, k: 0 } },
      { nombre: 'Caja Mensual', funcion: { tipo: 'exponencial', c: 10, b: MENSUAL, k: 0 } },
    ],
    guias: [{ y: 20 }],
    puntos: [
      [doble(1 + r / 100), 20],
      [doble(MENSUAL), 20],
    ],
    x: [-1, 14],
    y: [-3, 32],
    ejes: { x: 'años', y: 'miles de soles (la línea punteada es el doble)' },
  }),
  lectura: ({ r = 8 }) => {
    const [a, m] = [doble(1 + r / 100), doble(MENSUAL)];
    return `La Caja Anual tarda ${a.toFixed(2)} años y la Mensual, ${m.toFixed(2)}. Llega antes la ${a < m ? 'Anual' : 'Mensual'}.`;
  },
};
