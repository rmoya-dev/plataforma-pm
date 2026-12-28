import { num, soles } from '../formato.ts';
import type { Laboratorio } from '../tipos.ts';

export const entradas: Laboratorio = {
  titulo: 'vende entradas hasta cumplir las dos condiciones',
  contexto:
    'Un cineforo vende entradas de S/ 5 y de S/ 10. Debe vender 40 en total y recaudar S/ 275. Cada recta muestra una condición.',
  apuestas: [
    {
      situacion: 'Se venden 20 entradas de cada precio: son 40 en total.',
      pregunta: '¿Se llega a S/ 275?',
      opciones: [
        { clave: 'a', texto: 'Sí, justo' },
        { clave: 'b', texto: 'No: falta dinero' },
        { clave: 'c', texto: 'No: sobra dinero' },
      ],
      correcta: 'c',
      valores: { x: 20, y: 20 },
      explicacion: '$5\\cdot20+10\\cdot20=300$ soles: sobran 25. El punto está en una recta, pero no en la otra.',
    },
    {
      situacion: 'Sobran S/ 25 y deben seguir siendo 40 entradas.',
      pregunta: '¿Qué hay que hacer?',
      opciones: [
        { clave: 'a', texto: 'Cambiar 5 entradas de S/ 10 por 5 de S/ 5' },
        { clave: 'b', texto: 'Cambiar 5 entradas de S/ 5 por 5 de S/ 10' },
        { clave: 'c', texto: 'Quitar 5 entradas de S/ 5' },
      ],
      correcta: 'a',
      valores: { x: 25, y: 15 },
      explicacion: 'Cada cambio baja S/ 5 y no altera el total de entradas. Con 5 cambios bajan 25: $125+150=275$.',
    },
  ],
  caso: {
    situacion: 'El cineforo vendió 40 entradas y recaudó S/ 275.',
    meta: 'halla cuántas vendió de cada precio.',
    cumple: ({ x = 0, y = 0 }) => x + y === 40 && 5 * x + 10 * y === 275,
    logro: '25 de S/ 5 y 15 de S/ 10. Es el punto donde se cruzan las dos rectas.',
  },
  parametros: [
    {
      clave: 'x',
      nombre: 'Entradas de S/\u00a05',
      simbolo: '',
      escribir: String,
      minimo: 0,
      maximo: 40,
      paso: 1,
      inicial: 10,
    },
    {
      clave: 'y',
      nombre: 'Entradas de S/\u00a010',
      simbolo: '',
      escribir: String,
      minimo: 0,
      maximo: 40,
      paso: 1,
      inicial: 10,
    },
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
  contexto:
    'Un refrigerio tiene 6 porciones en total: $x$ de fruta con 4 g de proteína e $y$ de queso con 6 g. En total aporta 28 g. La solución es $(4,2)$.',
  apuestas: [
    {
      situacion: 'Alguien pide que las 6 porciones aporten 40 g de proteína.',
      pregunta: '¿Es posible?',
      opciones: [
        { clave: 'a', texto: 'Sí, con más queso' },
        { clave: 'b', texto: 'No: ni con 6 porciones de queso se llega' },
        { clave: 'c', texto: 'Sí, con más fruta' },
      ],
      correcta: 'b',
      valores: { p: 40 },
      explicacion:
        'Seis porciones de queso dan $6\\cdot6=36$ g. El sistema responde $x=-2$: un número sin sentido aquí.',
    },
    {
      situacion: 'Ahora piden 29 g con las mismas 6 porciones.',
      pregunta: '¿Qué pasa con la solución?',
      opciones: [
        { clave: 'a', texto: 'Salen medias porciones' },
        { clave: 'b', texto: 'Salen porciones negativas' },
        { clave: 'c', texto: 'Salen porciones completas' },
      ],
      correcta: 'a',
      valores: { p: 29 },
      explicacion:
        'Cada cambio de fruta por queso agrega 2 g. Para agregar 1 hay que cambiar media porción: $(3.5,\\;2.5)$.',
    },
  ],
  caso: {
    situacion: 'El refrigerio tiene 6 porciones: fruta con 4 g de proteína y queso con 6 g.',
    meta: 'halla cuántos gramos aporta si todas las porciones son de queso.',
    mueve: ['p'],
    cumple: ({ n, p }) => n === 6 && p === 36,
    logro: '$x=0$ y $y=6$. Es lo máximo que puede aportar: $6\\cdot6=36$ g.',
  },
  parametros: [
    {
      clave: 'n',
      nombre: 'Porciones en total',
      simbolo: '',
      escribir: String,
      minimo: 2,
      maximo: 10,
      paso: 1,
      inicial: 6,
    },
    {
      clave: 'p',
      nombre: 'Gramos de proteína',
      simbolo: '',
      escribir: String,
      minimo: 10,
      maximo: 60,
      paso: 1,
      inicial: 28,
    },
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

export const mezclas: Laboratorio = {
  titulo: 'mezcla dos concentraciones',
  contexto:
    'Un laboratorio tiene alcohol al $20\\,\\%$ y al $60\\,\\%$. Mezcla 10 litros de cada uno: son 20 litros con $2+6=8$ litros puros.',
  apuestas: [
    {
      situacion: 'Se mezclan 10 litros al $20\\,\\%$ y 10 litros al $60\\,\\%$.',
      pregunta: '¿Qué concentración tiene la mezcla?',
      opciones: [
        { clave: 'a', texto: '$80\\,\\%$' },
        { clave: 'b', texto: '$40\\,\\%$' },
        { clave: 'c', texto: '$60\\,\\%$' },
      ],
      correcta: 'b',
      valores: { x: 10, y: 10 },
      explicacion:
        '8 litros puros de 20 son el $40\\,\\%$. Los porcentajes no se suman: el resultado queda entre los dos.',
    },
    {
      situacion: 'Ahora se usan 15 litros al $20\\,\\%$ y 5 litros al $60\\,\\%$.',
      pregunta: '¿Hacia dónde va la concentración?',
      opciones: [
        { clave: 'a', texto: 'Se acerca a $20\\,\\%$' },
        { clave: 'b', texto: 'Se acerca a $60\\,\\%$' },
        { clave: 'c', texto: 'Sigue en $40\\,\\%$' },
      ],
      correcta: 'a',
      valores: { x: 15, y: 5 },
      explicacion:
        'Hay $3+3=6$ litros puros de 20: el $30\\,\\%$. La mezcla se parece más a lo que tiene en mayor cantidad.',
    },
  ],
  caso: {
    situacion: 'Hacen falta 20 litros con 10 litros de alcohol puro, es decir, al $50\\,\\%$.',
    meta: 'halla cuántos litros usar de cada uno.',
    cumple: ({ x = 0, y = 0 }) => x + y === 20 && 20 * x + 60 * y === 1000,
    logro: '5 litros al $20\\,\\%$ y 15 al $60\\,\\%$: $1+9=10$ litros puros.',
  },
  parametros: [
    { clave: 'x', nombre: 'Litros al 20 %', simbolo: '', escribir: String, minimo: 0, maximo: 20, paso: 1, inicial: 8 },
    { clave: 'y', nombre: 'Litros al 60 %', simbolo: '', escribir: String, minimo: 1, maximo: 20, paso: 1, inicial: 4 },
  ],
  medidores: ({ x = 0, y = 0 }) => [
    { etiqueta: 'Litros: $x+y$', valor: x + y, meta: 20 },
    { etiqueta: 'Litros puros: $0.20x+0.60y$', valor: (20 * x + 60 * y) / 100, meta: 10 },
  ],
  lectura: ({ x = 0, y = 0 }) =>
    `Son ${x + y} litros con $0.20\\cdot${x}+0.60\\cdot${y}=${num((20 * x + 60 * y) / 100, 1)}$ litros puros: al $${num((20 * x + 60 * y) / (x + y), 1)}\\,\\%$.`,
};
