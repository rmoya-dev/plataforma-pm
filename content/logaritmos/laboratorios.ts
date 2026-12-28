import type { Laboratorio } from '../tipos.ts';

export const baseLogaritmo: Laboratorio = {
  titulo: 'cambia la base y mueve la curva',
  contexto: 'La curva es $\\log_2(x)$. Vale 1 en $x=2$ y vale 3 en $x=8$, porque $2^{3}=8$.',
  apuestas: [
    {
      situacion: 'La base cambia de 2 a 10.',
      pregunta: '¿Qué pasa con la altura en $x=8$, que era 3?',
      opciones: [
        { clave: 'a', texto: 'Sube' },
        { clave: 'b', texto: 'Baja a menos de 1' },
        { clave: 'c', texto: 'No cambia' },
      ],
      correcta: 'b',
      valores: { b: 10 },
      explicacion:
        'Con base 10 hace falta un exponente menor que 1 para llegar a 8: $\\log(8)\\approx0.90$. A mayor base, menor exponente.',
    },
    {
      situacion: 'Con base 2, la función cambia a $\\log_2(x-3)$.',
      pregunta: '¿Desde dónde existe la curva?',
      opciones: [
        { clave: 'a', texto: 'Desde $-3$ hacia la derecha' },
        { clave: 'b', texto: 'Desde 0 hacia la derecha' },
        { clave: 'c', texto: 'Desde 3 hacia la derecha' },
      ],
      correcta: 'c',
      valores: { h: 3 },
      explicacion: 'Lo de dentro debe ser positivo: $x-3>0$. La línea punteada pasa a $x=3$ y la curva no la toca.',
    },
  ],
  caso: {
    situacion: 'Una función de base 5 debe existir solo para valores mayores que $-2$.',
    meta: 'mueve la base y la línea punteada hasta lograrlo.',
    cumple: ({ b, h }) => b === 5 && h === -2,
    logro: 'Es $\\log_5(x+2)$: dentro se ve $+2$, pero el borde está en $-2$.',
  },
  parametros: [
    { clave: 'b', nombre: 'Base', simbolo: '', escribir: String, minimo: 2, maximo: 10, paso: 1, inicial: 2 },
    {
      clave: 'h',
      nombre: 'Asíntota vertical',
      simbolo: '',
      escribir: String,
      minimo: -2,
      maximo: 4,
      paso: 1,
      inicial: 0,
    },
  ],
  dibujo: ({ b = 2, h = 0 }) => ({
    trazos: [{ funcion: { tipo: 'logaritmo', a: 1, base: b, h: -h, k: 0 } }],
    guias: [{ x: h }],
    nombreGuia: 'Asíntota',
    puntos: [
      [h + 1, 0],
      [h + b, 1],
    ],
    x: [-3, 15],
    y: [-4, 5],
  }),
  tiradores: ({ b = 2, h = 0 }) => [
    { x: h + b, y: 1, eje: 'x', mover: (px) => ({ b: px - h }) },
    { x: h, y: -3, eje: 'x', guia: true, mover: (px) => ({ h: px }) },
  ],
  lectura: ({ b = 2, h = 0 }) => {
    const dentro = h === 0 ? 'x' : h > 0 ? `x-${h}` : `x+${-h}`;
    return `$f(x)=\\log_{${b}}(${dentro})$ existe solo para $x>${h}$. Vale $0$ en $x=${h + 1}$ y $1$ en $x=${h + b}$.`;
  },
};

