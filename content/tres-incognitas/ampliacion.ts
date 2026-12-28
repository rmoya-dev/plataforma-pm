import type { Curiosidad, Glosario, PreguntaBase } from '../tipos.ts';

// Borrador. Pendiente de revisión de la responsable.

export const curiosidad: Curiosidad = {
  pregunta:
    'Tres amigos pagaron una cena. Ana y Beto juntos pusieron S/ 50. Beto y Carla, S/ 70. Ana y Carla, S/ 60. Sin escribir nada: ¿cuánto costó la cena?',
  opciones: [
    { clave: 'ciento-ochenta', texto: 'S/ 180' },
    { clave: 'noventa', texto: 'S/ 90' },
    { clave: 'sesenta', texto: 'S/ 60' },
  ],
  correcta: 'noventa',
  revelacion:
    'Al sumar los tres datos, $50+70+60=180$, cada persona se cuenta dos veces. La cena costó la mitad: 90 soles. Desde ahí sale cada uno: Carla puso $90-50=40$, Ana $90-70=20$ y Beto $90-60=30$.',
};

/** Sin nota y sin XP: sirve para saber qué repasar. */
export const base: readonly PreguntaBase[] = [
  {
    pregunta: 'Si $x=2$, $y=1$ y $z=3$, ¿cuánto vale $x+4y-z$?',
    valor: 3,
    siAcierta: '$2+4-3=3$.',
    siFalla: 'Escribe cada número en su lugar: $2+4\\cdot1-3=3$.',
  },
  {
    pregunta: 'Si $x+2y=100$ y $y=40$, ¿cuánto vale $x$?',
    valor: 20,
    siAcierta: '$100-80=20$.',
    siFalla: 'Escribe 40 en lugar de $y$: $x+80=100$, entonces $x=20$.',
  },
  {
    pregunta: 'Al multiplicar $x+y+z=6$ por $-2$, ¿qué número queda a la derecha?',
    valor: -12,
    siAcierta: 'Se multiplican todos los términos: $6\\cdot(-2)=-12$.',
    siFalla: 'También se multiplica el número de la derecha: $6\\cdot(-2)=-12$.',
  },
];

export const cierre =
  'Un compañero tiene tres incógnitas y solo dos ecuaciones. Explícale en una o dos frases por qué no puede hallar una única respuesta.';

export const glosario: Glosario = {
  sistema:
    'Es un grupo de ecuaciones que se deben cumplir al mismo tiempo. Resolverlo es hallar los valores que cumplen todas.',
  terna: 'Son tres números escritos en orden: $(x,y,z)$.',
  condición: 'Es un dato del problema que se debe cumplir. Cada condición se convierte en una ecuación.',
  eliminar: 'Es sumar ecuaciones para que una letra desaparezca. A veces hay que multiplicar antes una de ellas.',
  'forma escalonada':
    'Es un sistema ordenado como una escalera: la última ecuación tiene una sola letra; la de arriba, dos; la primera, tres.',
};
