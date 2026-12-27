import type { Curiosidad, Glosario, PreguntaBase } from '../tipos.ts';

// Borrador. Pendiente de revisión de la responsable.

export const curiosidad: Curiosidad = {
  pregunta:
    'Una abogada cobra S/ 90 por hora. Otra cobra S/ 50 por hora, más S/ 200 por abrir el caso. Tu caso tomará 3 horas. Sin calcular: ¿cuál te cuesta menos?',
  opciones: [
    { clave: 'hora', texto: 'La de S/ 90 por hora' },
    { clave: 'fijo', texto: 'La de S/ 50 por hora' },
    { clave: 'igual', texto: 'Cuestan lo mismo' },
  ],
  correcta: 'hora',
  revelacion:
    'Por 3 horas cobra $90\\cdot3=270$ soles; la otra, $200+50\\cdot3=350$. ¿Con cuántas horas cuestan lo mismo? Ahora puedes hallarlo: $90x=200+50x$, entonces $40x=200$ y $x=5$ horas. Si el caso toma más de 5, conviene la otra.',
};

/** Sin nota y sin XP: sirve para saber qué repasar. */
export const base: readonly PreguntaBase[] = [
  {
    pregunta: '¿Cuánto es $8-15$?',
    valor: -7,
    siAcierta: 'Tienes 8 y debes 15: todavía debes 7.',
    siFalla: 'Tienes 8 y debes 15: todavía debes 7. Por eso el resultado es negativo: $-7$.',
  },
  {
    pregunta: '¿Cómo se escribe 18 % en decimal?',
    valor: 0.18,
    siAcierta: 'Se divide entre 100: $18\\div100=0.18$.',
    siFalla: 'Divide entre 100: $18\\div100=0.18$.',
  },
  {
    pregunta: '¿Cuánto es $200+90\\cdot3$?',
    valor: 470,
    siAcierta: 'Primero se multiplica, $90\\cdot3=270$, y después se suma: $200+270=470$.',
    siFalla: 'Primero multiplica: $90\\cdot3=270$. Después suma: $200+270=470$.',
  },
];

export const cierre =
  'Un compañero no entiende cómo dejar sola la $x$. Explícale en una o dos frases qué haces primero y por qué.';

export const glosario: Glosario = {
  incógnita:
    'Es el dato que todavía no conoces. Se guarda su lugar con una letra, casi siempre $x$. Ejemplo: «trabajó $x$ horas».',
  ecuación:
    'Es una igualdad que tiene una incógnita. Resolverla es hallar el valor que la hace verdadera. Ejemplo: en $x+2=5$, ese valor es 3.',
  'ecuación lineal':
    'Es una ecuación en la que la incógnita no tiene potencias ni está en un denominador. $3x+2=14$ es lineal; $x^{2}=9$ no lo es.',
  término:
    'Cada parte de una expresión separada por un signo más o menos. En $4x-3$ hay dos términos: $4x$ y 3, que se resta.',
  coeficiente: 'Es el número que multiplica a la incógnita. En $7x$, el coeficiente es 7.',
  'monto fijo':
    'Es lo que se paga una sola vez, sin importar cuánto dure el trabajo. Ejemplo: la apertura de un expediente.',
  perímetro: 'Es la medida de la vuelta completa a una figura: la suma de todos sus lados.',
  'valor sin impuesto':
    'Es el precio antes de agregar el impuesto. El porcentaje del impuesto se calcula sobre esta cantidad, no sobre el total.',
  'depreciación lineal':
    'Es una forma de estimar cuánto vale un bien usado. Supone que pierde la misma cantidad de valor cada año.',
  'vida útil': 'Es el número de años que se espera usar un bien. Al terminar, su valor contable es cero.',
};
