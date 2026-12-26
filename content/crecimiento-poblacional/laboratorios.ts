import { num } from '../formato.ts';
import { curvaExponencial, type Laboratorio } from '../tipos.ts';

export const tasa: Laboratorio = {
  titulo: 'cambia la tasa',
  predicciones: [
    { valores: { r: 12 }, x: [0, 5, 10] },
    { valores: { r: -10 }, x: [0, 5, 10] },
  ],
  parametros: [{ clave: 'r', nombre: 'Tasa anual en %', simbolo: 'r', minimo: -20, maximo: 20, paso: 1, inicial: 5 }],
  dibujo: ({ r = 5 }) =>
    curvaExponencial({
      c: 1000,
      b: 1 + r / 100,
      k: 0,
      x: [-1, 15],
      y: [-300, 4000],
      ejes: { x: 'años', y: 'habitantes' },
    }),
  tiradores: ({ r = 5 }) => [
    {
      x: 7,
      y: 1000 * (1 + r / 100) ** 7,
      eje: 'y',
      mover: (_, py) => ({ r: ((Math.max(py, 1) / 1000) ** (1 / 7) - 1) * 100 }),
    },
  ],
  lectura: ({ r = 5 }) => {
    const b = (1 + r / 100).toFixed(2);
    if (r === 0) return 'Base $b=1$: la población no cambia.';
    return `Base $b=1${r > 0 ? '+' : '-'}${Math.abs(r / 100).toFixed(2)}=${b}$. La población ${r > 0 ? 'crece' : 'decrece'}: $N(x)=1\\,000\\,(${b})^{x}$.`;
  },
};

export const proyeccion: Laboratorio = {
  titulo: 'avanza en el tiempo hasta duplicar',
  parametros: [
    { clave: 'r', nombre: 'Tasa anual en %', simbolo: 'r', minimo: 1, maximo: 10, paso: 1, inicial: 2 },
    { clave: 'x', nombre: 'Años', simbolo: 'x', minimo: 0, maximo: 70, paso: 1, inicial: 10 },
  ],
  dibujo: ({ r = 2, x = 10 }) => ({
    trazos: [{ funcion: { tipo: 'exponencial', c: 1000, b: 1 + r / 100, k: 0 } }],
    guias: [{ y: 2000 }],
    puntos: [[x, 1000 * (1 + r / 100) ** x]],
    x: [-4, 72],
    y: [-250, 4000],
    ejes: { x: 'años', y: 'habitantes (la línea punteada es el doble)' },
  }),
  tiradores: ({ r = 2, x = 10 }) => [{ x: x, y: 1000 * (1 + r / 100) ** x, eje: 'x', mover: (px) => ({ x: px }) }],
  lectura: ({ r = 2, x = 10 }) => {
    const n = 1000 * (1 + r / 100) ** x;
    return `A los ${x} años hay $${num(n)}$ habitantes: ${n >= 2000 ? 'ya se duplicó' : 'todavía no se duplica'}. La regla del 70 estima $70\\div${r}\\approx${Math.round(70 / r)}$ años.`;
  },
};
