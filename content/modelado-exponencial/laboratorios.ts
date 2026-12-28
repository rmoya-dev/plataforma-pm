import { curvaExponencial, type Laboratorio, type Tirador, type Valores } from '../tipos.ts';

const BASE = { clave: 'a', nombre: 'Base', simbolo: 'a', minimo: 0.2, maximo: 3, paso: 0.05, inicial: 2, decimales: 2 };

function formula({ a = 2, k = 0 }: Valores): string {
  const suma = k === 0 ? '' : `${k > 0 ? '+' : '-'}\\htmlClass{valor-k}{${Math.abs(k)}}`;
  return `f(x)=\\htmlClass{valor-base}{${a.toFixed(2)}}^{x}${suma}`;
}

function lectura({ a = 2, k = 0 }: Valores, conK: boolean): string {
  if (a === 1) return 'Queda una recta horizontal. Ya no es una exponencial.';
  const rango = conK ? `, rango $(${k},+\\infty)$` : '';
  return `La función ${a > 1 ? 'crece' : 'decrece'}. Asíntota $y=${k}$${rango}.`;
}

// El punto está en x = 1, donde la altura sobre la asíntota es justo la base.
const moverBase = ({ a = 2, k = 0 }: Valores): Tirador => ({
  x: 1,
  y: a + k,
  eje: 'y',
  mover: (_, py) => ({ a: py - k }),
});

export const laBase: Laboratorio = {
  titulo: 'mueve la base',
  contexto: 'La curva es $f(x)=2^{x}$: en cada paso se multiplica por 2. En $x=0$ vale 1 y en $x=1$ vale 2.',
  apuestas: [
    {
      situacion: 'La base baja de 2 a $0.5$: en cada paso queda la mitad.',
      pregunta: '¿Cómo queda la curva?',
      opciones: [
        { clave: 'a', texto: 'Sigue subiendo, pero más despacio' },
        { clave: 'b', texto: 'Ahora baja' },
        { clave: 'c', texto: 'Queda por debajo del eje' },
      ],
      correcta: 'b',
      valores: { a: 0.5 },
      explicacion: 'Multiplicar por $0.5$ achica: 1, $0.5$, $0.25$… Baja, pero siempre es positiva.',
    },
    {
      situacion: 'Ahora la base sube de 2 a $2.5$.',
      pregunta: '¿Qué pasa con la altura en $x=0$?',
      opciones: [
        { clave: 'a', texto: 'Sube a $2.5$' },
        { clave: 'b', texto: 'Baja' },
        { clave: 'c', texto: 'No cambia' },
      ],
      correcta: 'c',
      valores: { a: 2.5 },
      explicacion: 'En $x=0$ todavía no se multiplicó nada. Lo que cambia es la altura en $x=1$, que ahora es $2.5$.',
    },
  ],
  caso: {
    situacion: 'Una multa se multiplica por la base cada mes. Hoy es 1 unidad.',
    meta: 'halla la base con la que la multa no cambia.',
    cumple: ({ a }) => a === 1,
    logro: 'Con base 1 queda una recta horizontal. Por encima de 1 crece; por debajo, decrece.',
  },
  parametros: [BASE],
  dibujo: ({ a = 2 }) => curvaExponencial({ c: 1, b: a, k: 0, x: [-4, 4], y: [-1, 9] }),
  tiradores: (v) => [moverBase(v)],
  formula,
  lectura: (v) => lectura(v, false),
};

