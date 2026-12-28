import { soles } from '../formato.ts';
import type { Laboratorio } from '../tipos.ts';

const TECHO = 1000 * Math.exp(0.24);
const monto = (n: number) => 1000 * (1 + 0.08 / n) ** (3 * n);

export const techo: Laboratorio = {
  titulo: 'acércate al techo',
  contexto:
    'Dejas S/ 1 000 al 8 % anual durante 3 años. Capitalizando una vez al año terminas con S/ 1 259.71. La gráfica muestra cuánto ganas de más al hacerlo más seguido.',
  apuestas: [
    {
      situacion: 'Al pasar de 1 a 2 capitalizaciones al año ganas S/ 5.61 más.',
      pregunta: '¿Cuánto ganas de más al pasar de 12 a 24?',
      opciones: [
        { clave: 'a', texto: 'Otra vez S/ 5.61' },
        { clave: 'b', texto: 'Unos S/ 0.50' },
        { clave: 'c', texto: 'Unos S/ 11' },
      ],
      correcta: 'b',
      valores: { n: 24 },
      explicacion:
        'También duplicaste la frecuencia, pero el monto ya está cerca del techo: casi no queda espacio para subir.',
    },
    {
      situacion: 'Ahora capitaliza cada semana: 52 veces al año.',
      pregunta: '¿Dónde queda el punto?',
      opciones: [
        { clave: 'a', texto: 'Muy cerca de la línea punteada, por debajo' },
        { clave: 'b', texto: 'Por encima de la línea punteada' },
        { clave: 'c', texto: 'A la mitad de la gráfica' },
      ],
      correcta: 'a',
      valores: { n: 52 },
      explicacion: 'Llega a S/ 1 271.01 y el techo es S/ 1 271.25: faltan 24 céntimos. Se acerca, pero no lo pasa.',
    },
  ],
  caso: {
    situacion: 'Un cliente quiere saber si vale la pena exigir más capitalizaciones.',
    meta: 'halla el menor número con el que falta menos de S/ 1 para el techo.',
    cumple: ({ n = 1 }) => TECHO - monto(n) < 1 && TECHO - monto(n - 1) >= 1,
    logro: 'Con 13 al año ya falta menos de S/ 1. Capitalizar cada mes es casi tan bueno como hacerlo a cada instante.',
  },
  parametros: [
    {
      clave: 'n',
      nombre: 'Capitalizaciones por año',
      simbolo: '',
      escribir: String,
      minimo: 1,
      maximo: 52,
      paso: 1,
      inicial: 1,
    },
  ],
  dibujo: ({ n = 1 }) => ({
    trazos: [],
    guias: [{ y: TECHO - monto(1) }],
    puntos: [[n, monto(n) - monto(1)]],
    x: [-6, 54],
    y: [-1.5, 14],
    ejes: {
      x: 'capitalizaciones por año',
      y: 'soles ganados frente a capitalizar una vez al año (la línea punteada es el techo)',
    },
  }),
  tiradores: ({ n = 1 }) => [{ x: n, y: monto(n) - monto(1), eje: 'x', mover: (px) => ({ n: px }) }],
  lectura: ({ n = 1 }) =>
    `Con ${n} ${n === 1 ? 'capitalización' : 'capitalizaciones'} al año, ${soles(1000, 0)} al 8\u00a0% llegan a ${soles(monto(n))} en 3 años. Al techo le faltan ${soles(TECHO - monto(n))}.`,
};

