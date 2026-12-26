import { conSigno } from '../formato.ts';
import type { Laboratorio } from '../tipos.ts';

export const forma: Laboratorio = {
  titulo: 'mueve el vértice',
  predicciones: [
    { valores: { a: -1 }, x: [-2, 1, 4] },
    { valores: { h: -3, k: -3 }, x: [-6, -3, 0] },
  ],
  parametros: [
    { clave: 'a', nombre: 'Abertura', simbolo: 'a', minimo: -3, maximo: 3, paso: 1, inicial: 1 },
    { clave: 'h', nombre: 'Izquierda o derecha', simbolo: 'h', minimo: -4, maximo: 4, paso: 1, inicial: 1 },
    { clave: 'k', nombre: 'Arriba o abajo', simbolo: 'k', minimo: -5, maximo: 5, paso: 1, inicial: 2 },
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
  parametros: [
    { clave: 'b', nombre: 'Coeficiente de x', simbolo: 'b', minimo: 2, maximo: 10, paso: 2, inicial: 8 },
    { clave: 'x', nombre: 'Valor que pruebas', simbolo: 'x', minimo: 0, maximo: 8, paso: 1, inicial: 1 },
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
