import type { Curiosidad, Glosario, PreguntaBase } from '../tipos.ts';

// Borrador. Pendiente de revisión de la responsable.

export const curiosidad: Curiosidad = {
  pregunta:
    'Dos personas invierten a la misma tasa. Una pone S/ 100 y la otra, un millón. ¿Quién duplica antes su dinero?',
  opciones: [
    { clave: 'millon', texto: 'Quien puso un millón' },
    { clave: 'cien', texto: 'Quien puso S/ 100' },
    { clave: 'igual', texto: 'Las dos a la vez' },
  ],
  correcta: 'igual',
  revelacion:
    'Las dos tardan lo mismo. Duplicar es multiplicar por 2, y eso depende de la tasa, no de cuánto pusiste. Con 7 % anual son unos 10 años para cualquiera. Lo que sí cambia es cuántos soles gana cada una.',
};

/** Sin nota y sin XP: sirve para saber qué repasar. */
export const base: readonly PreguntaBase[] = [
  {
    pregunta: 'Si pones S/ 4 000 y quieres llegar a S/ 6 000, ¿por cuánto debe multiplicarse tu dinero?',
    valor: 1.5,
    siAcierta: '$6\\,000\\div4\\,000=1.5$.',
    siFalla: 'Divide la meta entre lo que tienes: $6\\,000\\div4\\,000=1.5$.',
  },
  {
    pregunta: 'Un cálculo da 24 trimestres. ¿Cuántos años son?',
    valor: 6,
    siAcierta: 'Un año tiene 4 trimestres: $24\\div4=6$.',
    siFalla: 'Un año tiene 4 trimestres. Divide: $24\\div4=6$.',
  },
  {
    pregunta: 'En $2^{x}=32$, ¿cuánto vale $x$?',
    valor: 5,
    siAcierta: '$2^{5}=32$. Ese exponente es $\\log_2(32)$.',
    siFalla: 'Multiplica 2 hasta llegar: 2, 4, 8, 16, 32. Son cinco veces.',
  },
];

export const cierre =
  'Alguien te dice: «si pongo el doble de dinero, duplico en la mitad del tiempo». Explícale en una o dos frases por qué no es así.';

export const glosario: Glosario = {
  capital: 'Es el dinero que se pone al inicio. Se escribe $C$.',
  monto: 'Es el dinero que se quiere tener al final. Se escribe $M$.',
  periodo: 'Es el tiempo entre una capitalización y la siguiente: un mes, un trimestre, un año.',
  'tasa por periodo': 'Es la parte de la tasa anual que se paga en cada periodo. Se escribe $i$.',
  logaritmo: 'Es el exponente que hace falta. Sirve para bajar una incógnita que está en el exponente.',
};