export const anualContinuo: Laboratorio = {
  titulo: 'una vez al año contra continuo',
  contexto:
    'Dejas S/ 1 000 al 10 % anual durante 10 años. Si capitaliza una vez al año terminas con S/ 2 594; con interés continuo, con S/ 2 718.',
  apuestas: [
    {
      situacion: 'Dejas el dinero 20 años. En 10 años el continuo ganaba por S/ 125.',
      pregunta: '¿Por cuánto gana ahora?',
      opciones: [
        { clave: 'a', texto: 'También por S/ 125' },
        { clave: 'b', texto: 'Por el doble: unos S/ 250' },
        { clave: 'c', texto: 'Por más de S/ 600' },
      ],
      correcta: 'c',
      valores: { t: 20 },
      explicacion: 'La diferencia es de unos S/ 662. La ventaja también gana intereses, año tras año.',
    },
    {
      situacion: 'La tasa baja a 5 % y el plazo sigue en 10 años.',
      pregunta: '¿Qué pasa con la diferencia de S/ 125?',
      opciones: [
        { clave: 'a', texto: 'Baja mucho: a unos S/ 20' },
        { clave: 'b', texto: 'Baja a la mitad' },
        { clave: 'c', texto: 'No cambia' },
      ],
      correcta: 'a',
      valores: { r: 5 },
      explicacion:
        'Con tasas bajas y plazos cortos, continuo y anual dan casi lo mismo. Por eso las curvas se ven pegadas.',
    },
  ],
  caso: {
    situacion: 'Una reparación de S/ 1 000 no se paga y crece al 10 % continuo.',
    meta: 'mueve los años hasta que la deuda sea más del triple por primera vez.',
    mueve: ['t'],
    cumple: ({ r = 0, t = 0 }) => Math.exp((r * t) / 100) > 3 && Math.exp((r * (t - 1)) / 100) <= 3,
    logro:
      'En 11 años ya se deben más de S/ 3 000. En los próximos temas sabrás hallar ese tiempo sin probar uno por uno.',
  },
  parametros: [
    {
      clave: 'r',
      nombre: 'Tasa anual en %',
      simbolo: '',
      escribir: String,
      minimo: 1,
      maximo: 20,
      paso: 1,
      inicial: 10,
    },
    { clave: 't', nombre: 'Años', simbolo: '', escribir: String, minimo: 1, maximo: 20, paso: 1, inicial: 10 },
  ],
  dibujo: ({ r = 10, t = 10 }) => ({
    trazos: [
      { nombre: 'Continuo', funcion: { tipo: 'exponencial', c: 1000, b: Math.E, r: r / 100, k: 0 } },
      { nombre: 'Una vez al año', funcion: { tipo: 'exponencial', c: 1000, b: 1 + r / 100, k: 0 } },
    ],
    guias: [{ x: t }],
    x: [-1.5, 21],
    y: [-800, 10000],
    ejes: { x: 'años', y: 'monto en soles' },
  }),
  tiradores: ({ t = 10 }) => [{ x: t, y: 6000, eje: 'x', guia: true, mover: (px) => ({ t: px }) }],
  lectura: ({ r = 10, t = 10 }) => {
    const continuo = 1000 * Math.exp((r / 100) * t);
    const anual = 1000 * (1 + r / 100) ** t;
    return `${soles(1000, 0)} a ${t} ${t === 1 ? 'año' : 'años'}: continuo ${soles(continuo)}, una vez al año ${soles(anual)}. Diferencia: ${soles(continuo - anual)}.`;
  },
};

const CONTINUO = 20000 * Math.exp(0.4);
const anual = (r: number) => 20000 * (1 + r / 100) ** 5;

export const compite: Laboratorio = {
  titulo: 'compite con el continuo',
  contexto:
    'Vas a invertir S/ 20 000 durante 5 años. El Banco Continuo paga 8 % y terminas con S/ 29 836.49. El Banco Anual capitaliza una sola vez al año.',
  apuestas: [
    {
      situacion: 'El Banco Anual también ofrece 8 %.',
      pregunta: '¿Quién gana?',
      opciones: [
        { clave: 'a', texto: 'El Continuo, por unos S/ 450' },
        { clave: 'b', texto: 'El Continuo, por más de S/ 10 000' },
        { clave: 'c', texto: 'Empatan' },
      ],
      correcta: 'a',
      valores: { r: 8 },
      explicacion: 'Con la misma tasa gana el continuo, pero la ventaja es pequeña frente a lo invertido.',
    },
    {
      situacion: 'El Banco Anual sube a 9 %.',
      pregunta: '¿Y ahora?',
      opciones: [
        { clave: 'a', texto: 'Sigue ganando el Continuo' },
        { clave: 'b', texto: 'Gana el Anual' },
        { clave: 'c', texto: 'Empatan' },
      ],
      correcta: 'b',
      valores: { r: 9 },
      explicacion: 'Un punto más de tasa le da más de S/ 900 de ventaja. El continuo no gana siempre.',
    },
  ],
  caso: {
    situacion: 'El Banco Anual quiere ganarle al Continuo pagando lo menos posible.',
    meta: 'halla la tasa más baja con la que gana.',
    cumple: ({ r = 0 }) => anual(r) > CONTINUO && anual(r - 0.1) <= CONTINUO,
    logro: 'Con $8.4$ % ya gana. La tasa efectiva del Continuo es $e^{0.08}-1\\approx8.33$ %.',
  },
  parametros: [
    {
      clave: 'r',
      nombre: 'Tasa del Banco Anual',
      simbolo: '',
      escribir: (x) => `${x.toFixed(1)}\u00a0%`,
      minimo: 7,
      maximo: 10,
      paso: 0.1,
      inicial: 7.5,
      decimales: 1,
    },
  ],
  barras: ({ r = 7.5 }) => [
    {
      nombre: 'Banco Continuo, 8 %',
      partes: [
        { nombre: 'Capital', valor: 20000, tono: 'base' },
        { nombre: 'Intereses', valor: CONTINUO - 20000, tono: 'extra' },
      ],
    },
    {
      nombre: `Banco Anual, ${r.toFixed(1)}\u00a0%`,
      partes: [
        { nombre: 'Capital', valor: 20000, tono: 'base' },
        { nombre: 'Intereses', valor: anual(r) - 20000, tono: 'extra' },
      ],
    },
  ],
  lectura: ({ r = 7.5 }) => {
    const d = anual(r) - CONTINUO;
    return `Con ${r.toFixed(1)}\u00a0%, el Banco Anual termina con ${soles(Math.abs(d))} ${d > 0 ? 'más' : 'menos'} que el Continuo.`;
  },
};
