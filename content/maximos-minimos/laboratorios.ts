import { conSigno, num } from '../formato.ts';
import type { Laboratorio } from '../tipos.ts';

export const forma: Laboratorio = {
  titulo: 'mueve el vértice',
  contexto: 'La curva es $f(x)=(x-1)^{2}+2$. Su punto más bajo está en $x=1$ y vale 2.',
  apuestas: [
    {
      situacion: 'El número que multiplica al cuadrado pasa de 1 a $-1$. Lo demás no cambia.',
      pregunta: '¿Qué pasa con el punto $(1,2)$?',
      opciones: [
        { clave: 'a', texto: 'Se mueve a $(-1,2)$' },
        { clave: 'b', texto: 'Sigue ahí, pero ahora es el más alto' },
        { clave: 'c', texto: 'Se mueve a $(1,-2)$' },
      ],
      correcta: 'b',
      valores: { a: -1 },
      explicacion: 'El signo voltea la curva, pero no mueve el vértice. Lo que era un mínimo pasa a ser un máximo.',
    },
    {
      situacion: 'Ahora la curva se escribe $f(x)=(x+3)^{2}-3$.',
      pregunta: '¿Dónde queda el vértice?',
      opciones: [
        { clave: 'a', texto: 'En $(3,-3)$' },
        { clave: 'b', texto: 'En $(-3,3)$' },
        { clave: 'c', texto: 'En $(-3,-3)$' },
      ],
      correcta: 'c',
      valores: { h: -3, k: -3 },
      explicacion: 'El cuadrado vale cero en $x=-3$ y ahí queda $-3$. Dentro del paréntesis el signo se ve al revés.',
    },
  ],
  caso: {
    situacion: 'Una curva se abre hacia arriba, con su punto más bajo en $(1,2)$.',
    meta: 'consigue una curva con un máximo de 5 en $x=-2$.',
    cumple: ({ a = 0, h, k }) => a < 0 && h === -2 && k === 5,
    logro: 'El número de $x^{2}$ es negativo y el vértice está en $(-2,5)$.',
  },
  parametros: [
    {
      clave: 'a',
      nombre: 'Número que multiplica al cuadrado',
      simbolo: '',
      escribir: String,
      minimo: -3,
      maximo: 3,
      paso: 1,
      inicial: 1,
    },
    {
      clave: 'h',
      nombre: 'Vértice: izquierda o derecha',
      simbolo: '',
      escribir: String,
      minimo: -4,
      maximo: 4,
      paso: 1,
      inicial: 1,
    },
    {
      clave: 'k',
      nombre: 'Vértice: arriba o abajo',
      simbolo: '',
      escribir: String,
      minimo: -5,
      maximo: 5,
      paso: 1,
      inicial: 2,
    },
  ],
  dibujo: ({ a = 1, h = 0, k = 0 }) => ({
    trazos: [{ funcion: { tipo: 'parabola', a, b: -2 * a * h, c: a * h * h + k } }],
    puntos: [a === 0 ? [NaN, NaN] : [h, k]],
    x: [-8, 8],
    y: [-10, 10],
  }),
  tiradores: ({ h = 0, k = 0 }) => [{ x: h, y: k, eje: 'xy', mover: (px, py) => ({ h: px, k: py }) }],
  lectura: ({ a = 1, h = 0, k = 0 }) => {
    if (a === 0) return 'Con $a=0$ ya no hay parábola: queda una recta horizontal.';
    const inicio = a === 1 ? '' : a === -1 ? '-' : String(a);
    const cuadrado = h === 0 ? 'x^{2}' : `(x${conSigno(-h)})^{2}`;
    return `$f(x)=${inicio}${cuadrado}${conSigno(k)}$ abre hacia ${a > 0 ? 'arriba' : 'abajo'}: su ${a > 0 ? 'mínimo' : 'máximo'} es $${k}$, en $x=${h}$.`;
  },
};

