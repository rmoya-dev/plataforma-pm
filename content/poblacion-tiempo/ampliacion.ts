import type { Curiosidad, Glosario, PreguntaBase } from '../tipos.ts';

// Borrador. Pendiente de revisión de la responsable.

export const curiosidad: Curiosidad = {
  pregunta:
    'Una cadena de noticias falsas se duplica cada hora. Tardó 10 horas en llegar a 1 000 personas. Si todo sigue igual, ¿cuánto más tardará en llegar a un millón?',
  opciones: [
    { clave: 'miles', texto: 'Unas 10 000 horas' },
    { clave: 'cien', texto: 'Unas 100 horas' },
    { clave: 'diez', texto: 'Otras 10 horas' },
  ],
  correcta: 'diez',
  revelacion:
    'Otras 10 horas. Duplicarse 10 veces es multiplicar por 1 024, casi 1 000. Así pasa de 1 a 1 000 y de 1 000 a un millón en el mismo tiempo. Por eso, frente a un rumor, cada hora cuenta.',
};

/** Sin nota y sin XP: sirve para saber qué repasar. */
export const base: readonly PreguntaBase[] = [
  {
    pregunta: 'Si $5\\cdot2^{x}=80$, ¿cuánto vale $2^{x}$?',
    valor: 16,
    siAcierta: 'El 5 multiplica: se divide. $80\\div5=16$.',
    siFalla: 'El 5 multiplica a la potencia. Divide: $80\\div5=16$.',
  },
  {
    pregunta: 'Si $e^{x}=1$, ¿cuánto vale $x$?',
    valor: 0,
    siAcierta: 'Toda potencia con exponente 0 vale 1: $\\ln(1)=0$.',
    siFalla: '¿A qué exponente se eleva un número para obtener 1? A 0. Por eso $\\ln(1)=0$.',
  },
  {
    pregunta: 'Una población pierde 4 % cada año. ¿Qué porcentaje queda después de un año?',
    valor: 96,
    siAcierta: 'Queda el 96 %: se multiplica por $0.96$.',
    siFalla: 'Si se va el 4 %, queda $100-4=96$. El factor es $0.96$.',
  },
];

export const cierre =
  'Alguien calculó cuándo una población bajará a la mitad y obtuvo «$-12$ años». Explícale en una o dos frases qué pudo pasar y cómo comprobarlo.';

export const glosario: Glosario = {
  'población inicial': 'Es la cantidad que hay al empezar a contar, cuando $x=0$. Se escribe $N_0$.',
  factor: 'Es el número por el que se multiplica en cada periodo. Mayor que 1, crece; menor que 1, baja.',
  logaritmo: 'Es el exponente que hace falta. Sirve para bajar una incógnita que está en el exponente.',
  'logaritmo natural': 'Es el logaritmo de base $e$. Se escribe $\\ln$, y $\\ln(e)=1$.',
  tope: 'Es la cantidad que la población no puede superar por falta de espacio o recursos.',
  denominador: 'Es la parte de abajo de una fracción.',
};
