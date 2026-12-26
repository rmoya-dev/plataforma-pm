import { conSigno } from '../formato.ts';
import type { Laboratorio } from '../tipos.ts';

export const discriminante: Laboratorio = {
  titulo: 'sube y baja la parábola',
  predicciones: [
    { valores: { c: 8 }, x: [-1, 2, 5] },
    { valores: { b: 0 }, x: [-3, 0, 3] },
  ],
  parametros: [
    { clave: 'b', nombre: 'Coeficiente de x', simbolo: 'b', minimo: -6, maximo: 6, paso: 1, inicial: -4 },
    { clave: 'c', nombre: 'Término independiente', simbolo: 'c', minimo: -5, maximo: 10, paso: 1, inicial: 3 },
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
  predicciones: [
    { valores: { r: -4 }, x: [-3, 0, 3] },
    { valores: { s: 1 }, x: [-3, 0, 3] },
  ],
  parametros: [
    { clave: 'r', nombre: 'Primera solución', simbolo: 'x_1', minimo: -5, maximo: 5, paso: 1, inicial: -1 },
    { clave: 's', nombre: 'Segunda solución', simbolo: 'x_2', minimo: -5, maximo: 5, paso: 1, inicial: 4 },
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
