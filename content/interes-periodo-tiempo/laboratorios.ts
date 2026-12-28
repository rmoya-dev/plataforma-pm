import { soles } from '../formato.ts';
import type { Laboratorio } from '../tipos.ts';

export const meta: Laboratorio = {
  titulo: 'busca cuándo llega a la meta',
  parametros: [
    { clave: 'r', nombre: 'Tasa anual en %', simbolo: 'r', minimo: 2, maximo: 12, paso: 1, inicial: 5 },
    { clave: 'm', nombre: 'Meta en miles de soles', simbolo: 'M', minimo: 11, maximo: 30, paso: 1, inicial: 15 },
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
  predicciones: [
    { valores: { c: 5 }, x: [0, 12, 24] },
    { valores: { r: 10 }, x: [0, 12, 24] },
  ],
  parametros: [
    { clave: 'c', nombre: 'Capital en miles de soles', simbolo: 'C', minimo: 1, maximo: 10, paso: 1, inicial: 2 },
    { clave: 'r', nombre: 'Tasa anual en %', simbolo: 'r', minimo: 2, maximo: 12, paso: 1, inicial: 6 },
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
