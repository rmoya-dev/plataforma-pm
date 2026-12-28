import type { Curiosidad, Glosario, PreguntaBase } from '../tipos.ts';

// Borrador. Pendiente de revisión de la responsable.

export const curiosidad: Curiosidad = {
  pregunta:
    'Un consultorio tiene una sala cuadrada de 4 m por lado. En la sala nueva, cada lado medirá el doble. Sin calcular: ¿cuánto piso nuevo hay que comprar?',
  opciones: [
    { clave: 'doble', texto: 'El doble que en la sala actual' },
    { clave: 'triple', texto: 'El triple que en la sala actual' },
    { clave: 'cuatro', texto: 'Cuatro veces el de la sala actual' },
  ],
  correcta: 'cuatro',
  revelacion:
    'La sala actual tiene $4\\cdot4=16$ m² y la nueva, $8\\cdot8=64$ m²: cuatro veces más. Al duplicar el lado, el área se multiplica por $2^{2}=4$. Por eso, cuando la incógnita está al cuadrado, los cambios sorprenden.',
};

/** Sin nota y sin XP: sirve para saber qué repasar. */
export const base: readonly PreguntaBase[] = [
  {
    pregunta: '¿Cuánto es $(-5)^{2}$?',
    valor: 25,
    siAcierta: 'Menos por menos da más: $(-5)\\cdot(-5)=25$.',
    siFalla: 'Es $(-5)\\cdot(-5)$. Menos por menos da más: el resultado es 25.',
  },
  {
    pregunta: '¿Cuánto es $\\sqrt{49}$?',
    valor: 7,
    siAcierta: 'Porque $7\\cdot7=49$.',
    siFalla: 'Busca el número positivo que multiplicado por sí mismo da 49. Es 7, porque $7\\cdot7=49$.',
  },
  {
    pregunta: '¿Cuánto es $-4\\cdot2\\cdot(-3)$?',
    valor: 24,
    siAcierta: 'Hay dos signos menos, así que el resultado es positivo: 24.',
    siFalla: 'Primero $-4\\cdot2=-8$. Después $-8\\cdot(-3)=24$: menos por menos da más.',
  },
];

export const cierre =
  'Un compañero resolvió una ecuación cuadrática y obtuvo $x=6$ y $x=-8$. Explícale en una o dos frases cómo saber cuál sirve para responder el problema.';

export const glosario: Glosario = {
  'ecuación cuadrática':
    'Es una ecuación en la que la mayor potencia de la incógnita es 2. Ejemplo: $x^{2}-9=0$. También se llama ecuación de segundo grado.',
  parábola: 'Es la curva en forma de U que dibuja una función cuadrática. Puede abrirse hacia arriba o hacia abajo.',
  coeficientes:
    'Son los números que acompañan a cada parte de la ecuación ordenada: $a$ va con $x^{2}$, $b$ va con $x$, y $c$ va solo. Cada uno incluye su signo.',
  discriminante:
    'Es el número $b^{2}-4ac$. Se escribe $\\Delta$ y se lee «delta». Su signo dice cuántas soluciones reales hay.',
  factorizar: 'Es escribir una expresión como una multiplicación. Ejemplo: $x^{2}-9$ es lo mismo que $(x-3)(x+3)$.',
  utilidad: 'Es el dinero que queda después de pagar todos los gastos. La estudiarás con detalle en el tema 3.',
};
