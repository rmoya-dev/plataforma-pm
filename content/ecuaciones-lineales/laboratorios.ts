import { num, soles } from '../formato.ts';
import type { Laboratorio } from '../tipos.ts';

export const honorarios: Laboratorio = {
  titulo: 'monto fijo y pago por hora',
  predicciones: [
    { valores: { m: 80 }, x: [0, 10, 20] },
    { valores: { b: 1000 }, x: [0, 10, 20] },
  ],
  parametros: [
    { clave: 'b', nombre: 'Monto fijo', simbolo: 'b', minimo: 0, maximo: 1000, paso: 100, inicial: 300 },
    { clave: 'm', nombre: 'Pago por hora', simbolo: 'm', minimo: 0, maximo: 100, paso: 10, inicial: 40 },
    { clave: 'x', nombre: 'Horas', simbolo: 'x', minimo: 0, maximo: 20, paso: 1, inicial: 5 },
  ],
  dibujo: ({ b = 0, m = 0, x = 0 }) => ({
    trazos: [{ funcion: { tipo: 'recta', m, b } }],
    puntos: [[x, m * x + b]],
    x: [-2.5, 22],
    y: [-300, 3200],
    ejes: { x: 'horas', y: 'soles' },
  }),
  tiradores: ({ b = 0, m = 0, x = 0 }) => [
    { x: 0, y: b, eje: 'y', mover: (_, py) => ({ b: py }) },
    { x: x, y: m * x + b, eje: 'x', mover: (px) => ({ x: px }) },
  ],
  lectura: ({ b = 0, m = 0, x = 0 }) =>
    `$${num(b)}+${m}\\cdot${x}=${num(m * x + b)}$ soles. El monto fijo sube toda la recta; el pago por hora la inclina.`,
};

export const balanza: Laboratorio = {
  titulo: 'equilibra la balanza',
  parametros: [
    { clave: 'x', nombre: 'Valor de la incógnita', simbolo: 'x', minimo: 0, maximo: 12, paso: 1, inicial: 2 },
  ],
  dibujo: ({ x = 0 }) => ({
    trazos: [
      { nombre: 'Lado izquierdo: 4x − 3', funcion: { tipo: 'recta', m: 4, b: -3 } },
      { nombre: 'Lado derecho: 2x + 9', funcion: { tipo: 'recta', m: 2, b: 9 } },
    ],
    puntos: [
      [x, 4 * x - 3],
      [x, 2 * x + 9],
    ],
    x: [-1.5, 13],
    y: [-8, 48],
  }),
  tiradores: ({ x = 0 }) => [{ x: x, y: 4 * x - 3, eje: 'x', mover: (px) => ({ x: px }) }],
  lectura: ({ x = 0 }) => {
    const a = 4 * x - 3;
    const b = 2 * x + 9;
    const inicio = `Con $x=${x}$: $4x-3=${a}$ y $2x+9=${b}$.`;
    if (a === b) return `${inicio} ¡En equilibrio! Esa es la solución.`;
    return `${inicio} ${a < b ? 'Falta en el lado izquierdo: prueba un valor mayor.' : 'Sobra en el lado izquierdo: prueba un valor menor.'}`;
  },
};

export const depreciacion: Laboratorio = {
  titulo: 'un bien que pierde valor',
  predicciones: [
    { valores: { u: 6 }, x: [0, 3, 6] },
    { valores: { u: 12 }, x: [0, 6, 12] },
  ],
  parametros: [
    { clave: 'u', nombre: 'Vida útil en años', simbolo: 'U', minimo: 4, maximo: 12, paso: 1, inicial: 8 },
    { clave: 't', nombre: 'Años de uso', simbolo: 't', minimo: 0, maximo: 12, paso: 1, inicial: 3 },
  ],
  dibujo: ({ u = 8, t = 3 }) => ({
    trazos: [{ funcion: { tipo: 'recta', m: -3200 / u, b: 3200 } }],
    puntos: [[Math.min(t, u), Math.max(0, 3200 * (1 - t / u))]],
    x: [-1.5, 13],
    y: [-400, 3700],
    ejes: { x: 'años', y: 'soles' },
  }),
  tiradores: ({ u = 8, t = 3 }) => [
    { x: Math.min(t, u), y: Math.max(0, 3200 * (1 - t / u)), eje: 'x', mover: (px) => ({ t: px }) },
  ],
  lectura: ({ u = 8, t = 3 }) =>
    t >= u
      ? `Con una vida útil de ${u} años, a los ${t} años el bien ya no tiene valor contable.`
      : `Un bien de ${soles(3200, 0)} vale $3\\,200\\left(1-\\dfrac{${t}}{${u}}\\right)\\approx${num(3200 * (1 - t / u), 2)}$ soles.`,
};
