import type { Curiosidad, Glosario, PreguntaBase } from '../tipos.ts';

// Borrador. Pendiente de revisión de la responsable.

export const curiosidad: Curiosidad = {
  pregunta:
    'Un expediente y su copia cuestan juntos S/ 11. El expediente cuesta S/ 10 más que la copia. Responde rápido: ¿cuánto cuesta la copia?',
  opciones: [
    { clave: 'uno', texto: 'S/ 1' },
    { clave: 'medio', texto: 'S/ 0.50' },
    { clave: 'dos', texto: 'S/ 2' },
  ],
  correcta: 'medio',
  revelacion:
    'Casi todos responden S/ 1. Pero así el expediente costaría S/ 11 y juntos sumarían 12. Con dos ecuaciones no hay trampa: $x+y=11$ y $x=y+10$ dan $2y=1$, entonces $y=0.50$. En psicología se usa una pregunta parecida para estudiar cómo decidimos con prisa.',
};

/** Sin nota y sin XP: sirve para saber qué repasar. */
export const base: readonly PreguntaBase[] = [
  {
    pregunta: 'El triple de una cantidad es 15. ¿Cuál es la cantidad?',
    valor: 5,
    siAcierta: '$15\\div3=5$.',
    siFalla: 'Si tres veces la cantidad es 15, divide: $15\\div3=5$.',
  },
  {
    pregunta: '¿Cuántos litros de alcohol puro hay en 12 litros al $30\\,\\%$? Usa 1 decimal.',
    valor: 3.6,
    siAcierta: '$0.30\\cdot12=3.6$ litros.',
    siFalla: 'El $30\\,\\%$ de 12 es $0.30\\cdot12=3.6$ litros.',
  },
  {
    pregunta: 'En $3y+y=20$, ¿cuánto vale $y$?',
    valor: 5,
    siAcierta: '$4y=20$.',
    siFalla: '$3y+y$ son 4 veces $y$: $4y=20$, entonces $y=5$.',
  },
];

export const cierre =
  'Inventa un problema corto, de tu carrera, que necesite dos incógnitas. Escribe qué significa cada una.';

export const glosario: Glosario = {
  planteo: 'Es pasar un problema de palabras a ecuaciones.',
  condición: 'Es un dato del problema que se debe cumplir. Cada condición se convierte en una ecuación.',
  concentración:
    'Es qué parte de una mezcla es la sustancia pura. Al $30\\,\\%$, de cada 100 litros hay 30 de la sustancia.',
};
