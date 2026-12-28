import { num } from '../formato.ts';
import type { Laboratorio } from '../tipos.ts';

export const dosRectas: Laboratorio = {
  titulo: 'mueve una recta',
  contexto:
    'Una recta es $y=-x+4$ y la otra, fija, es $y=x+2$. Se cruzan en $(1,3)$: ese par cumple las dos ecuaciones.',
  apuestas: [
    {
      situacion:
        'La primera recta cambia su inclinación de $-1$ a 1, igual que la recta fija. Sigue cortando al eje vertical en 4.',
      pregunta: '¿Cuántas soluciones tiene ahora el sistema?',
      opciones: [
        { clave: 'a', texto: 'Una' },
        { clave: 'b', texto: 'Ninguna' },
        { clave: 'c', texto: 'Infinitas' },
      ],
      correcta: 'b',
      valores: { m: 1 },
      explicacion: 'Con la misma inclinación y distinta altura, las rectas son paralelas: nunca se cruzan.',
    },
    {
      situacion: 'Además, la primera recta baja: ahora corta al eje vertical en 2. Queda $y=x+2$.',
      pregunta: '¿Y ahora?',
      opciones: [
        { clave: 'a', texto: 'Ninguna: siguen siendo paralelas' },
        { clave: 'b', texto: 'Una: se cruzan en 2' },
        { clave: 'c', texto: 'Infinitas: son la misma recta' },
      ],
      correcta: 'c',
      valores: { m: 1, b: 2 },
      explicacion: 'Las dos ecuaciones dicen lo mismo. Todos los puntos de la recta cumplen las dos.',
    },
  ],
  caso: {
    situacion: 'Las rectas $y=-x+4$ y $y=x+2$ se cruzan en $(1,3)$.',
    meta: 'mueve tu recta hasta que se crucen en $(0,2)$.',
    cumple: ({ m, b }) => m !== 1 && b === 2,
    logro: 'En el eje vertical, $x=0$. Las dos rectas pasan por la altura 2.',
  },
  parametros: [
    { clave: 'm', nombre: 'Inclinación', simbolo: '', escribir: String, minimo: -2, maximo: 2, paso: 1, inicial: -1 },
    {
      clave: 'b',
      nombre: 'Corte con el eje vertical',
      simbolo: '',
      escribir: String,
      minimo: -3,
      maximo: 5,
      paso: 1,
      inicial: 4,
    },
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
  contexto:
    'Buscas un par que cumpla $x+y=7$ y $3x-y=1$ a la vez. El par $(4,3)$ cumple la primera, pero no la segunda.',
  apuestas: [
    {
      situacion: 'Con $(4,3)$, la segunda ecuación da $3\\cdot4-3=9$ y debe dar 1. La suma debe seguir siendo 7.',
      pregunta: '¿Qué conviene hacer con $x$?',
      opciones: [
        { clave: 'a', texto: 'Subirla' },
        { clave: 'b', texto: 'Bajarla' },
        { clave: 'c', texto: 'Dejarla igual' },
      ],
      correcta: 'b',
      valores: { x: 3, y: 4 },
      explicacion: 'Con $(3,4)$ la suma sigue en 7 y la segunda baja a $9-4=5$. Se acerca a 1.',
    },
    {
      situacion: 'Con $(3,4)$ la segunda ecuación da 5. Todavía sobran 4.',
      pregunta: '¿Qué par cumple las dos?',
      opciones: [
        { clave: 'a', texto: '$(2,5)$' },
        { clave: 'b', texto: '$(1,6)$' },
        { clave: 'c', texto: '$(5,2)$' },
      ],
      correcta: 'a',
      valores: { x: 2, y: 5 },
      explicacion: '$2+5=7$ y $3\\cdot2-5=1$. Al sumar las ecuaciones se llega directo: $4x=8$, entonces $x=2$.',
    },
  ],
  caso: {
    situacion: 'El sistema es $x+y=7$, $3x-y=1$ y empiezas en $(4,3)$.',
    meta: 'mueve los dos valores hasta cumplir las dos ecuaciones.',
    cumple: ({ x = 0, y = 0 }) => x + y === 7 && 3 * x - y === 1,
    logro: '$(2,5)$ cumple las dos. Probar funciona con números pequeños; los métodos funcionan siempre.',
  },
  parametros: [
    { clave: 'x', nombre: 'Valor de x', simbolo: '', escribir: String, minimo: 0, maximo: 8, paso: 1, inicial: 4 },
    { clave: 'y', nombre: 'Valor de y', simbolo: '', escribir: String, minimo: 0, maximo: 8, paso: 1, inicial: 3 },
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

export const cuentas: Laboratorio = {
  titulo: 'descubre los precios',
  contexto:
    'Una notaría cobró S/ 102 por 2 copias certificadas y 3 firmas. A otro cliente le cobró S/ 90 por 3 copias y 1 firma.',
  apuestas: [
    {
      situacion: 'Alguien supone S/ 30 por copia y S/ 14 por firma. La primera cuenta sale exacta: $60+42=102$.',
      pregunta: '¿Qué pasa con la segunda, que fue de S/ 90?',
      opciones: [
        { clave: 'a', texto: 'También sale exacta' },
        { clave: 'b', texto: 'Le faltan S/ 14' },
        { clave: 'c', texto: 'Le sobran S/ 14' },
      ],
      correcta: 'c',
      valores: { x: 30, y: 14 },
      explicacion: '$3\\cdot30+14=104$ soles, y la cuenta fue de 90. Los precios deben cumplir las dos cuentas.',
    },
    {
      situacion: 'Para corregirlo, la copia baja de S/ 30 a S/ 27. La primera cuenta debe seguir en S/ 102.',
      pregunta: '¿Cuánto debe costar la firma?',
      opciones: [
        { clave: 'a', texto: 'S/ 12' },
        { clave: 'b', texto: 'S/ 14, igual que antes' },
        { clave: 'c', texto: 'S/ 16' },
      ],
      correcta: 'c',
      valores: { x: 27, y: 16 },
      explicacion:
        '$2\\cdot27+3\\cdot16=54+48=102$. Si un precio baja, el otro sube. La segunda cuenta ahora da 97: ya está más cerca de 90.',
    },
  ],
  caso: {
    situacion: 'Las dos cuentas son $2x+3y=102$ y $3x+y=90$.',
    meta: 'halla los dos precios. Son números enteros.',
    cumple: ({ x = 0, y = 0 }) => 2 * x + 3 * y === 102 && 3 * x + y === 90,
    logro: 'La copia cuesta S/ 24 y la firma, S/ 18. Con el sistema lo hallas sin tantear.',
  },
  parametros: [
    {
      clave: 'x',
      nombre: 'Precio de una copia',
      simbolo: '',
      escribir: (n) => `S/\u00a0${n}`,
      minimo: 10,
      maximo: 40,
      paso: 1,
      inicial: 15,
    },
    {
      clave: 'y',
      nombre: 'Precio de una firma',
      simbolo: '',
      escribir: (n) => `S/\u00a0${n}`,
      minimo: 10,
      maximo: 40,
      paso: 1,
      inicial: 15,
    },
  ],
  medidores: ({ x = 0, y = 0 }) => [
    { etiqueta: 'Primera cuenta: $2x+3y$', valor: 2 * x + 3 * y, meta: 102 },
    { etiqueta: 'Segunda cuenta: $3x+y$', valor: 3 * x + y, meta: 90 },
  ],
  lectura: ({ x = 0, y = 0 }) =>
    `Primera: $2\\cdot${x}+3\\cdot${y}=${num(2 * x + 3 * y)}$ soles. Segunda: $3\\cdot${x}+${y}=${num(3 * x + y)}$ soles.`,
};
