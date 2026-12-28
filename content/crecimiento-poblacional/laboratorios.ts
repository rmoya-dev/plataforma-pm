import { num } from '../formato.ts';
import { curvaExponencial, type Laboratorio } from '../tipos.ts';

export const tasa: Laboratorio = {
  titulo: 'cambia la tasa',
  contexto: 'Un distrito tiene 1 000 habitantes y crece 5 % cada año. En 10 años tendría unos 1 629.',
  apuestas: [
    {
      situacion: 'La tasa sube de 5 % a 10 %: es el doble.',
      pregunta: '¿Cuántos habitantes tendría en 10 años?',
      opciones: [
        { clave: 'a', texto: 'Unos 2 000' },
        { clave: 'b', texto: 'Unos 2 600' },
        { clave: 'c', texto: 'Unos 5 000' },
      ],
      correcta: 'b',
      valores: { r: 10 },
      explicacion:
        '$1\\,000\\,(1.10)^{10}\\approx2\\,594$. Con 2 000 estarías sumando 100 cada año, sin contar que la población ya creció.',
    },
    {
      situacion: 'Ahora el distrito pierde 10 % cada año.',
      pregunta: '¿Se queda vacío en 10 años?',
      opciones: [
        { clave: 'a', texto: 'Sí: 10 veces 10 % es 100 %' },
        { clave: 'b', texto: 'No: queda más de la tercera parte' },
        { clave: 'c', texto: 'No: queda casi igual' },
      ],
      correcta: 'b',
      valores: { r: -10 },
      explicacion: 'Cada año se va el 10 % de los que quedan. Después de 10 años hay unos 349.',
    },
  ],
  caso: {
    situacion: 'El distrito tiene 1 000 habitantes. Un plan urbano quiere que no pase de 1 500 en 10 años.',
    meta: 'halla la tasa más alta que lo cumple.',
    cumple: ({ r }) => r === 4,
    logro: 'Con 4 % llegaría a 1 480; con 5 %, a 1 629. Un punto de diferencia cambia el plan.',
  },
  parametros: [
    {
      clave: 'r',
      nombre: 'Tasa anual en %',
      simbolo: '',
      escribir: String,
      minimo: -20,
      maximo: 20,
      paso: 1,
      inicial: 5,
    },
  ],
  dibujo: ({ r = 5 }) =>
    curvaExponencial({
      c: 1000,
      b: 1 + r / 100,
      k: 0,
      x: [-1, 15],
      y: [-300, 4000],
      ejes: { x: 'años', y: 'habitantes' },
    }),
  tiradores: ({ r = 5 }) => [
    {
      x: 7,
      y: 1000 * (1 + r / 100) ** 7,
      eje: 'y',
      mover: (_, py) => ({ r: ((Math.max(py, 1) / 1000) ** (1 / 7) - 1) * 100 }),
    },
  ],
  lectura: ({ r = 5 }) => {
    const b = (1 + r / 100).toFixed(2);
    if (r === 0) return 'Base $b=1$: la población no cambia.';
    return `Base $b=1${r > 0 ? '+' : '-'}${Math.abs(r / 100).toFixed(2)}=${b}$. La población ${r > 0 ? 'crece' : 'decrece'}: $N(x)=1\\,000\\,(${b})^{x}$.`;
  },
};

