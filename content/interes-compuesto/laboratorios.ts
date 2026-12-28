import { num, soles } from '../formato.ts';
import type { Laboratorio } from '../tipos.ts';

export const simpleCompuesto: Laboratorio = {
  titulo: 'simple contra compuesto',
  contexto:
    'Dejas S/ 1 000 al 8 % anual. En 10 años, con interés simple tendrías S/ 1 800; con compuesto, unos S/ 2 159.',
  apuestas: [
    {
      situacion: 'Dejas el dinero 20 años en vez de 10. En 10 años, el compuesto ganaba por S/ 359.',
      pregunta: '¿Por cuánto gana en 20 años?',
      opciones: [
        { clave: 'a', texto: 'También por S/ 359' },
        { clave: 'b', texto: 'Por el doble: unos S/ 720' },
        { clave: 'c', texto: 'Por mucho más: unos S/ 2 060' },
      ],
      correcta: 'c',
      valores: { t: 20 },
      explicacion:
        'La recta sigue igual y la curva se eleva cada vez más. El tiempo pesa mucho en el interés compuesto.',
    },
    {
      situacion: 'Ahora es un solo año.',
      pregunta: '¿Cuál da más?',
      opciones: [
        { clave: 'a', texto: 'El compuesto' },
        { clave: 'b', texto: 'El simple' },
        { clave: 'c', texto: 'Los dos dan lo mismo' },
      ],
      correcta: 'c',
      valores: { t: 1 },
      explicacion: 'Los dos dan S/ 1 080. Todavía no hay intereses anteriores que ganen interés.',
    },
  ],
  caso: {
    situacion: 'Una persona debe S/ 1 000 al 8 % anual compuesto y no paga nada.',
    meta: 'mueve los años hasta que la deuda sea más del triple por primera vez.',
    mueve: ['t'],
    cumple: ({ r = 0, t = 0 }) => (1 + r / 100) ** t > 3 && (1 + r / 100) ** (t - 1) <= 3,
    logro: 'En 15 años ya debe más de S/ 3 000. Con interés simple habría tardado 25.',
  },
  parametros: [
    {
      clave: 'r',
      nombre: 'Tasa anual en %',
      simbolo: '',
      escribir: String,
      minimo: 1,
      maximo: 12,
      paso: 1,
      inicial: 8,
    },
    { clave: 't', nombre: 'Años', simbolo: '', escribir: String, minimo: 1, maximo: 30, paso: 1, inicial: 10 },
  ],
  dibujo: ({ r = 8, t = 10 }) => ({
    trazos: [
      { nombre: 'Compuesto', funcion: { tipo: 'exponencial', c: 1000, b: 1 + r / 100, k: 0 } },
      { nombre: 'Simple', funcion: { tipo: 'recta', m: 10 * r, b: 1000 } },
    ],
    guias: [{ x: t }],
    x: [-2, 31],
    y: [-800, 10000],
    ejes: { x: 'años', y: 'monto en soles' },
  }),
  tiradores: ({ t = 10 }) => [{ x: t, y: 5000, eje: 'x', guia: true, mover: (px) => ({ t: px }) }],
  lectura: ({ r = 8, t = 10 }) => {
    const simple = 1000 * (1 + (r / 100) * t);
    const compuesto = 1000 * (1 + r / 100) ** t;
    return `Con ${soles(1000, 0)} a ${t} ${t === 1 ? 'año' : 'años'}: simple ${soles(simple)}, compuesto ${soles(compuesto)}. Diferencia: ${soles(compuesto - simple)}.`;
  },
};

const enDiez = (n: number, r: number) => 10000 * (1 + r / 100 / n) ** (n * 10);

