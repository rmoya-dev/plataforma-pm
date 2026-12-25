import type { Laboratorio } from '../tipos.ts';

const cumple = (a: number, b: number) => Math.abs(a - b) < 1e-6;

export const cafe: Laboratorio = {
  titulo: 'arma la mezcla',
  parametros: [
    { clave: 'x', nombre: 'Kilos de tipo A', simbolo: 'x', minimo: 0, maximo: 100, paso: 5, inicial: 40 },
    { clave: 'y', nombre: 'Kilos de tipo B', simbolo: 'y', minimo: 0, maximo: 100, paso: 5, inicial: 30 },
    { clave: 'z', nombre: 'Kilos de tipo C', simbolo: 'z', minimo: 0, maximo: 100, paso: 5, inicial: 20 },
  ],
  medidores: ({ x = 0, y = 0, z = 0 }) => [
    { etiqueta: 'Kilos: $x+y+z$', valor: x + y + z, meta: 100 },
    { etiqueta: 'Costo: $2.2x+2.3y+2.6z$', valor: 2.2 * x + 2.3 * y + 2.6 * z, meta: 240 },
    { etiqueta: 'Diferencia: $y-z$', valor: y - z, meta: 0 },
  ],
  lectura: ({ x = 0, y = 0, z = 0 }) => {
    const n = [cumple(x + y + z, 100), cumple(2.2 * x + 2.3 * y + 2.6 * z, 240), y === z].filter(Boolean).length;
    return n === 3
      ? '¡Listo! Las tres condiciones se cumplen a la vez: encontraste la solución.'
      : `Se ${n === 1 ? 'cumple' : 'cumplen'} ${n} de 3 condiciones. Primero iguala B y C; después ajusta los kilos y el costo.`;
  },
};

export const refrigerio: Laboratorio = {
  titulo: 'comprueba una propuesta',
  parametros: [
    { clave: 'x', nombre: 'Porciones de avena', simbolo: 'x', minimo: 0, maximo: 5, paso: 1, inicial: 0 },
    { clave: 'y', nombre: 'Porciones de yogur', simbolo: 'y', minimo: 0, maximo: 5, paso: 1, inicial: 1 },
    { clave: 'z', nombre: 'Porciones de fruta', simbolo: 'z', minimo: 0, maximo: 5, paso: 1, inicial: 3 },
  ],
  medidores: ({ x = 0, y = 0, z = 0 }) => [
    { etiqueta: '$2x+2z$', valor: 2 * x + 2 * z, meta: 6 },
    { etiqueta: '$x+5y$', valor: x + 5 * y, meta: 11 },
    { etiqueta: '$100x+120y+60z$', valor: 100 * x + 120 * y + 60 * z, meta: 460 },
  ],
  lectura: ({ x = 0, y = 0, z = 0 }) =>
    2 * x + 2 * z === 6 && x + 5 * y === 11 && 100 * x + 120 * y + 60 * z === 460
      ? `$(${x},${y},${z})$ cumple las tres condiciones: es la solución.`
      : `$(${x},${y},${z})$ no cumple las tres condiciones. Basta que falle una para descartarla.`,
};
