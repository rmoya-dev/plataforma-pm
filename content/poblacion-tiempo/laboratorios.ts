import { num } from '../formato.ts';
import type { Laboratorio } from '../tipos.ts';

export const llegada: Laboratorio = {
  titulo: 'busca cuándo llega a la cantidad',
  parametros: [
    {
      clave: 'b',
      nombre: 'Factor por periodo',
      simbolo: 'b',
      minimo: 1.2,
      maximo: 3,
      paso: 0.1,
      inicial: 2,
      decimales: 1,
    },
    { clave: 'n', nombre: 'Cantidad buscada', simbolo: 'N', minimo: 100, maximo: 2000, paso: 100, inicial: 1200 },
  ],
  dibujo: ({ b = 2, n = 1200 }) => ({
    trazos: [{ funcion: { tipo: 'exponencial', c: 12, b, k: 0 } }],
    guias: [{ y: n }],
    puntos: [[Math.log(n / 12) / Math.log(b), n]],
    x: [-2, 30],
    y: [-200, 2300],
    ejes: { x: 'periodos', y: 'población (la línea punteada es la cantidad buscada)' },
  }),
  tiradores: ({ n = 1200 }) => [{ x: 27, y: n, eje: 'y', guia: true, mover: (_, py) => ({ n: py }) }],
  lectura: ({ b = 2, n = 1200 }) =>
    `$12\\cdot${b.toFixed(1)}^{x}=${num(n)}$ se cumple en $x\\approx${(Math.log(n / 12) / Math.log(b)).toFixed(2)}$ periodos.`,
};

export const declive: Laboratorio = {
  titulo: 'una población que baja',
  predicciones: [
    { valores: { r: 10 }, x: [0, 20, 40] },
    { valores: { r: 1 }, x: [0, 20, 40] },
  ],
  parametros: [
    { clave: 'r', nombre: 'Pérdida anual en %', simbolo: 'r', minimo: 1, maximo: 15, paso: 1, inicial: 3 },
    { clave: 'n', nombre: 'Cantidad buscada', simbolo: 'N', minimo: 500, maximo: 2700, paso: 100, inicial: 2000 },
  ],
  dibujo: ({ r = 3, n = 2000 }) => ({
    trazos: [{ funcion: { tipo: 'exponencial', c: 2800, b: 1 - r / 100, k: 0 } }],
    guias: [{ y: n }],
    puntos: [[Math.log(n / 2800) / Math.log(1 - r / 100), n]],
    x: [-5, 80],
    y: [-300, 3100],
    ejes: { x: 'años', y: 'pobladores (la línea punteada es la cantidad buscada)' },
  }),
  tiradores: ({ n = 2000 }) => [{ x: 73, y: n, eje: 'y', guia: true, mover: (_, py) => ({ n: py }) }],
  lectura: ({ r = 3, n = 2000 }) =>
    `De $2\\,800$ a $${num(n)}$ pobladores: $x=\\dfrac{\\ln(${num(n)}/2\\,800)}{\\ln(${(1 - r / 100).toFixed(2)})}\\approx${(Math.log(n / 2800) / Math.log(1 - r / 100)).toFixed(2)}$ años.`,
};
