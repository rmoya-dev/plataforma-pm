import { conSigno, num } from '../formato.ts';
import type { Laboratorio } from '../tipos.ts';

export const horas: Laboratorio = {
  titulo: 'reparte las horas',
  contexto:
    'Un centro contrata 100 horas: internos a S/ 22, orientadores a S/ 23 y tutores a S/ 26. Puede gastar S/ 2 400 y quiere tantas horas de orientadores como de tutores.',
  apuestas: [
    {
      situacion: 'Alguien propone 30 horas de internos, 35 de orientadores y 35 de tutores.',
      pregunta: '¿Cuántas de las tres condiciones cumple?',
      opciones: [
        { clave: 'a', texto: 'Una' },
        { clave: 'b', texto: 'Dos' },
        { clave: 'c', texto: 'Las tres' },
      ],
      correcta: 'b',
      valores: { x: 30, y: 35, z: 35 },
      explicacion:
        'Suman 100 y las dos últimas son iguales. Pero el gasto es S/ 2 375: faltan 25 soles para llegar a 2 400.',
    },
    {
      situacion: 'Con 30, 35 y 35 el gasto quedó S/ 25 por debajo. Deben seguir siendo 100 horas.',
      pregunta: '¿Qué conviene hacer?',
      opciones: [
        { clave: 'a', texto: 'Quitar horas de internos y repartirlas entre los otros dos' },
        { clave: 'b', texto: 'Agregar horas de internos y quitar de los otros dos' },
        { clave: 'c', texto: 'Agregar horas a los tres' },
      ],
      correcta: 'a',
      valores: { x: 20, y: 40, z: 40 },
      explicacion:
        'Los internos son los más baratos: al cambiarlos, el gasto sube. Con 20, 40 y 40 se llega a S/ 2 400 y se cumplen las tres.',
    },
  ],
  caso: {
    situacion:
      'Un centro contrata 100 horas: internos a S/ 22, orientadores a S/ 23 y tutores a S/ 26. Tiene S/ 2 400.',
    meta: 'cumple las tres condiciones: 100 horas, S/ 2 400 y tantos orientadores como tutores.',
    cumple: ({ x = 0, y = 0, z = 0 }) => x + y + z === 100 && 22 * x + 23 * y + 26 * z === 2400 && y === z,
    logro: 'Con 20, 40 y 40 horas se cumplen las tres a la vez: esa es la solución del sistema.',
  },
  parametros: [
    {
      clave: 'x',
      nombre: 'Horas de internos',
      simbolo: '',
      escribir: String,
      minimo: 0,
      maximo: 100,
      paso: 5,
      inicial: 40,
    },
    {
      clave: 'y',
      nombre: 'Horas de orientadores',
      simbolo: '',
      escribir: String,
      minimo: 0,
      maximo: 100,
      paso: 5,
      inicial: 30,
    },
    {
      clave: 'z',
      nombre: 'Horas de tutores',
      simbolo: '',
      escribir: String,
      minimo: 0,
      maximo: 100,
      paso: 5,
      inicial: 20,
    },
  ],
  medidores: ({ x = 0, y = 0, z = 0 }) => [
    { etiqueta: 'Horas: $x+y+z$', valor: x + y + z, meta: 100 },
    { etiqueta: 'Gasto: $22x+23y+26z$', valor: 22 * x + 23 * y + 26 * z, meta: 2400 },
    { etiqueta: 'Diferencia: $y-z$', valor: y - z, meta: 0 },
  ],
  lectura: ({ x = 0, y = 0, z = 0 }) => {
    const n = [x + y + z === 100, 22 * x + 23 * y + 26 * z === 2400, y === z].filter(Boolean).length;
    return n === 3
      ? 'Las tres condiciones se cumplen a la vez: encontraste la solución.'
      : `Se ${n === 1 ? 'cumple' : 'cumplen'} ${n} de 3 condiciones. Primero iguala orientadores y tutores; después ajusta las horas y el gasto.`;
  },
};

