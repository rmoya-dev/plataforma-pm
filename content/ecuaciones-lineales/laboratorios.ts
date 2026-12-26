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

export const porcentaje: Laboratorio = {
  titulo: 'subir y bajar un precio',
  parametros: [
    { clave: 'p', nombre: 'Precio inicial', simbolo: 'x', minimo: 100, maximo: 500, paso: 50, inicial: 200 },
    { clave: 'c', nombre: 'Cambio en porcentaje', simbolo: 'c', minimo: -50, maximo: 50, paso: 5, inicial: 10 },
  ],
  barras: ({ p = 0, c = 0 }) => {
    const cambio = (p * Math.abs(c)) / 100;
    return [
      { nombre: 'Precio inicial', partes: [{ nombre: 'Precio', valor: p, tono: 'base' }] },
      {
        nombre: 'Precio final',
        partes: [
          { nombre: 'Queda', valor: c < 0 ? p - cambio : p, tono: 'base' },
          c < 0
            ? { nombre: 'Descuento', valor: cambio, tono: 'resta' }
            : { nombre: 'Aumento', valor: cambio, tono: 'extra' },
        ],
      },
    ];
  },
  lectura: ({ p = 0, c = 0 }) => {
    const factor = num(1 + c / 100, 2);
    if (c === 0) return 'Sin cambio, el precio se multiplica por $1$.';
    const parte = num(Math.abs(c) / 100, 2);
    return `$x${c > 0 ? '+' : '-'}${parte}x=${factor}x$: se multiplica por $${factor}$ y queda en ${soles((p * (100 + c)) / 100)}.`;
  },
};

export const terreno: Laboratorio = {
  titulo: 'mide un terreno',
  parametros: [
    { clave: 'l', nombre: 'Largo en metros', simbolo: 'l', minimo: 20, maximo: 100, paso: 5, inicial: 80 },
    { clave: 'a', nombre: 'Ancho en metros', simbolo: 'a', minimo: 20, maximo: 100, paso: 5, inicial: 45 },
  ],
  rectangulo: ({ l = 0, a = 0 }) => ({ largo: l, ancho: a }),
  lectura: ({ l = 0, a = 0 }) =>
    `Perímetro, la vuelta completa: $2\\cdot${l}+2\\cdot${a}=${num(2 * l + 2 * a)}$ m. Área, lo de adentro: $${l}\\cdot${a}=${num(l * a)}$ m².`,
};

export const factura: Laboratorio = {
  titulo: 'poner y quitar un impuesto',
  parametros: [
    { clave: 'v', nombre: 'Valor sin impuesto', simbolo: 'x', minimo: 100, maximo: 1000, paso: 150, inicial: 400 },
    { clave: 'i', nombre: 'Impuesto en porcentaje', simbolo: 'i', minimo: 5, maximo: 30, paso: 1, inicial: 18 },
  ],
  barras: ({ v = 0, i = 0 }) => {
    const total = v * (1 + i / 100);
    return [
      {
        nombre: 'Así se armó el total',
        partes: [
          { nombre: 'Valor', valor: v, tono: 'base' },
          { nombre: 'Impuesto', valor: total - v, tono: 'extra' },
        ],
      },
      {
        nombre: `Si le quitas ${i} % al total`,
        partes: [
          { nombre: 'Queda', valor: total * (1 - i / 100), tono: 'base' },
          { nombre: 'Quitas', valor: (total * i) / 100, tono: 'resta' },
        ],
      },
    ];
  },
  lectura: ({ v = 0, i = 0 }) => {
    const total = v * (1 + i / 100);
    return `El total es ${soles(total)}. Al quitarle ${i} % quedan ${soles(total * (1 - i / 100))}, no ${soles(v)}: quitas de más, porque el porcentaje sale de una cantidad mayor.`;
  },
};

export const margen: Laboratorio = {
  titulo: '¿ganar sobre el costo o sobre la venta?',
  parametros: [
    { clave: 'c', nombre: 'Costo en soles', simbolo: 'c', minimo: 10, maximo: 100, paso: 10, inicial: 60 },
    { clave: 'g', nombre: 'Ganancia en porcentaje', simbolo: 'g', minimo: 5, maximo: 50, paso: 5, inicial: 25 },
  ],
  barras: ({ c = 0, g = 0 }) => [
    {
      nombre: `Gana ${g} % del costo`,
      partes: [
        { nombre: 'Costo', valor: c, tono: 'base' },
        { nombre: 'Ganancia', valor: (c * g) / 100, tono: 'extra' },
      ],
    },
    {
      nombre: `Gana ${g} % de la venta`,
      partes: [
        { nombre: 'Costo', valor: c, tono: 'base' },
        { nombre: 'Ganancia', valor: c / (1 - g / 100) - c, tono: 'extra' },
      ],
    },
  ],
  lectura: ({ c = 0, g = 0 }) =>
    `Sobre el costo, vende a ${soles(c * (1 + g / 100))}. Sobre la venta, a ${soles(c / (1 - g / 100))}: el costo es el ${100 - g} % del precio.`,
};

export const depreciacion: Laboratorio = {
  titulo: 'un bien que pierde valor',
  predicciones: [
    { valores: { u: 6 }, x: [0, 3, 6] },
    { valores: { u: 12 }, x: [0, 6, 12] },
  ],
  parametros: [
    { clave: 'p', nombre: 'Precio inicial', simbolo: 'P', minimo: 800, maximo: 3200, paso: 400, inicial: 3200 },
    { clave: 'u', nombre: 'Vida útil en años', simbolo: 'U', minimo: 4, maximo: 12, paso: 1, inicial: 8 },
    { clave: 't', nombre: 'Años de uso', simbolo: 't', minimo: 0, maximo: 12, paso: 1, inicial: 3 },
  ],
  dibujo: ({ p = 0, u = 8, t = 3 }) => ({
    trazos: [{ funcion: { tipo: 'recta', m: -p / u, b: p } }],
    puntos: [[Math.min(t, u), Math.max(0, p * (1 - t / u))]],
    x: [-1.5, 13],
    y: [-400, 3700],
    ejes: { x: 'años', y: 'soles' },
  }),
  tiradores: ({ p = 0, u = 8, t = 3 }) => [
    { x: 0, y: p, eje: 'y', mover: (_, py) => ({ p: py }) },
    { x: Math.min(t, u), y: Math.max(0, p * (1 - t / u)), eje: 'x', mover: (px) => ({ t: px }) },
  ],
  lectura: ({ p = 0, u = 8, t = 3 }) =>
    t >= u
      ? `Con una vida útil de ${u} años, a los ${t} años el bien ya no tiene valor contable.`
      : `Un bien de ${soles(p, 0)} pierde ${soles(p / u)} cada año. A los ${t} años vale $${num(p)}\\left(1-\\dfrac{${t}}{${u}}\\right)\\approx${num(p * (1 - t / u), 2)}$ soles.`,
};