export const proyeccion: Laboratorio = {
  titulo: 'avanza en el tiempo hasta duplicar',
  contexto: 'Una ciudad de 1 000 habitantes crece 2 % cada año. En 10 años tendría unos 1 219.',
  apuestas: [
    {
      situacion: 'Pasan 35 años con la misma tasa de 2 %.',
      pregunta: '¿Cuántos habitantes hay?',
      opciones: [
        { clave: 'a', texto: 'Unos 1 350' },
        { clave: 'b', texto: 'Unos 1 700' },
        { clave: 'c', texto: 'Unos 2 000' },
      ],
      correcta: 'c',
      valores: { x: 35 },
      explicacion: 'Casi se duplica: 1 999.9. Sumando 20 cada año daría 1 700.',
    },
    {
      situacion: 'Pasan otros 35 años: ya son 70.',
      pregunta: '¿Y ahora?',
      opciones: [
        { clave: 'a', texto: 'Unos 3 000' },
        { clave: 'b', texto: 'Unos 4 000' },
        { clave: 'c', texto: 'Unos 6 000' },
      ],
      correcta: 'b',
      valores: { x: 70 },
      explicacion:
        'Se duplica otra vez: de 2 000 a 4 000. Tarda lo mismo en pasar de 1 000 a 2 000 que de 2 000 a 4 000.',
    },
  ],
  caso: {
    situacion: 'La ciudad crece ahora 7 % cada año y quiere saber cuándo necesitará el doble de colegios.',
    meta: 'pon la tasa en 7 % y halla el primer año en que se duplica.',
    cumple: ({ r = 0, x = 0 }) => r === 7 && 1.07 ** x >= 2 && 1.07 ** (x - 1) < 2,
    logro: 'En 11 años ya hay más del doble. La regla del 70 estimaba $70\\div7=10$: es rápida, pero aproximada.',
  },
  parametros: [
    {
      clave: 'r',
      nombre: 'Tasa anual en %',
      simbolo: '',
      escribir: String,
      minimo: 1,
      maximo: 10,
      paso: 1,
      inicial: 2,
    },
    { clave: 'x', nombre: 'Años', simbolo: '', escribir: String, minimo: 0, maximo: 70, paso: 1, inicial: 10 },
  ],
  dibujo: ({ r = 2, x = 10 }) => ({
    trazos: [{ funcion: { tipo: 'exponencial', c: 1000, b: 1 + r / 100, k: 0 } }],
    guias: [{ y: 2000 }],
    puntos: [[x, 1000 * (1 + r / 100) ** x]],
    x: [-4, 72],
    y: [-250, 4000],
    ejes: { x: 'años', y: 'habitantes (la línea punteada es el doble)' },
  }),
  tiradores: ({ r = 2, x = 10 }) => [{ x: x, y: 1000 * (1 + r / 100) ** x, eje: 'x', mover: (px) => ({ x: px }) }],
  lectura: ({ r = 2, x = 10 }) => {
    const n = 1000 * (1 + r / 100) ** x;
    return `A los ${x} años hay $${num(n)}$ habitantes: ${n >= 2000 ? 'ya se duplicó' : 'todavía no se duplica'}. La regla del 70 estima $70\\div${r}\\approx${Math.round(70 / r)}$ años.`;
  },
};

const atendidas = (x: number) => 1000 / (1 + 9 * Math.exp(-0.5 * x));

export const frena: Laboratorio = {
  titulo: 'mira cómo se frena',
  contexto:
    'Un centro de salud mental empieza con 100 pacientes. Por su espacio, solo puede atender a 1 000. En 2 años ya tiene unos 232.',
  apuestas: [
    {
      situacion: 'Entre el año 4 y el año 5 aumentan unos 124 pacientes. Es el momento en que más rápido crece.',
      pregunta: '¿Cuántos aumentan entre el año 9 y el 10?',
      opciones: [
        { clave: 'a', texto: 'Más de 124' },
        { clave: 'b', texto: 'También 124' },
        { clave: 'c', texto: 'Muchos menos: unos 34' },
      ],
      correcta: 'c',
      valores: { x: 10 },
      explicacion: 'En el año 10 hay unos 943 y quedan pocos lugares. Cerca del tope, casi no entra nadie nuevo.',
    },
    {
      situacion: 'Pasan 14 años.',
      pregunta: '¿Superó el tope de 1 000?',
      opciones: [
        { clave: 'a', texto: 'Sí, porque sigue creciendo' },
        { clave: 'b', texto: 'No: está muy cerca, por debajo' },
        { clave: 'c', texto: 'No: empezó a bajar' },
      ],
      correcta: 'b',
      valores: { x: 14 },
      explicacion: 'Hay unos 992. Siempre crece, pero cada vez menos: se acerca al tope sin pasarlo.',
    },
  ],
  caso: {
    situacion: 'La directora quiere abrir otra sede cuando el centro llegue a la mitad de su capacidad.',
    meta: 'halla el primer año con 500 pacientes o más.',
    cumple: ({ x = 0 }) => atendidas(x) >= 500 && atendidas(x - 1) < 500,
    logro: 'En el año 5 hay unos 575. Desde la mitad del tope, la curva empieza a frenarse.',
  },
  parametros: [
    { clave: 'x', nombre: 'Años', simbolo: '', escribir: String, minimo: 0, maximo: 16, paso: 1, inicial: 2 },
  ],
  dibujo: ({ x = 2 }) => ({
    trazos: [{ funcion: { tipo: 'logistica', tope: 1000, a: 9, k: 0.5 } }],
    guias: [{ y: 1000 }],
    nombreGuia: 'Tope',
    puntos: [[x, atendidas(x)]],
    x: [-1.5, 17],
    y: [-130, 1150],
    ejes: { x: 'años', y: 'pacientes' },
  }),
  tiradores: ({ x = 2 }) => [{ x, y: atendidas(x), eje: 'x', mover: (px) => ({ x: px }) }],
  lectura: ({ x = 2 }) =>
    `En el año ${x} hay unos $${num(atendidas(x))}$ pacientes.${x > 0 ? ` En el último año aumentaron $${num(atendidas(x) - atendidas(x - 1))}$.` : ''}`,
};