export const capitalizaciones: Laboratorio = {
  titulo: 'capitaliza más seguido',
  contexto: 'Dejas S/ 10 000 al 6 % anual durante 10 años. Si capitaliza una vez al año, terminas con unos S/ 17 908.',
  apuestas: [
    {
      situacion: 'Otro banco paga la misma tasa, pero capitaliza cada semestre: 2 veces al año.',
      pregunta: '¿Cuánto cambia el resultado?',
      opciones: [
        { clave: 'a', texto: 'Se duplica el interés' },
        { clave: 'b', texto: 'Aumenta un poco: unos S/ 153' },
        { clave: 'c', texto: 'No cambia, porque la tasa es la misma' },
      ],
      correcta: 'b',
      valores: { n: 2 },
      explicacion:
        'Cada semestre paga 3 %, no 6 %. Lo que se gana de más es el interés sobre el interés del primer semestre.',
    },
    {
      situacion: 'Ahora capitaliza cada mes: 12 veces al año.',
      pregunta: 'Al pasar de 1 a 2 veces ganaste S/ 153 más. ¿Y al pasar de 2 a 12?',
      opciones: [
        { clave: 'a', texto: 'Unos S/ 133 más' },
        { clave: 'b', texto: 'Unos S/ 1 530 más' },
        { clave: 'c', texto: 'Unos S/ 918 más' },
      ],
      correcta: 'a',
      valores: { n: 12 },
      explicacion: 'Terminas con unos S/ 18 194. Capitalizar más seguido ayuda, pero cada vez menos.',
    },
  ],
  caso: {
    situacion: 'Un fondo de becas invierte S/ 10 000 a 10 años y capitaliza cada mes.',
    meta: 'pon 12 capitalizaciones y halla la tasa más baja que duplica el fondo.',
    cumple: ({ n, r = 0 }) => n === 12 && enDiez(12, r) >= 20000 && enDiez(12, r - 1) < 20000,
    logro: 'Con 7 % llega a S/ 20 097. Un punto más de tasa pesa mucho más que capitalizar más veces.',
  },
  parametros: [
    {
      clave: 'n',
      nombre: 'Capitalizaciones por año',
      simbolo: '',
      escribir: String,
      minimo: 1,
      maximo: 12,
      paso: 1,
      inicial: 1,
    },
    {
      clave: 'r',
      nombre: 'Tasa anual',
      simbolo: '',
      escribir: (x) => `${x}\u00a0%`,
      minimo: 1,
      maximo: 12,
      paso: 1,
      inicial: 6,
    },
  ],
  barras: ({ n = 1, r = 6 }) =>
    [1, n].map((v, i) => ({
      nombre:
        i === 0
          ? 'Capitalizando una vez al año'
          : `Capitalizando ${v === 1 ? 'una vez' : `${v} veces`} al año (tu elección)`,
      partes: [
        { nombre: 'Capital', valor: 10000, tono: 'base' as const },
        { nombre: 'Intereses', valor: enDiez(v, r) - 10000, tono: 'extra' as const },
      ],
    })),
  lectura: ({ n = 1, r = 6 }) => {
    const extra = n === 1 ? '' : ` Son ${soles(enDiez(n, r) - enDiez(1, r))} más que capitalizando una vez al año.`;
    return `$M=10\\,000\\left(1+\\dfrac{${(r / 100).toFixed(2)}}{${n}}\\right)^{${n * 10}}\\approx${num(enDiez(n, r), 2)}$ soles.${extra}`;
  },
};

const mensual = 20000 * (1 + 0.06 / 12) ** 60;

export const ofertas: Laboratorio = {
  titulo: 'busca el empate',
  contexto:
    'Vas a invertir S/ 20 000 durante 5 años. El Banco Mensual paga 6 % y capitaliza cada mes: terminas con unos S/ 26 977. El Banco Anual capitaliza una vez al año.',
  apuestas: [
    {
      situacion: 'El Banco Anual también ofrece 6 %.',
      pregunta: '¿Con cuál terminas con más dinero?',
      opciones: [
        { clave: 'a', texto: 'Con el Banco Mensual' },
        { clave: 'b', texto: 'Con el Banco Anual' },
        { clave: 'c', texto: 'Con los dos igual' },
      ],
      correcta: 'a',
      valores: { r: 6 },
      explicacion: 'Con la misma tasa gana el que capitaliza más seguido. La diferencia es de unos S/ 212.',
    },
    {
      situacion: 'El Banco Anual sube su oferta a 7 %.',
      pregunta: '¿Y ahora?',
      opciones: [
        { clave: 'a', texto: 'Sigue ganando el Banco Mensual' },
        { clave: 'b', texto: 'Gana el Banco Anual' },
        { clave: 'c', texto: 'Quedan casi iguales' },
      ],
      correcta: 'b',
      valores: { r: 7 },
      explicacion: 'Ahora el Anual gana por más de S/ 1 000. La frecuencia ayuda, pero la tasa pesa más.',
    },
  ],
  caso: {
    situacion: 'El Banco Anual quiere superar al Mensual pagando lo menos posible.',
    meta: 'halla la tasa más baja con la que el Banco Anual gana.',
    cumple: ({ r = 0 }) => 20000 * (1 + r / 100) ** 5 > mensual && 20000 * (1 + (r - 0.1) / 100) ** 5 <= mensual,
    logro: 'Con $6.2$ % ya gana. Un 6 % cada mes equivale a casi $6.17$ % una vez al año.',
  },
  parametros: [
    {
      clave: 'r',
      nombre: 'Tasa del Banco Anual',
      simbolo: '',
      escribir: (x) => `${x.toFixed(1)}\u00a0%`,
      minimo: 5,
      maximo: 8,
      paso: 0.1,
      inicial: 5.5,
      decimales: 1,
    },
  ],
  barras: ({ r = 5.5 }) => [
    {
      nombre: 'Banco Mensual, 6 %',
      partes: [
        { nombre: 'Capital', valor: 20000, tono: 'base' },
        { nombre: 'Intereses', valor: mensual - 20000, tono: 'extra' },
      ],
    },
    {
      nombre: `Banco Anual, ${r.toFixed(1)}\u00a0%`,
      partes: [
        { nombre: 'Capital', valor: 20000, tono: 'base' },
        { nombre: 'Intereses', valor: 20000 * (1 + r / 100) ** 5 - 20000, tono: 'extra' },
      ],
    },
  ],
  lectura: ({ r = 5.5 }) => {
    const d = 20000 * (1 + r / 100) ** 5 - mensual;
    return `Con ${r.toFixed(1)}\u00a0%, el Banco Anual termina con ${soles(Math.abs(d))} ${d > 0 ? 'más' : 'menos'} que el Mensual.`;
  },
};
