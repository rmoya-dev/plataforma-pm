import { soles } from '../formato.ts';
import type { Laboratorio } from '../tipos.ts';

export const entradas: Laboratorio = {
  titulo: 'vende entradas hasta cumplir las dos condiciones',
  parametros: [
    { clave: 'x', nombre: 'Entradas de S/\u00a05', simbolo: 'x', minimo: 0, maximo: 40, paso: 1, inicial: 10 },
    { clave: 'y', nombre: 'Entradas de S/\u00a010', simbolo: 'y', minimo: 0, maximo: 40, paso: 1, inicial: 10 },
  ],
  dibujo: ({ x = 10, y = 10 }) => ({
    trazos: [
      { nombre: '40 entradas en total', funcion: { tipo: 'recta', m: -1, b: 40 } },
      { nombre: 'S/\u00a0275 en total', funcion: { tipo: 'recta', m: -0.5, b: 27.5 } },
    ],
    puntos: [[x, y]],
    x: [-4, 48],
    y: [-5, 46],
    ejes: { x: 'entradas de S/\u00a05', y: 'entradas de S/\u00a010' },
  }),
  tiradores: ({ x = 10, y = 10 }) => [{ x: x, y: y, eje: 'xy', mover: (px, py) => ({ x: px, y: py }) }],
  medidores: ({ x = 10, y = 10 }) => [
    { etiqueta: 'Entradas: $x+y$', valor: x + y, meta: 40 },
    { etiqueta: 'Soles: $5x+10y$', valor: 5 * x + 10 * y, meta: 275 },
  ],
  lectura: ({ x = 10, y = 10 }) =>
    x + y === 40 && 5 * x + 10 * y === 275
      ? `¡Listo! ${x} entradas de ${soles(5, 0)} y ${y} de ${soles(10, 0)} cumplen las dos condiciones: es el cruce de las rectas.`
      : 'La solución es el único punto que está en las dos rectas a la vez.',
};

export const porciones: Laboratorio = {
  titulo: '¿la solución tiene sentido?',
  parametros: [
    { clave: 'n', nombre: 'Porciones en total', simbolo: 'n', minimo: 2, maximo: 10, paso: 1, inicial: 6 },
    { clave: 'p', nombre: 'Gramos de proteína', simbolo: 'p', minimo: 10, maximo: 60, paso: 1, inicial: 28 },
  ],
  lectura: ({ n = 6, p = 28 }) => {
    const x = (6 * n - p) / 2;
    const y = (p - 4 * n) / 2;
    const inicio = `Con $x+y=${n}$ y $4x+6y=${p}$ queda $x=${x}$, $y=${y}$.`;
    if (x < 0 || y < 0) return `${inicio} No tiene sentido: no existen porciones negativas.`;
    return Number.isInteger(x)
      ? `${inicio} Tiene sentido: son porciones completas.`
      : `${inicio} Solo tiene sentido si se pueden servir medias porciones.`;
  },
};
