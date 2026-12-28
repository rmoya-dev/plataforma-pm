import { num } from '../formato.ts';
import type { Laboratorio } from '../tipos.ts';

export const llegada: Laboratorio = {
  titulo: 'busca cuándo llega a la cantidad',
  contexto:
    'Un rumor sobre un juicio lo saben 20 personas y se duplica cada día. A 600 personas llega en unos $4.91$ días.',
  apuestas: [
    {
      situacion: 'Ahora te preguntan cuándo llega a 1 200 personas: el doble.',
      pregunta: '¿En cuántos días?',
      opciones: [
        { clave: 'a', texto: 'En unos $9.8$: el doble de tiempo' },
        { clave: 'b', texto: 'En unos $5.9$: un día más' },
        { clave: 'c', texto: 'En los mismos $4.91$' },
      ],
      correcta: 'b',
      valores: { n: 1200 },
      explicacion: 'Si se duplica cada día, para tener el doble basta un día más. No hacía falta calcular.',
    },
    {
      situacion: 'La cantidad vuelve a 600, pero el rumor se triplica cada día.',
      pregunta: '¿En cuántos días llega?',
      opciones: [
        { clave: 'a', texto: 'En unos 3 días' },
        { clave: 'b', texto: 'En unos 4 días y medio' },
        { clave: 'c', texto: 'En 1 día' },
      ],
      correcta: 'a',
      valores: { b: 3 },
      explicacion: '$\\dfrac{\\ln(30)}{\\ln(3)}\\approx3.10$ días. El factor cambia mucho el tiempo.',
    },
  ],
  caso: {
    situacion:
      'Un equipo de prensa necesita saber qué tan rápido debe crecer un aviso para llegar a 2 000 personas en 10 días.',
    meta: 'pon la cantidad en 2 000 y halla el factor más bajo que lo logra.',
    cumple: ({ b = 1, n }) => n === 2000 && 20 * b ** 10 >= 2000 && 20 * (b - 0.1) ** 10 < 2000,
    logro: 'Con un factor de $1.6$ llega en $9.80$ días. No necesita duplicarse: basta crecer 60 % cada día.',
  },
  parametros: [
    {
      clave: 'b',
      nombre: 'Factor por periodo',
      simbolo: '',
      escribir: String,
      minimo: 1.2,
      maximo: 3,
      paso: 0.1,
      inicial: 2,
      decimales: 1,
    },
    {
      clave: 'n',
      nombre: 'Cantidad buscada',
      simbolo: '',
      escribir: String,
      minimo: 100,
      maximo: 2000,
      paso: 100,
      inicial: 600,
    },
  ],
  dibujo: ({ b = 2, n = 600 }) => ({
    trazos: [{ funcion: { tipo: 'exponencial', c: 20, b, k: 0 } }],
    guias: [{ y: n }],
    puntos: [[Math.log(n / 20) / Math.log(b), n]],
    x: [-2, 30],
    y: [-200, 2300],
    ejes: { x: 'periodos', y: 'población (la línea punteada es la cantidad buscada)' },
  }),
  tiradores: ({ n = 600 }) => [{ x: 27, y: n, eje: 'y', guia: true, mover: (_, py) => ({ n: py }) }],
  lectura: ({ b = 2, n = 600 }) =>
    `$20\\cdot${b.toFixed(1)}^{x}=${num(n)}$ se cumple en $x\\approx${(Math.log(n / 20) / Math.log(b)).toFixed(2)}$ periodos.`,
};

