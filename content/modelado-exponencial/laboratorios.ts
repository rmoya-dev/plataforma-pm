import { curvaExponencial, type Laboratorio, type Tirador, type Valores } from '../tipos.ts';

const BASE = { clave: 'a', nombre: 'Base', simbolo: 'a', minimo: 0.2, maximo: 3, paso: 0.05, inicial: 2, decimales: 2 };

function formula({ a = 2, k = 0 }: Valores): string {
  const suma = k === 0 ? '' : `${k > 0 ? '+' : '-'}\\htmlClass{valor-k}{${Math.abs(k)}}`;
  return `f(x)=\\htmlClass{valor-base}{${a.toFixed(2)}}^{x}${suma}`;
}

function lectura({ a = 2, k = 0 }: Valores, conK: boolean): string {
  if (a === 1) return 'Queda una recta horizontal. Ya no es una exponencial.';
  const rango = conK ? `, rango $(${k},+\\infty)$` : '';
  return `La función ${a > 1 ? 'crece' : 'decrece'}. Asíntota $y=${k}$${rango}.`;
}

// El punto está en x = 1, donde la altura sobre la asíntota es justo la base.
const moverBase = ({ a = 2, k = 0 }: Valores): Tirador => ({
  x: 1,
  y: a + k,
  eje: 'y',
  mover: (_, py) => ({ a: py - k }),
});

export const base: Laboratorio = {
  titulo: 'mueve la base',
  predicciones: [
    { valores: { a: 0.5 }, x: [-2, 0, 2] },
    { valores: { a: 2.5 }, x: [-2, 0, 2] },
  ],
  parametros: [BASE],
  dibujo: ({ a = 2 }) => curvaExponencial({ c: 1, b: a, k: 0, x: [-4, 4], y: [-1, 9] }),
  tiradores: (v) => [moverBase(v)],
  formula,
  lectura: (v) => lectura(v, false),
};

export const desplazamiento: Laboratorio = {
  titulo: 'sube y baja la curva',
  predicciones: [
    { valores: { k: 4 }, x: [-2, 0, 2] },
    { valores: { a: 0.5, k: -3 }, x: [-2, 0, 2] },
  ],
  parametros: [
    BASE,
    { clave: 'k', nombre: 'Desplazamiento', simbolo: 'k', minimo: -4, maximo: 6, paso: 1, inicial: 0 },
  ],
  dibujo: ({ a = 2, k = 0 }) => curvaExponencial({ c: 1, b: a, k, x: [-4, 4], y: [-6, 10] }),
  tiradores: (v) => [moverBase(v), { x: 3.4, y: v.k ?? 0, eje: 'y', guia: true, mover: (_, py) => ({ k: py }) }],
  formula,
  lectura: (v) => lectura(v, true),
};