export const vertice: Laboratorio = {
  titulo: 'busca el máximo moviendo x',
  contexto: 'La función es $f(x)=-x^{2}+8x+2$. Con $x=1$ vale 9. La línea punteada pasa por el centro de la curva.',
  apuestas: [
    {
      situacion: 'Con $x=1$ la función vale 9.',
      pregunta: '¿En qué otro valor de $x$ vuelve a valer 9?',
      opciones: [
        { clave: 'a', texto: 'En $x=4$' },
        { clave: 'b', texto: 'En $x=7$' },
        { clave: 'c', texto: 'En $x=8$' },
      ],
      correcta: 'b',
      valores: { x: 7 },
      explicacion: 'El centro está en 4. El 1 queda 3 a la izquierda, así que el valor se repite 3 a la derecha: en 7.',
    },
    {
      situacion: 'El término $8x$ cambia a $4x$. El centro estaba en $x=4$.',
      pregunta: '¿Dónde queda ahora el centro?',
      opciones: [
        { clave: 'a', texto: 'En $x=2$' },
        { clave: 'b', texto: 'En $x=4$, no cambia' },
        { clave: 'c', texto: 'En $x=8$' },
      ],
      correcta: 'a',
      valores: { b: 4 },
      explicacion: '$h=-\\dfrac{4}{2\\cdot(-1)}=2$. Con la mitad de $b$, el centro está a la mitad de la distancia.',
    },
  ],
  caso: {
    situacion: 'La función es $f(x)=-x^{2}+8x+2$ y empiezas en $x=1$.',
    meta: 'halla el valor de $x$ que da el resultado más alto.',
    mueve: ['x'],
    cumple: ({ b = 0, x }) => x === b / 2,
    logro: 'Llegaste a la línea punteada: $h=-\\dfrac{8}{2\\cdot(-1)}=4$ y $f(4)=18$.',
  },
  parametros: [
    {
      clave: 'b',
      nombre: 'Número que acompaña a x',
      simbolo: '',
      escribir: String,
      minimo: 2,
      maximo: 10,
      paso: 2,
      inicial: 8,
    },
    {
      clave: 'x',
      nombre: 'Valor que pruebas',
      simbolo: '',
      escribir: String,
      minimo: 0,
      maximo: 8,
      paso: 1,
      inicial: 1,
    },
  ],
  dibujo: ({ b = 8, x = 0 }) => ({
    trazos: [{ funcion: { tipo: 'parabola', a: -1, b, c: 2 } }],
    guias: [{ x: b / 2 }],
    puntos: [[x, -x * x + b * x + 2]],
    x: [-1.5, 10],
    y: [-8, 30],
  }),
  tiradores: ({ b = 8, x = 0 }) => [{ x: x, y: -x * x + b * x + 2, eje: 'x', mover: (px) => ({ x: px }) }],
  lectura: ({ b = 8, x = 0 }) => {
    const valor = -x * x + b * x + 2;
    const inicio = `$f(x)=-x^{2}+${b}x+2$ vale $${valor}$ en $x=${x}$.`;
    return x === b / 2
      ? `${inicio} Es el máximo: $h=-\\dfrac{${b}}{2\\cdot(-1)}=${b / 2}$.`
      : `${inicio} El mismo valor se repite en $x=${b - x}$, al otro lado de la línea punteada.`;
  },
};

export const charla: Laboratorio = {
  titulo: 'sube el precio, baja la asistencia',
  contexto:
    'Una charla de crianza cuesta S/ 40 y asisten 100 personas: ingresan S/ 4 000. Por cada aumento de S/ 10, dejan de ir 10 personas.',
  apuestas: [
    {
      situacion: 'El centro hace 6 aumentos: el precio llega a S/ 100 y quedan 40 asistentes.',
      pregunta: '¿Qué pasa con el ingreso?',
      opciones: [
        { clave: 'a', texto: 'Es mayor que al inicio' },
        { clave: 'b', texto: 'Es igual que al inicio' },
        { clave: 'c', texto: 'Es menor que al inicio' },
      ],
      correcta: 'b',
      valores: { x: 6 },
      explicacion:
        '$100\\cdot40=4\\,000$ soles, lo mismo que $40\\cdot100$. Lo que gana en precio lo pierde en asistentes.',
    },
    {
      situacion: 'Con 0 y con 6 aumentos ingresa lo mismo: S/ 4 000.',
      pregunta: '¿Con cuántos aumentos ingresa más?',
      opciones: [
        { clave: 'a', texto: 'Con 1' },
        { clave: 'b', texto: 'Con 3' },
        { clave: 'c', texto: 'Con 5' },
      ],
      correcta: 'b',
      valores: { x: 3 },
      explicacion: 'La curva es simétrica: el máximo está en medio de 0 y 6. Ahí ingresa $70\\cdot70=4\\,900$ soles.',
    },
  ],
  caso: {
    situacion: 'El centro no puede cobrar más de S/ 60 por la charla.',
    meta: 'halla el número de aumentos que da el mayor ingreso sin pasar de ese precio.',
    cumple: ({ x }) => x === 2,
    logro: 'A S/ 60 van 80 personas e ingresan S/ 4 800. El máximo del modelo, S/ 4 900, pide un precio de S/ 70.',
  },
  parametros: [
    {
      clave: 'x',
      nombre: 'Aumentos de S/ 10',
      simbolo: '',
      escribir: String,
      minimo: 0,
      maximo: 10,
      paso: 1,
      inicial: 0,
    },
  ],
  dibujo: ({ x = 0 }) => ({
    trazos: [{ nombre: 'Ingreso', funcion: { tipo: 'parabola', a: -100, b: 600, c: 4000 } }],
    puntos: [[x, (40 + 10 * x) * (100 - 10 * x)]],
    x: [-0.8, 11],
    y: [-500, 5600],
    ejes: { x: 'aumentos', y: 'soles' },
  }),
  tiradores: ({ x = 0 }) => [{ x, y: (40 + 10 * x) * (100 - 10 * x), eje: 'x', mover: (px) => ({ x: px }) }],
  lectura: ({ x = 0 }) =>
    `Precio: S/\u00a0${40 + 10 * x}. Asistentes: ${100 - 10 * x}. Ingreso: $${40 + 10 * x}\\cdot${100 - 10 * x}=${num((40 + 10 * x) * (100 - 10 * x))}$ soles.`,
};
