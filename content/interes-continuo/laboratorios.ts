import { soles } from '../formato.ts';
import type { Laboratorio } from '../tipos.ts';

const TECHO = 1000 * Math.exp(0.24);
const monto = (n: number) => 1000 * (1 + 0.08 / n) ** (3 * n);

export const techo: Laboratorio = {
  titulo: 'acércate al techo',
  parametros: [
    { clave: 'n', nombre: 'Capitalizaciones por año', simbolo: 'n', minimo: 1, maximo: 52, paso: 1, inicial: 1 },
  ],
  dibujo: ({ n = 1 }) => ({
    trazos: [],
    guias: [{ y: TECHO - monto(1) }],
    puntos: [[n, monto(n) - monto(1)]],
    x: [-6, 54],
    y: [-1.5, 14],
    ejes: {
      x: 'capitalizaciones por año',
      y: 'soles ganados frente a capitalizar una vez al año (la línea punteada es el techo)',
    },
  }),
  tiradores: ({ n = 1 }) => [{ x: n, y: monto(n) - monto(1), eje: 'x', mover: (px) => ({ n: px }) }],
  lectura: ({ n = 1 }) =>
    `Con ${n} ${n === 1 ? 'capitalización' : 'capitalizaciones'} al año, ${soles(1000, 0)} al 8 % llegan a ${soles(monto(n))} en 3 años. Al techo le faltan ${soles(TECHO - monto(n))}.`,
};

export const anualContinuo: Laboratorio = {
  titulo: 'una vez al año contra continuo',
  predicciones: [
    { valores: { r: 20 }, x: [0, 5, 10] },
    { valores: { r: 5 }, x: [0, 10, 20] },
  ],
  parametros: [
    { clave: 'r', nombre: 'Tasa anual en %', simbolo: 'r', minimo: 1, maximo: 20, paso: 1, inicial: 10 },
    { clave: 't', nombre: 'Años', simbolo: 't', minimo: 1, maximo: 20, paso: 1, inicial: 10 },
  ],
  dibujo: ({ r = 10, t = 10 }) => ({
    trazos: [
      { nombre: 'Continuo', funcion: { tipo: 'exponencial', c: 1000, b: Math.E, r: r / 100, k: 0 } },
      { nombre: 'Una vez al año', funcion: { tipo: 'exponencial', c: 1000, b: 1 + r / 100, k: 0 } },
    ],
    guias: [{ x: t }],
    x: [-1.5, 21],
    y: [-800, 10000],
    ejes: { x: 'años', y: 'monto en soles' },
  }),
  tiradores: ({ t = 10 }) => [{ x: t, y: 6000, eje: 'x', guia: true, mover: (px) => ({ t: px }) }],
  lectura: ({ r = 10, t = 10 }) => {
    const continuo = 1000 * Math.exp((r / 100) * t);
    const anual = 1000 * (1 + r / 100) ** t;
    return `${soles(1000, 0)} a ${t} ${t === 1 ? 'año' : 'años'}: continuo ${soles(continuo)}, una vez al año ${soles(anual)}. Diferencia: ${soles(continuo - anual)}.`;
  },
};
