import type { Curiosidad, Glosario, PreguntaBase } from '../tipos.ts';

// Borrador. Pendiente de revisión de la responsable.

export const curiosidad: Curiosidad = {
  pregunta:
    'Un centro cobra S/ 40 por una charla y asisten 100 personas. Por cada S/ 10 de aumento, dejan de ir 10. Quiere ingresar lo máximo posible. Sin calcular: ¿qué le conviene?',
  opciones: [
    { clave: 'dejar', texto: 'Dejar el precio en S/ 40' },
    { clave: 'subir', texto: 'Subir un poco, pero no demasiado' },
    { clave: 'mucho', texto: 'Subir lo más que pueda' },
  ],
  correcta: 'subir',
  revelacion:
    'A S/ 40 ingresa $40\\cdot100=4\\,000$ soles. A S/ 70 van 70 personas e ingresa $70\\cdot70=4\\,900$. Pero a S/ 100 van 40 y vuelve a $4\\,000$. El mejor precio está en medio, y ahora sabes cómo hallarlo.',
};

/** Sin nota y sin XP: sirve para saber qué repasar. */
export const base: readonly PreguntaBase[] = [
  {
    pregunta: 'Si $x=3$, ¿cuánto vale $x^{2}-6x+5$?',
    valor: -4,
    siAcierta: '$9-18+5=-4$.',
    siFalla: 'Escribe 3 en lugar de $x$: $3^{2}-6\\cdot3+5=9-18+5=-4$.',
  },
  {
    pregunta: 'Si $x=4$, ¿cuánto vale $-x^{2}$?',
    valor: -16,
    siAcierta: 'Primero el cuadrado, 16; después el signo menos.',
    siFalla: 'El signo menos está fuera del cuadrado. Primero $4^{2}=16$ y después el signo: $-16$.',
  },
  {
    pregunta: '¿Cuánto es $-\\dfrac{12}{-2}$?',
    valor: 6,
    siAcierta: 'Hay dos signos menos: el resultado es positivo.',
    siFalla: '$12\\div(-2)=-6$, y el signo menos de adelante lo vuelve positivo: 6.',
  },
];

export const cierre =
  'Un compañero dice que, si algo es bueno, más cantidad siempre será mejor. Respóndele en una o dos frases usando la idea de vértice.';

export const glosario: Glosario = {
  función:
    'Es una regla que da un solo resultado para cada valor de $x$. $f(x)$ se lee «f de x» y es ese resultado. No es una multiplicación.',
  parábola: 'Es la curva en forma de U que dibuja una función cuadrática. Puede abrirse hacia arriba o hacia abajo.',
  vértice:
    'Es el punto más alto o más bajo de la parábola. Se escribe $(h,k)$: $h$ dice dónde ocurre y $k$, cuánto vale.',
  simétrica: 'Una figura es simétrica si se puede doblar por la mitad y las dos partes coinciden.',
  rango: 'Son todos los resultados que puede dar la función. En la gráfica se leen en el eje vertical.',
  modelo:
    'Es una fórmula que imita de forma simplificada algo real. Sirve para estimar, pero no es exacta ni vale siempre.',
};