export const eliminar: Laboratorio = {
  titulo: 'haz desaparecer la x',
  contexto:
    'Las ecuaciones son $x+y+z=6$ y $3x+2y+z=10$. Multiplicas la primera por un número y la sumas a la segunda.',
  apuestas: [
    {
      situacion: 'Si multiplicas la primera por $-1$, en la segunda quedan $3x-x=2x$.',
      pregunta: '¿Por qué número debes multiplicar para que la $x$ desaparezca?',
      opciones: [
        { clave: 'a', texto: 'Por 3' },
        { clave: 'b', texto: 'Por $-3$' },
        { clave: 'c', texto: 'Por $-2$' },
      ],
      correcta: 'b',
      valores: { k: -3 },
      explicacion: '$-3x+3x=0$. Se necesita el número opuesto al que tiene la otra ecuación.',
    },
    {
      situacion: 'También se podría quitar otra letra. La segunda ecuación tiene $2y$.',
      pregunta: '¿Qué letra desaparece si multiplicas por $-2$?',
      opciones: [
        { clave: 'a', texto: 'La $x$' },
        { clave: 'b', texto: 'La $y$' },
        { clave: 'c', texto: 'La $z$' },
      ],
      correcta: 'b',
      valores: { k: -2 },
      explicacion: '$-2y+2y=0$. Queda $x-z=-2$. Puedes empezar por la letra que deje menos cuentas.',
    },
  ],
  caso: {
    situacion: 'Las ecuaciones son $x+y+z=6$ y $3x+2y+z=10$.',
    meta: 'halla el número que hace desaparecer la $z$.',
    cumple: ({ k }) => k === -1,
    logro: '$-z+z=0$. Queda $2x+y=4$.',
  },
  parametros: [
    {
      clave: 'k',
      nombre: 'Número que multiplica a la primera',
      simbolo: '',
      escribir: String,
      minimo: -5,
      maximo: 5,
      paso: 1,
      inicial: 1,
    },
  ],
  medidores: ({ k = 0 }) => [{ etiqueta: 'Número que acompaña a $x$ en la suma', valor: 3 + k, meta: 0 }],
  lectura: ({ k = 0 }) => {
    const suma = `${conSigno(3 + k, 'x')}${conSigno(2 + k, 'y')}${conSigno(1 + k, 'z')}`.replace(/^\+/, '');
    return `Al sumar queda $${suma}=${num(10 + 6 * k)}$.`;
  },
};

export const refrigerio: Laboratorio = {
  titulo: 'comprueba una propuesta',
  contexto:
    'Un refrigerio usa $x$ porciones de avena, $y$ de yogur y $z$ de fruta. Debe tener 6 g de fibra, 11 g de grasa y 460 calorías. Cada medidor muestra una condición.',
  apuestas: [
    {
      situacion: 'Con 0 porciones de avena, 1 de yogur y 3 de fruta, la fibra ya da 6: se cumple.',
      pregunta: '¿Eso basta para aceptar la propuesta?',
      opciones: [
        { clave: 'a', texto: 'Sí: la primera condición es la más importante' },
        { clave: 'b', texto: 'No: las tres deben cumplirse' },
      ],
      correcta: 'b',
      valores: { x: 0, y: 2, z: 3 },
      explicacion:
        'Si además subes el yogur a 2, la fibra sigue en 6, pero la grasa da 10 y debe dar 11. Falta ajustar.',
    },
    {
      situacion: 'Con 0, 2 y 3 la grasa da 10: falta 1. La avena agrega 1 g de grasa por porción.',
      pregunta: 'Si agregas 1 de avena, ¿qué debe pasar con la fruta para que la fibra siga en 6?',
      opciones: [
        { clave: 'a', texto: 'Subir a 4' },
        { clave: 'b', texto: 'Quedarse en 3' },
        { clave: 'c', texto: 'Bajar a 2' },
      ],
      correcta: 'c',
      valores: { x: 1, y: 2, z: 2 },
      explicacion:
        'Avena y fruta aportan 2 g de fibra cada una: si una sube, la otra baja. Con $(1,2,2)$ se cumplen las tres.',
    },
  ],
  caso: {
    situacion:
      'Un refrigerio usa $x$ porciones de avena, $y$ de yogur y $z$ de fruta. Debe tener 6 g de fibra, 11 g de grasa y 460 calorías.',
    meta: 'halla las porciones que cumplen las tres condiciones.',
    cumple: ({ x = 0, y = 0, z = 0 }) => x + z === 3 && x + 5 * y === 11 && 100 * x + 120 * y + 60 * z === 460,
    logro: '$(1,2,2)$ cumple las tres: 6 g de fibra, 11 g de grasa y 460 calorías.',
  },
  parametros: [
    {
      clave: 'x',
      nombre: 'Porciones de avena',
      simbolo: '',
      escribir: String,
      minimo: 0,
      maximo: 5,
      paso: 1,
      inicial: 0,
    },
    {
      clave: 'y',
      nombre: 'Porciones de yogur',
      simbolo: '',
      escribir: String,
      minimo: 0,
      maximo: 5,
      paso: 1,
      inicial: 1,
    },
    {
      clave: 'z',
      nombre: 'Porciones de fruta',
      simbolo: '',
      escribir: String,
      minimo: 0,
      maximo: 5,
      paso: 1,
      inicial: 3,
    },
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
