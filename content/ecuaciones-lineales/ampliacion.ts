import type { Curiosidad, Glosario } from '../tipos.ts';

// Borrador. Pendiente de revisión de la responsable.

export const curiosidad: Curiosidad = {
  pregunta:
    'Unos honorarios de S/ 1 000 suben $20\\,\\%$. Al mes siguiente bajan $20\\,\\%$. ¿Cuánto se cobra al final?',
  opciones: [
    { clave: 'igual', texto: 'S/ 1 000, igual que al inicio' },
    { clave: 'menos', texto: 'Menos de S/ 1 000' },
    { clave: 'mas', texto: 'Más de S/ 1 000' },
  ],
  correcta: 'menos',
  revelacion:
    'Se cobran S/ 960. La subida se calcula sobre 1 000 y da $1\\,000\\cdot1.20=1\\,200$. La rebaja se calcula sobre 1 200, que es una cantidad mayor: $1\\,200\\cdot0.80=960$. Por eso siempre conviene preguntar: ¿porcentaje de qué?',
};

export const glosario: Glosario = {
  incógnita:
    'Es el dato que todavía no conoces. Se guarda su lugar con una letra, casi siempre $x$. Ejemplo: «trabajó $x$ horas».',
  ecuación:
    'Es una igualdad que tiene una incógnita. Resolverla es hallar el valor que la hace verdadera. Ejemplo: en $x+2=5$, ese valor es 3.',
  término:
    'Cada parte de una expresión separada por un signo más o menos. En $4x-3$ hay dos términos: $4x$ y $3$, que se resta.',
  coeficiente: 'Es el número que multiplica a la incógnita. En $7x$, el coeficiente es 7.',
  'monto fijo':
    'Es lo que se paga una sola vez, sin importar cuánto dure el trabajo. Ejemplo: la apertura de un expediente.',
  perímetro: 'Es la medida de la vuelta completa a una figura: la suma de todos sus lados.',
  'valor sin impuesto':
    'Es el precio antes de agregar el impuesto. El porcentaje del impuesto se calcula sobre esta cantidad, no sobre el total.',
  'depreciación lineal':
    'Es una forma de estimar cuánto vale un bien usado. Supone que pierde la misma cantidad de valor cada año.',
  'vida útil': 'Es el número de años que se espera usar un bien. Al terminar, su valor contable es cero.',
};
