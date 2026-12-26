import { num, soles } from '../formato.ts';
import type { Laboratorio } from '../tipos.ts';

export const equilibrio: Laboratorio = {
  titulo: 'busca dónde se cruzan ingreso y costo',
  predicciones: [
    { valores: { p: 100 }, x: [0, 20, 40] },
    { valores: { f: 200 }, x: [0, 20, 40] },
  ],
  parametros: [
    { clave: 'p', nombre: 'Precio por participante', simbolo: 'p', minimo: 30, maximo: 100, paso: 10, inicial: 60 },
    { clave: 'v', nombre: 'Costo por participante', simbolo: 'v', minimo: 0, maximo: 60, paso: 10, inicial: 20 },
    { clave: 'f', nombre: 'Costo fijo', simbolo: 'F', minimo: 0, maximo: 2000, paso: 200, inicial: 1200 },
  ],
  dibujo: ({ p = 60, v = 20, f = 1200 }) => ({
    trazos: [
      { nombre: 'Ingreso', funcion: { tipo: 'recta', m: p, b: 0 } },
      { nombre: 'Costo', funcion: { tipo: 'recta', m: v, b: f } },
    ],
    puntos: [p > v ? [f / (p - v), (p * f) / (p - v)] : [NaN, NaN]],
    x: [-9, 80],
    y: [-700, 6000],
    ejes: { x: 'participantes', y: 'soles' },
  }),
  tiradores: ({ p = 60, f = 1200 }) => [
    { x: 0, y: f, eje: 'y', mover: (_, py) => ({ f: py }) },
    { x: 40, y: 40 * p, eje: 'y', mover: (_, py) => ({ p: py / 40 }) },
  ],
  lectura: ({ p = 60, v = 20, f = 1200 }) => {
    if (p <= v)
      return `Cada participante paga ${soles(p, 0)} y cuesta ${soles(v, 0)}: así nunca se recupera el costo fijo.`;
    const x = f / (p - v);
    return `Cada participante deja ${soles(p - v, 0)}. Equilibrio: $\\dfrac{${num(f)}}{${p}-${v}}${Number.isInteger(x) ? '=' : '\\approx'}${num(x, Number.isInteger(x) ? 0 : 1)}$. No se pierde desde ${Math.ceil(x)} participantes.`;
  },
};

export const utilidad: Laboratorio = {
  titulo: '¿ganancia o pérdida?',
  parametros: [{ clave: 'x', nombre: 'Participantes', simbolo: 'x', minimo: 0, maximo: 60, paso: 1, inicial: 10 }],
  dibujo: ({ x = 0 }) => ({
    trazos: [{ nombre: 'Utilidad: 40x − 1 200', funcion: { tipo: 'recta', m: 40, b: -1200 } }],
    puntos: [[x, 40 * x - 1200]],
    x: [-7, 65],
    y: [-1500, 1500],
    ejes: { x: 'participantes', y: 'soles' },
  }),
  tiradores: ({ x = 0 }) => [{ x: x, y: 40 * x - 1200, eje: 'x', mover: (px) => ({ x: px }) }],
  lectura: ({ x = 0 }) => {
    const u = 40 * x - 1200;
    const caso = u === 0 ? 'no gana ni pierde: es el equilibrio' : u > 0 ? 'hay ganancia' : 'hay pérdida';
    return `$U(${x})=40\\cdot${x}-1\\,200=${num(u)}$ soles: ${caso}.`;
  },
};
