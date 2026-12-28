import type { Curiosidad, Glosario, PreguntaBase } from '../tipos.ts';

// Borrador. Pendiente de revisión de la responsable.

export const curiosidad: Curiosidad = {
  pregunta:
    'Dejas S/ 1 000 al 10 % anual durante 50 años y no tocas la cuenta. Si el banco pagara solo sobre los S/ 1 000, tendrías S/ 6 000. ¿Y si paga también sobre los intereses que vas ganando?',
  opciones: [
    { clave: 'siete', texto: 'Unos S/ 7 000' },
    { clave: 'veinte', texto: 'Unos S/ 20 000' },
    { clave: 'cien', texto: 'Más de S/ 100 000' },
  ],
  correcta: 'cien',
  revelacion:
    'Tendrías unos S/ 117 391. No hay truco: cada año el 10 % se calcula sobre un poco más. Lo mismo le ocurre a quien debe y no paga: por eso conviene leer un contrato de préstamo antes de firmarlo.',
};

/** Sin nota y sin XP: sirve para saber qué repasar. */
export const base: readonly PreguntaBase[] = [
  {
    pregunta: '¿Cuántos trimestres hay en 3 años?',
    valor: 12,
    siAcierta: 'Un año tiene 4 trimestres: $4\\cdot3=12$.',
    siFalla: 'Un trimestre son 3 meses. En un año caben $12\\div3=4$, y en 3 años, 12.',
  },
  {
    pregunta: 'Una deuda de S/ 1 000 crece 6 % en un año. ¿Cuántos soles debes al final?',
    valor: 1060,
    siAcierta: '$1\\,000\\cdot1.06=1\\,060$.',
    siFalla: 'El 6 % de 1 000 es 60. Se agrega a lo que ya debías: 1 060.',
  },
  {
    pregunta: 'Escribe 7 % en decimal.',
    valor: 0.07,
    siAcierta: '$7\\div100=0.07$.',
    siFalla: 'Divide entre 100: $7\\div100=0.07$. Con $0.7$ sería el 70 %.',
  },
];

export const cierre =
  'Un familiar te muestra dos préstamos con la misma tasa anual: uno capitaliza cada mes y el otro, cada año. Dile en una o dos frases cuál le cuesta más y por qué.';

export const glosario: Glosario = {
  capital: 'Es el dinero que pones o que te prestan al inicio. Se escribe $C$.',
  monto: 'Es el dinero que hay al final: el capital más los intereses. Se escribe $M$.',
  interés: 'Es lo que se paga por usar un dinero durante un tiempo. Es la resta $M-C$.',
  capitalizar: 'Es sumar los intereses al capital. Desde ese momento, también ganan intereses.',
  'tasa anual': 'Es el porcentaje que se paga por un año completo.',
  'valor presente': 'Es lo que debes depositar hoy para tener cierta cantidad en el futuro.',
};
