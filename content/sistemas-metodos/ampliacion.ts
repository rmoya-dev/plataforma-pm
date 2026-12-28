import type { Curiosidad, Glosario, PreguntaBase } from '../tipos.ts';

// Borrador. Pendiente de revisión de la responsable.

export const curiosidad: Curiosidad = {
  pregunta:
    'Ana pagó S/ 11 por dos cafés y un pan. Beto pagó S/ 7 por un café y un pan, en el mismo lugar. Sin escribir ecuaciones: ¿cuánto cuesta el café?',
  opciones: [
    { clave: 'tres', texto: 'S/ 3' },
    { clave: 'cuatro', texto: 'S/ 4' },
    { clave: 'falta', texto: 'No se puede saber' },
  ],
  correcta: 'cuatro',
  revelacion:
    'La única diferencia entre los dos pedidos es un café, y pagaron $11-7=4$ soles de diferencia. Ya usaste el método de reducción: al restar las dos cuentas, el pan desaparece.',
};

/** Sin nota y sin XP: sirve para saber qué repasar. */
export const base: readonly PreguntaBase[] = [
  {
    pregunta: 'Si $x=4$ y $y=1$, ¿cuánto vale $2x-y$?',
    valor: 7,
    siAcierta: '$2\\cdot4-1=7$.',
    siFalla: 'Escribe 4 en lugar de $x$ y 1 en lugar de $y$: $2\\cdot4-1=7$.',
  },
  {
    pregunta: 'Al multiplicar $x-y=2$ por 3, ¿qué número queda a la derecha?',
    valor: 6,
    siAcierta: 'Se multiplica toda la ecuación: $3x-3y=6$.',
    siFalla: 'Se multiplican todos los términos, también el de la derecha: $3x-3y=6$.',
  },
  {
    pregunta: 'En $4(y+1)+3y=18$, ¿cuánto vale $y$?',
    valor: 2,
    siAcierta: '$7y+4=18$, entonces $7y=14$.',
    siFalla: 'El 4 multiplica a $y$ y también a 1: $4y+4+3y=18$. Entonces $7y=14$ y $y=2$.',
  },
];

export const cierre =
  'Un compañero halló un par que cumple la primera ecuación y dice que ya terminó. Explícale en una o dos frases qué le falta.';

export const glosario: Glosario = {
  sistema:
    'Es un grupo de ecuaciones que se deben cumplir al mismo tiempo. Resolverlo es hallar los valores que cumplen todas.',
  par: 'Son dos números escritos en orden: $(x,y)$. El primero es siempre $x$ y el segundo, $y$.',
  paralelas: 'Son rectas con la misma inclinación que nunca se cruzan, como las dos líneas de un riel.',
  sustitución: 'Es cambiar una letra por la expresión que vale lo mismo.',
  reducción: 'Es sumar o restar las dos ecuaciones para que una letra desaparezca.',
  opuestos: 'Son números con el mismo valor y distinto signo, como 3 y $-3$. Al sumarlos dan cero.',
};
