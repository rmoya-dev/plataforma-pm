import type { Curiosidad, Glosario, PreguntaBase } from '../tipos.ts';

// Borrador. Pendiente de revisión de la responsable.

export const curiosidad: Curiosidad = {
  pregunta:
    'Un banco imaginario paga 100 % anual por S/ 1. Si capitaliza una vez, terminas con S/ 2. Si capitaliza dos veces, con S/ 2.25. ¿Y si capitaliza cada segundo del año?',
  opciones: [
    { clave: 'infinito', texto: 'Millones de soles' },
    { clave: 'cien', texto: 'Unos S/ 100' },
    { clave: 'e', texto: 'Menos de S/ 3' },
  ],
  correcta: 'e',
  revelacion:
    'Con capitalización mensual son S/ 2.61; diaria, S/ 2.71; cada segundo, S/ 2.72. Nunca pasa de $2.71828\\ldots$ Ese tope es el número $e$, que ya usaste en las gráficas exponenciales.',
};

/** Sin nota y sin XP: sirve para saber qué repasar. */
export const base: readonly PreguntaBase[] = [
  {
    pregunta: 'Si la tasa es 5 % anual y pasan 4 años, ¿cuánto vale $r\\cdot t$, con la tasa en decimal?',
    valor: 0.2,
    siAcierta: '$0.05\\cdot4=0.2$.',
    siFalla: 'Primero escribe la tasa en decimal: $0.05$. Después, $0.05\\cdot4=0.2$.',
  },
  {
    pregunta: '¿Cuánto vale $e^{0}$?',
    valor: 1,
    siAcierta: 'Como toda potencia con exponente cero, vale 1.',
    siFalla: '$e$ es un número, $2.718\\ldots$, y cualquier número así elevado a cero da 1.',
  },
  {
    pregunta: 'Un banco paga 12 % anual y capitaliza cada mes. ¿Qué porcentaje paga cada mes?',
    valor: 1,
    siAcierta: '$12\\div12=1$: cada mes paga 1 %.',
    siFalla: 'La tasa anual se reparte entre las 12 capitalizaciones: $12\\div12=1$.',
  },
];

export const cierre =
  'Una publicidad dice: «Capitalización continua: ganancias ilimitadas». Explica en una o dos frases qué parte es cierta y cuál no.';

export const glosario: Glosario = {
  capitalizar: 'Es sumar los intereses al capital para que también ganen intereses.',
  'interés continuo':
    'Es el resultado de capitalizar a cada instante. Da el mayor monto posible con esa tasa y ese plazo.',
  techo: 'Es la cantidad a la que el monto se acerca, sin pasarla, cuando se capitaliza más y más seguido.',
  'número e':
    'Es un número fijo: $e\\approx2.71828$. Aparece al capitalizar a cada instante. En la calculadora está en la tecla $e^{x}$.',
  'valor presente': 'Es lo que debes depositar hoy para tener cierta cantidad en el futuro.',
  'tasa efectiva anual':
    'Es el porcentaje que de verdad se gana o se paga en un año, contando todas las capitalizaciones. Se abrevia TEA.',
};
