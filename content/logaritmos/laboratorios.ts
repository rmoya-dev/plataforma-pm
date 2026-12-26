import type { Laboratorio } from '../tipos.ts';

export const baseLogaritmo: Laboratorio = {
  titulo: 'cambia la base y mueve la curva',
  predicciones: [
    { valores: { b: 10 }, x: [1, 4, 10] },
    { valores: { h: 3 }, x: [4, 7, 11] },
  ],
  parametros: [
    { clave: 'b', nombre: 'Base', simbolo: 'b', minimo: 2, maximo: 10, paso: 1, inicial: 2 },
    { clave: 'h', nombre: 'Asíntota vertical', simbolo: 'h', minimo: -2, maximo: 4, paso: 1, inicial: 0 },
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
  parametros: [
    { clave: 'b', nombre: 'Base', simbolo: 'b', minimo: 1.5, maximo: 4, paso: 0.5, inicial: 3, decimales: 1 },
    { clave: 'a', nombre: 'Resultado', simbolo: 'a', minimo: 1, maximo: 20, paso: 1, inicial: 8 },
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
