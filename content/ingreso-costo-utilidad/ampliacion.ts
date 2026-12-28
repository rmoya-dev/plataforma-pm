import type { Curiosidad, Glosario, PreguntaBase } from '../tipos.ts';

// Borrador. Pendiente de revisión de la responsable.

export const curiosidad: Curiosidad = {
  pregunta:
    'Un taller cobra S/ 60 por persona. El local y el ponente cuestan S/ 1 200, y el material, S/ 20 por persona. Llegan 25 y entran S/ 1 500. Sin calcular: ¿el centro ganó dinero?',
  opciones: [
    { clave: 'gana', texto: 'Sí, ganó' },
    { clave: 'igual', texto: 'No ganó ni perdió' },
    { clave: 'pierde', texto: 'No, perdió' },
  ],
  correcta: 'pierde',
  revelacion:
    'Perdió S/ 200. Los S/ 1 500 cubren el local y el ponente, pero falta el material: $20\\cdot25=500$. El costo total es $1\\,200+500=1\\,700$ soles. Recién con 30 personas no se pierde.',
};

/** Sin nota y sin XP: sirve para saber qué repasar. */
export const base: readonly PreguntaBase[] = [
  {
    pregunta: 'Un taller cobra S/ 60 a cada uno de sus 20 participantes. ¿Cuántos soles entran?',
    valor: 1200,
    siAcierta: '$60\\cdot20=1\\,200$ soles.',
    siFalla: 'Lo que paga cada persona se multiplica por cuántas son: $60\\cdot20=1\\,200$ soles.',
  },
  {
    pregunta: 'Si $x=10$, ¿cuánto vale $25x+300$?',
    valor: 550,
    siAcierta: 'Primero se multiplica, $25\\cdot10=250$, y después se suma 300.',
    siFalla: 'Escribe 10 en lugar de $x$: $25\\cdot10=250$. Después suma 300: da 550.',
  },
  {
    pregunta: 'En $80x=50x+600$, ¿cuánto vale $x$?',
    valor: 20,
    siAcierta: '$30x=600$ y $600\\div30=20$.',
    siFalla: 'Resta $50x$ en los dos lados: $30x=600$. Después divide entre 30: $x=20$.',
  },
];

export const cierre =
  'Una amiga dice: «vendí S/ 3 000 en mi feria, así que gané S/ 3 000». Explícale en una o dos frases qué le falta revisar.';

export const glosario: Glosario = {
  función:
    'Es una regla que da un solo resultado para cada cantidad. Si cada entrada cuesta S/ 10, a 3 entradas les corresponde S/ 30.',
  ingreso: 'Es todo el dinero que entra por vender o atender, antes de pagar los gastos. No es lo mismo que ganancia.',
  costo: 'Es todo lo que se gasta para vender o atender: la suma del costo fijo y los costos variables.',
  utilidad:
    'Es lo que queda después de pagar todo el costo. Si es positiva, hay ganancia; si es negativa, hay pérdida.',
  'costo fijo':
    'Es el gasto que no depende de cuánto se vende o se atiende. Ejemplo: la licencia anual de un programa.',
  'costo variable': 'Es el gasto que se repite por cada unidad o persona. Ejemplo: las copias de cada expediente.',
  'punto de equilibrio':
    'Es la cantidad con la que no se gana ni se pierde. En la gráfica, es donde se cruzan el ingreso y el costo.',
  'margen por unidad':
    'Es lo que deja cada unidad después de pagar su propio costo variable: precio menos costo variable.',
};