export const exponenteBuscado: Laboratorio = {
  titulo: 'busca el exponente',
  contexto:
    'Buscas el exponente de $3^{x}=8$. Es casi $1.89$: más que 1, porque $3^{1}=3$, y menos que 2, porque $3^{2}=9$.',
  apuestas: [
    {
      situacion: 'El resultado sube de 8 a 16: el doble.',
      pregunta: '¿Qué pasa con el exponente?',
      opciones: [
        { clave: 'a', texto: 'También se duplica' },
        { clave: 'b', texto: 'Sube un poco: a $2.52$' },
        { clave: 'c', texto: 'Baja' },
      ],
      correcta: 'b',
      valores: { a: 16 },
      explicacion: 'Duplicar el resultado solo suma $0.63$ al exponente. El resultado corre; el exponente camina.',
    },
    {
      situacion: 'El resultado vuelve a 8, pero la base baja de 3 a 2.',
      pregunta: '¿Cuál es ahora el exponente?',
      opciones: [
        { clave: 'a', texto: 'Menor que $1.89$' },
        { clave: 'b', texto: 'Exactamente 3' },
        { clave: 'c', texto: 'Exactamente 4' },
      ],
      correcta: 'b',
      valores: { b: 2 },
      explicacion: '$2^{3}=8$. Con una base más chica hace falta un exponente mayor.',
    },
  ],
  caso: {
    situacion: 'Un rumor se multiplica por 4 cada día.',
    meta: 'pon la base en 4 y halla el resultado que se logra justo en 2 días.',
    cumple: ({ b, a }) => b === 4 && a === 16,
    logro: '$4^{2}=16$, así que $\\log_4(16)=2$.',
  },
  parametros: [
    {
      clave: 'b',
      nombre: 'Base',
      simbolo: '',
      escribir: String,
      minimo: 1.5,
      maximo: 4,
      paso: 0.5,
      inicial: 3,
      decimales: 1,
    },
    { clave: 'a', nombre: 'Resultado', simbolo: '', escribir: String, minimo: 1, maximo: 20, paso: 1, inicial: 8 },
  ],
  dibujo: ({ b = 3, a = 8 }) => ({
    trazos: [{ funcion: { tipo: 'exponencial', c: 1, b, k: 0 } }],
    guias: [{ y: a }],
    puntos: [[Math.log(a) / Math.log(b), a]],
    x: [-1, 8],
    y: [-2, 22],
    ejes: { x: 'exponente', y: 'resultado de la potencia' },
  }),
  tiradores: ({ a = 8 }) => [{ x: 7, y: a, eje: 'y', guia: true, mover: (_, py) => ({ a: py }) }],
  lectura: ({ b = 3, a = 8 }) =>
    `Para que $${b}^{x}=${a}$, el exponente es $x=\\dfrac{\\ln(${a})}{\\ln(${b})}\\approx${(Math.log(a) / Math.log(b)).toFixed(2)}$.`,
};

const puntaje = (t: number) => 90 - 20 * Math.log10(t + 1);

export const recuerdo: Laboratorio = {
  titulo: 'sigue el recuerdo mes a mes',
  contexto:
    'Un grupo estudia un caso y rinde el mismo examen cada mes. Su puntaje sigue $f(t)=90-20\\log(t+1)$. Empieza en 90 y al primer mes baja a 84.',
  apuestas: [
    {
      situacion: 'En el primer mes bajó 6 puntos.',
      pregunta: '¿Qué puntaje tiene a los 9 meses?',
      opciones: [
        { clave: 'a', texto: '36: baja 6 cada mes' },
        { clave: 'b', texto: '70' },
        { clave: 'c', texto: '0: ya lo olvidó todo' },
      ],
      correcta: 'b',
      valores: { t: 9 },
      explicacion: '$90-20\\log(10)=90-20=70$. Se olvida mucho al inicio y después cada vez menos.',
    },
    {
      situacion: 'A los 9 meses el puntaje es 70.',
      pregunta: '¿Cuánto baja entre el mes 11 y el mes 12?',
      opciones: [
        { clave: 'a', texto: 'Menos de 1 punto' },
        { clave: 'b', texto: 'Unos 6 puntos' },
        { clave: 'c', texto: 'Unos 20 puntos' },
      ],
      correcta: 'a',
      valores: { t: 12 },
      explicacion: 'Baja unos $0.7$ puntos. La mayor pérdida ya pasó: el primer mes es el más importante.',
    },
  ],
  caso: {
    situacion: 'El equipo quiere repasar el caso antes de que el promedio baje de 75.',
    meta: 'halla el primer mes en que ya está por debajo de 75.',
    cumple: ({ t = 0 }) => puntaje(t) < 75 && puntaje(t - 1) >= 75,
    logro: 'En el mes 5 ya es $74.4$: hay que repasar a más tardar en el mes 4.',
  },
  parametros: [
    { clave: 't', nombre: 'Meses', simbolo: '', escribir: String, minimo: 0, maximo: 12, paso: 1, inicial: 1 },
  ],
  dibujo: ({ t = 1 }) => ({
    trazos: [{ funcion: { tipo: 'logaritmo', a: -20, base: 10, h: 1, k: 90 } }],
    puntos: [[t, puntaje(t)]],
    x: [-1.5, 13],
    y: [-10, 105],
    ejes: { x: 'meses', y: 'puntaje promedio' },
  }),
  tiradores: ({ t = 1 }) => [{ x: t, y: puntaje(t), eje: 'x', mover: (px) => ({ t: px }) }],
  lectura: ({ t = 1 }) =>
    `$f(${t})=90-20\\log(${t + 1})\\approx${puntaje(t).toFixed(1)}$ puntos.${t > 0 ? ` En el último mes bajó ${(puntaje(t - 1) - puntaje(t)).toFixed(1)}.` : ''}`,
};