export const declive: Laboratorio = {
  titulo: 'una población que baja',
  contexto: 'Una lengua originaria tiene 5 000 hablantes y pierde 4 % cada año. Bajará a 4 000 en unos $5.47$ años.',
  apuestas: [
    {
      situacion: 'En $5.47$ años pierde los primeros 1 000 hablantes.',
      pregunta: '¿Cuándo quedará la mitad, 2 500?',
      opciones: [
        { clave: 'a', texto: 'En unos $13.7$ años: $2.5$ veces ese tiempo' },
        { clave: 'b', texto: 'En unos 17 años' },
        { clave: 'c', texto: 'En unos 50 años' },
      ],
      correcta: 'b',
      valores: { n: 2500 },
      explicacion: 'Cada año se pierden menos personas, porque quedan menos. Por eso tarda más que en línea recta.',
    },
    {
      situacion: 'La pérdida sube de 4 % a 8 % al año.',
      pregunta: '¿Cuándo bajará a 4 000?',
      opciones: [
        { clave: 'a', texto: 'En unos $2.7$ años: casi la mitad' },
        { clave: 'b', texto: 'En unos $5.5$ años: igual' },
        { clave: 'c', texto: 'En menos de 1 año' },
      ],
      correcta: 'a',
      valores: { r: 8 },
      explicacion: 'Con el doble de pérdida, el tiempo baja casi a la mitad.',
    },
  ],
  caso: {
    situacion: 'Un programa de protección quiere que la lengua tarde al menos 20 años en llegar a 2 500 hablantes.',
    meta: 'pon la cantidad en 2 500 y halla la mayor pérdida anual que lo permite.',
    cumple: ({ r = 0, n }) => n === 2500 && (1 - r / 100) ** 20 >= 0.5 && (1 - (r + 1) / 100) ** 20 < 0.5,
    logro: 'Con 3 % tarda $22.76$ años; con 4 %, solo $16.98$. Bajar un punto da casi 6 años más.',
  },
  parametros: [
    {
      clave: 'r',
      nombre: 'Pérdida anual en %',
      simbolo: '',
      escribir: String,
      minimo: 1,
      maximo: 15,
      paso: 1,
      inicial: 4,
    },
    {
      clave: 'n',
      nombre: 'Cantidad buscada',
      simbolo: '',
      escribir: String,
      minimo: 500,
      maximo: 4900,
      paso: 100,
      inicial: 4000,
    },
  ],
  dibujo: ({ r = 4, n = 4000 }) => ({
    trazos: [{ funcion: { tipo: 'exponencial', c: 5000, b: 1 - r / 100, k: 0 } }],
    guias: [{ y: n }],
    puntos: [[Math.log(n / 5000) / Math.log(1 - r / 100), n]],
    x: [-5, 80],
    y: [-500, 5500],
    ejes: { x: 'años', y: 'hablantes (la línea punteada es la cantidad buscada)' },
  }),
  tiradores: ({ n = 4000 }) => [{ x: 73, y: n, eje: 'y', guia: true, mover: (_, py) => ({ n: py }) }],
  lectura: ({ r = 4, n = 4000 }) =>
    `De $5\\,000$ a $${num(n)}$ hablantes: $x=\\dfrac{\\ln(${num(n)}/5\\,000)}{\\ln(${(1 - r / 100).toFixed(2)})}\\approx${(Math.log(n / 5000) / Math.log(1 - r / 100)).toFixed(2)}$ años.`,
};

/** Años en llegar a `n` con el modelo $1000/(1+9e^{-0.5x})$. */
const tarda = (n: number) => Math.log(9 / (1000 / n - 1)) / 0.5;

export const alcanza: Laboratorio = {
  titulo: '¿se alcanza la meta?',
  contexto:
    'Un centro de salud mental empieza con 100 pacientes y sigue $P(x)=\\dfrac{1\\,000}{1+9e^{-0.5x}}$. A 500 pacientes llega en unos $4.39$ años.',
  apuestas: [
    {
      situacion: 'Pasar de 100 a 500 tomó $4.39$ años. Ahora la meta es 900: otros 400.',
      pregunta: '¿Cuándo llega a 900?',
      opciones: [
        { clave: 'a', texto: 'Unos 6 años: cada vez crece más rápido' },
        { clave: 'b', texto: 'Unos $8.8$ años' },
        { clave: 'c', texto: 'Nunca' },
      ],
      correcta: 'b',
      valores: { n: 900 },
      explicacion:
        'Tarda otros $4.39$ años. Desde la mitad del tope la curva se frena, y lo hace al mismo ritmo con que aceleró.',
    },
    {
      situacion: 'La directora promete 1 100 pacientes.',
      pregunta: '¿Qué dice el modelo?',
      opciones: [
        { clave: 'a', texto: 'Llegará en unos 12 años' },
        { clave: 'b', texto: 'Llegará, pero después de 50 años' },
        { clave: 'c', texto: 'No llegará nunca' },
      ],
      correcta: 'c',
      valores: { n: 1100 },
      explicacion: 'El número de arriba, 1 000, es el tope. La línea de la meta queda por encima de toda la curva.',
    },
  ],
  caso: {
    situacion: 'La directora corrige su promesa: quiere una meta que se cumpla en 10 años o menos.',
    meta: 'halla la meta más alta que se cumple en ese plazo.',
    cumple: ({ n = 0 }) => n < 1000 && tarda(n) <= 10 && (n + 50 >= 1000 || tarda(n + 50) > 10),
    logro: 'Con 900 cumple en $8.79$ años. Con 950 ya tardaría $10.28$.',
  },
  parametros: [
    {
      clave: 'n',
      nombre: 'Meta de pacientes',
      simbolo: '',
      escribir: String,
      minimo: 200,
      maximo: 1200,
      paso: 50,
      inicial: 500,
    },
  ],
  dibujo: ({ n = 500 }) => ({
    trazos: [{ funcion: { tipo: 'logistica', tope: 1000, a: 9, k: 0.5 } }],
    guias: [{ y: n }],
    nombreGuia: 'Meta',
    // Si no se alcanza, el punto queda fuera de la vista: la gráfica no cambia de cantidad de elementos.
    puntos: [n < 1000 ? [tarda(n), n] : [99, n]],
    x: [-1.5, 17],
    y: [-130, 1300],
    ejes: { x: 'años', y: 'pacientes' },
  }),
  tiradores: ({ n = 500 }) => [{ x: 15, y: n, eje: 'y', guia: true, mover: (_, py) => ({ n: py }) }],
  lectura: ({ n = 500 }) =>
    n < 1000
      ? `A $${num(n)}$ pacientes llega en unos ${tarda(n).toFixed(2)} años.`
      : `El modelo no llega nunca a $${num(n)}$: su tope es $1\\,000$.`,
};