export const desplazamiento: Laboratorio = {
  titulo: 'sube y baja la curva',
  contexto: 'La curva es $f(x)=2^{x}$. Su asíntota es $y=0$ y corta el eje vertical en 1.',
  apuestas: [
    {
      situacion: 'Sumas 4: ahora es $f(x)=2^{x}+4$.',
      pregunta: '¿Dónde corta el eje vertical?',
      opciones: [
        { clave: 'a', texto: 'En 4' },
        { clave: 'b', texto: 'En 5' },
        { clave: 'c', texto: 'Sigue en 1' },
      ],
      correcta: 'b',
      valores: { k: 4 },
      explicacion: 'Todos los puntos suben 4: el corte pasa de 1 a 5. La asíntota pasa de 0 a 4.',
    },
    {
      situacion: 'Ahora restas 3 y la base es $0.5$: la curva baja de izquierda a derecha.',
      pregunta: '¿A qué altura se acerca hacia la derecha?',
      opciones: [
        { clave: 'a', texto: 'A 0' },
        { clave: 'b', texto: 'A 3' },
        { clave: 'c', texto: 'A $-3$' },
      ],
      correcta: 'c',
      valores: { a: 0.5, k: -3 },
      explicacion: 'La potencia se acerca a 0, y queda $-3$. Con esta resta, la curva sí cruza el eje $x$.',
    },
  ],
  caso: {
    situacion: 'La memoria de un testigo nunca baja de cierto nivel.',
    meta: 'mueve la curva para que baje hacia la altura 5.',
    cumple: ({ a = 2, k }) => a < 1 && k === 5,
    logro: 'La base menor que 1 hace que baje y el $+5$ pone el piso: el rango es $(5,+\\infty)$.',
  },
  parametros: [
    BASE,
    { clave: 'k', nombre: 'Desplazamiento', simbolo: 'k', minimo: -4, maximo: 6, paso: 1, inicial: 0 },
  ],
  dibujo: ({ a = 2, k = 0 }) => curvaExponencial({ c: 1, b: a, k, x: [-4, 4], y: [-6, 10] }),
  tiradores: (v) => [moverBase(v), { x: 3.4, y: v.k ?? 0, eje: 'y', guia: true, mover: (_, py) => ({ k: py }) }],
  formula,
  lectura: (v) => lectura(v, true),
};

const queda = (t: number) => 100 * Math.exp(-0.2 * t);

export const sedante: Laboratorio = {
  titulo: 'sigue el fármaco hora a hora',
  contexto: 'Un paciente recibe 100 mg de un fármaco. En su sangre quedan $R(t)=100e^{-0.2t}$ mg después de $t$ horas.',
  apuestas: [
    {
      situacion: 'A las 5 horas quedan unos 37 mg: se fueron 63.',
      pregunta: '¿Y a las 10 horas?',
      opciones: [
        { clave: 'a', texto: 'Ya no queda nada' },
        { clave: 'b', texto: 'Unos 14 mg' },
        { clave: 'c', texto: 'Unos 30 mg' },
      ],
      correcta: 'b',
      valores: { t: 10 },
      explicacion: 'En otras 5 horas queda de nuevo el 37 %, pero de 37 mg: unos 14. Cada vez se va menos.',
    },
    {
      situacion: 'A las 10 horas quedan unos 14 mg.',
      pregunta: '¿A las 20 horas la fórmula da cero?',
      opciones: [
        { clave: 'a', texto: 'Sí, exactamente cero' },
        { clave: 'b', texto: 'No, da un número pequeño' },
        { clave: 'c', texto: 'No, da un número negativo' },
      ],
      correcta: 'b',
      valores: { t: 20 },
      explicacion: 'Da casi 2 mg. Una potencia de $e$ siempre es positiva: se acerca a cero sin llegar.',
    },
  ],
  caso: {
    situacion: 'Un protocolo permite conducir cuando quedan menos de 10 mg en la sangre.',
    meta: 'halla la primera hora en que se puede conducir.',
    cumple: ({ t = 0 }) => queda(t) < 10 && queda(t - 1) >= 10,
    logro:
      'A las 11 horas quedan $11.08$ mg y a las 12, $9.07$. El número solo dice algo cuando lo comparas con una norma.',
  },
  parametros: [
    { clave: 't', nombre: 'Horas', simbolo: '', escribir: String, minimo: 0, maximo: 24, paso: 1, inicial: 5 },
  ],
  dibujo: ({ t = 5 }) => ({
    trazos: [{ funcion: { tipo: 'exponencial', c: 100, b: Math.E, r: -0.2, k: 0 } }],
    guias: [{ y: 0 }],
    nombreGuia: 'Asíntota',
    puntos: [[t, queda(t)]],
    x: [-2, 26],
    y: [-12, 115],
    ejes: { x: 'horas', y: 'mg en la sangre' },
  }),
  tiradores: ({ t = 5 }) => [{ x: t, y: queda(t), eje: 'x', mover: (px) => ({ t: px }) }],
  lectura: ({ t = 5 }) => `A las ${t} horas quedan ${queda(t).toFixed(2)} mg de los 100 iniciales.`,
};
