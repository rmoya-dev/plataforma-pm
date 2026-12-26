import { num, soles } from '../formato.ts';
import type { Laboratorio } from '../tipos.ts';

export const simpleCompuesto: Laboratorio = {
  titulo: 'simple contra compuesto',
  predicciones: [
    { valores: { r: 12 }, x: [0, 10, 20] },
    { valores: { r: 3 }, x: [0, 10, 20] },
  ],
  parametros: [
    { clave: 'r', nombre: 'Tasa anual en %', simbolo: 'r', minimo: 1, maximo: 12, paso: 1, inicial: 8 },
    { clave: 't', nombre: 'Años', simbolo: 't', minimo: 1, maximo: 30, paso: 1, inicial: 10 },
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

export const capitalizaciones: Laboratorio = {
  titulo: 'capitaliza más seguido',
  parametros: [
    { clave: 'n', nombre: 'Capitalizaciones por año', simbolo: 'n', minimo: 1, maximo: 12, paso: 1, inicial: 1 },
    { clave: 'r', nombre: 'Tasa anual en %', simbolo: 'r', minimo: 1, maximo: 12, paso: 1, inicial: 6 },
  ],
  lectura: ({ n = 1, r = 6 }) => {
    const monto = 10000 * (1 + r / 100 / n) ** (n * 10);
    const anual = 10000 * (1 + r / 100) ** 10;
    const extra = n === 1 ? '' : ` Son ${soles(monto - anual)} más que capitalizando una vez al año.`;
    return `${soles(10000, 0)} a 10 años: $M=10\\,000\\left(1+\\dfrac{${(r / 100).toFixed(2)}}{${n}}\\right)^{${n * 10}}\\approx${num(monto, 2)}$ soles.${extra}`;
  },
};
