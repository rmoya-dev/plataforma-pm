import type { Curiosidad, Glosario, PreguntaBase } from '../tipos.ts';

// Borrador. Pendiente de revisión de la responsable.

export const curiosidad: Curiosidad = {
  pregunta:
    'Te ofrecen dos premios. Uno: S/ 100 000 hoy. Otro: 1 céntimo hoy, 2 mañana, 4 pasado mañana, y así, duplicando cada día. Sin calcular: ¿cuánto recibes solo el día 30 con el segundo?',
  opciones: [
    { clave: 'poco', texto: 'Unos S/ 5' },
    { clave: 'medio', texto: 'Unos S/ 5 000' },
    { clave: 'mucho', texto: 'Más de S/ 5 000 000' },
  ],
  correcta: 'mucho',
  revelacion:
    'El día 30 recibes $2^{29}$ céntimos: más de 5 millones de soles. Durante dos semanas parece una burla: el día 15 recibes apenas S/ 163.84. Así crece lo que se multiplica: lento al inicio y enorme después.',
};

/** Sin nota y sin XP: sirve para saber qué repasar. */
export const base: readonly PreguntaBase[] = [
  {
    pregunta: '¿Cuánto vale $2^{5}$?',
    valor: 32,
    siAcierta: '$2\\cdot2\\cdot2\\cdot2\\cdot2=32$.',
    siFalla: 'Es 2 multiplicado cinco veces: $2\\cdot2\\cdot2\\cdot2\\cdot2=32$. No es $2\\cdot5$.',
  },
  {
    pregunta: '¿Cuánto vale $7^{0}$?',
    valor: 1,
    siAcierta: 'Todo número distinto de cero elevado a 0 da 1.',
    siFalla: 'Baja de a uno: $7^{2}=49$, $7^{1}=7$. Cada vez se divide entre 7, así que $7^{0}=1$.',
  },
  {
    pregunta: 'Si te queda el 80 % de S/ 50, ¿cuántos soles son?',
    valor: 40,
    siAcierta: '$0.80\\cdot50=40$.',
    siFalla: 'Escribe 80 % como $0.80$ y multiplica: $0.80\\cdot50=40$.',
  },
];

export const cierre =
  'En un caso se habla de «cierta cantidad que cada mes es el 90 % de la anterior». Explica en una o dos frases si crece o decrece, y si alguna vez llega a cero.';

export const glosario: Glosario = {
  'función exponencial':
    'Es una función en la que la variable está en el exponente, como $2^{x}$. Cada paso multiplica por lo mismo.',
  base: 'Es el número que se multiplica por sí mismo. En $1.03^{x}$, la base es $1.03$.',
  asíntota: 'Es una recta a la que la curva se acerca cada vez más, sin tocarla.',
  dominio: 'Son los valores que puede tomar $x$. En una exponencial, cualquier número.',
  rango: 'Son los valores que puede dar la función: las alturas por donde pasa la curva.',
  'número e':
    'Es un número fijo, como $\\pi$: $e\\approx2.718$. Se usa como base cuando algo cambia a cada instante. En la calculadora está en la tecla $e^{x}$.',
};
