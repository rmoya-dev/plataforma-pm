import type { Curiosidad, Glosario, PreguntaBase } from '../tipos.ts';

// Borrador. Pendiente de revisión de la responsable.

export const curiosidad: Curiosidad = {
  pregunta:
    'Si doblas una hoja de papel por la mitad una y otra vez, el grosor se duplica cada vez. Imagina que pudieras doblarla sin límite: ¿cuántos dobleces harían falta para llegar a la Luna?',
  opciones: [
    { clave: 'millon', texto: 'Más de un millón' },
    { clave: 'mil', texto: 'Unos 1 000' },
    { clave: 'cuarenta', texto: 'Unos 42' },
  ],
  correcta: 'cuarenta',
  revelacion:
    'Una hoja mide $0.1$ mm y la Luna está a unos 384 000 km. Hay que preguntar: ¿a qué exponente elevo 2 para llegar a ese número? La respuesta es 42. Esa pregunta tiene nombre: logaritmo.',
};

/** Sin nota y sin XP: sirve para saber qué repasar. */
export const base: readonly PreguntaBase[] = [
  {
    pregunta: '¿A qué exponente hay que elevar 2 para obtener 8?',
    valor: 3,
    siAcierta: '$2^{3}=2\\cdot2\\cdot2=8$.',
    siFalla: 'Multiplica 2 hasta llegar: 2, 4, 8. Son tres veces: $2^{3}=8$. No es $8\\div2$.',
  },
  {
    pregunta: 'Si $4\\cdot(y-3)=20$, ¿cuánto vale $y$?',
    valor: 8,
    siAcierta: 'Primero divide entre 4 y después suma 3.',
    siFalla: 'El 4 multiplica a todo el paréntesis: $y-3=5$. Entonces $y=8$.',
  },
  {
    pregunta: '¿Cuánto vale $10^{3}$?',
    valor: 1000,
    siAcierta: '$10\\cdot10\\cdot10=1\\,000$.',
    siFalla: 'Es 10 multiplicado tres veces: $10\\cdot10\\cdot10=1\\,000$. No es 30.',
  },
];

export const cierre =
  'Sin usar la palabra «logaritmo», explícale a alguien en una o dos frases qué pregunta responde $\\log_2(32)$ y cuál es la respuesta.';

export const glosario: Glosario = {
  logaritmo: 'Es el exponente que hace falta. $\\log_2(8)$ pregunta: ¿a qué exponente elevo 2 para obtener 8?',
  base: 'Es el número que se eleva. En $\\log_2(8)$ la base es 2, la misma que en $2^{3}=8$.',
  'logaritmo natural': 'Es el que tiene como base el número $e$. Se escribe $\\ln$ y tiene su propia tecla.',
  dominio: 'Son los valores de $x$ que la función acepta.',
  'asíntota vertical': 'Es una recta vertical a la que la curva se acerca sin tocarla.',
  despejar: 'Es dejar sola a la incógnita, deshaciendo una operación a la vez.',
};
