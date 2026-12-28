import type { Curiosidad, Glosario, PreguntaBase } from '../tipos.ts';

// Borrador. Pendiente de revisión de la responsable.

export const curiosidad: Curiosidad = {
  pregunta:
    'Una planta flotante duplica cada día la parte del lago que cubre. Tarda 30 días en cubrirlo todo. Sin calcular: ¿qué día cubría la mitad?',
  opciones: [
    { clave: 'quince', texto: 'El día 15' },
    { clave: 'veinte', texto: 'El día 20' },
    { clave: 'veintinueve', texto: 'El día 29' },
  ],
  correcta: 'veintinueve',
  revelacion:
    'El día 29: al duplicarse una vez más, llegó a todo el lago. El día 25 cubría apenas el 3 %, y casi nadie lo habría notado. Por eso una población que crece así se atiende antes de que el problema se vea.',
};

/** Sin nota y sin XP: sirve para saber qué repasar. */
export const base: readonly PreguntaBase[] = [
  {
    pregunta: '¿Cuánto es el 5 % de 200?',
    valor: 10,
    siAcierta: '$0.05\\cdot200=10$.',
    siFalla: 'Escribe 5 % en decimal, $0.05$, y multiplica: $0.05\\cdot200=10$.',
  },
  {
    pregunta: 'Una clínica tenía 200 pacientes y aumentaron 5 %. ¿Cuántos tiene ahora?',
    valor: 210,
    siAcierta: 'Se conservan los 200 y se agregan 10. Es lo mismo que $200\\cdot1.05$.',
    siFalla: 'El 5 % de 200 es 10. Se agregan a los que ya había: $200+10=210$.',
  },
  {
    pregunta: 'Si $N\\cdot4=1\\,200$, ¿cuánto vale $N$?',
    valor: 300,
    siAcierta: '$1\\,200\\div4=300$.',
    siFalla: 'El 4 multiplica: para quitarlo, divide. $1\\,200\\div4=300$.',
  },
];

export const cierre =
  'Un regidor dice: «crecemos 2 % al año, así que en 50 años seremos el doble exacto». Explícale en una o dos frases por qué se queda corto.';

export const glosario: Glosario = {
  'población inicial': 'Es la cantidad que hay al empezar a contar, cuando $x=0$. Se escribe $N_0$.',
  tasa: 'Es el porcentaje en que cambia en cada periodo: 2 % al año, por ejemplo.',
  factor: 'Es el número por el que se multiplica en cada periodo. Crecer 2 % es multiplicar por $1.02$.',
  periodo: 'Es el tiempo que tarda en aplicarse la tasa una vez: un año, un mes, un trimestre.',
  'modelo logístico': 'Es un modelo que crece rápido al inicio y después se frena al acercarse a un tope.',
  'capacidad de carga': 'Es el tope: lo máximo que un lugar puede sostener con sus recursos.',
};
