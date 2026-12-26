import type { Laboratorio } from '../tipos.ts';

export const dosRectas: Laboratorio = {
  titulo: 'mueve una recta',
  predicciones: [
    { valores: { m: 1 }, x: [-3, 0, 3] },
    { valores: { b: 0 }, x: [-3, 0, 3] },
  ],
  parametros: [
    { clave: 'm', nombre: 'Inclinación', simbolo: 'm', minimo: -2, maximo: 2, paso: 1, inicial: -1 },
    { clave: 'b', nombre: 'Corte con el eje vertical', simbolo: 'b', minimo: -3, maximo: 5, paso: 1, inicial: 4 },
  ],
  dibujo: ({ m = -1, b = 4 }) => ({
    trazos: [
      { nombre: 'Tu recta', funcion: { tipo: 'recta', m, b } },
      { nombre: 'Recta fija: y = x + 2', funcion: { tipo: 'recta', m: 1, b: 2 } },
    ],
    // Con rectas paralelas no hay cruce: el punto queda sin dibujar.
    puntos: [m === 1 ? [NaN, NaN] : [(b - 2) / (1 - m), (b - 2) / (1 - m) + 2]],
    x: [-7, 7],
    y: [-7, 9],
  }),
  tiradores: ({ m = -1, b = 4 }) => [
    { x: 0, y: b, eje: 'y', mover: (_, py) => ({ b: py }) },
    { x: 2, y: 2 * m + b, eje: 'y', mover: (_, py) => ({ m: (py - b) / 2 }) },
  ],
  lectura: ({ m = -1, b = 4 }) => {
    if (m !== 1) {
      const x = (b - 2) / (1 - m);
      const escribir = (n: number) => String(Number(n.toFixed(2)));
      return `Se cruzan en un punto: $(${escribir(x)},\\;${escribir(x + 2)})$. El sistema tiene una solución.`;
    }
    return b === 2
      ? 'Son la misma recta: hay infinitas soluciones.'
      : 'Son paralelas y nunca se cruzan: no hay solución.';
  },
};

export const probador: Laboratorio = {
  titulo: 'busca el par que cumple las dos',
  parametros: [
    { clave: 'x', nombre: 'Primera incógnita', simbolo: 'x', minimo: 0, maximo: 8, paso: 1, inicial: 4 },
    { clave: 'y', nombre: 'Segunda incógnita', simbolo: 'y', minimo: 0, maximo: 8, paso: 1, inicial: 3 },
  ],
  medidores: ({ x = 0, y = 0 }) => [
    { etiqueta: '$x+y$', valor: x + y, meta: 7 },
    { etiqueta: '$3x-y$', valor: 3 * x - y, meta: 1 },
  ],
  lectura: ({ x = 0, y = 0 }) => {
    const a = x + y === 7;
    const b = 3 * x - y === 1;
    if (a && b) return `$(${x},${y})$ cumple las dos ecuaciones: es la solución del sistema.`;
    return a || b
      ? `$(${x},${y})$ cumple solo una ecuación. Todavía no es solución.`
      : `$(${x},${y})$ no cumple ninguna. Mueve un valor a la vez.`;
  },
};
