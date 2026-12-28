import { num, soles } from '../formato.ts';
import type { Laboratorio } from '../tipos.ts';

export const equilibrio: Laboratorio = {
  titulo: '¿cuántos participantes para no perder?',
  contexto:
    'Un centro psicológico cobra S/ 60 por participante. Gasta S/ 20 en materiales para cada uno y S/ 1 200 fijos por el local y el ponente.',
  caso: {
    situacion:
      'Un centro psicológico dicta un taller. Cobra S/ 60 por participante, gasta S/ 20 en materiales para cada uno y paga S/ 1 200 fijos por el local y el ponente. Así necesita 30 participantes para no perder.',
    meta: 'en el local solo entran 20. Sin cambiar los costos, halla el precio más bajo con el que no pierde.',
    cumple: ({ p, v, f }) => p === 80 && v === 20 && f === 1200,
    logro: 'A S/ 80, cada participante deja S/ 60: $\\dfrac{1\\,200}{60}=20$. El local lleno alcanza justo.',
  },
  apuestas: [
    {
      situacion:
        'A S/ 60, el taller necesita 30 participantes para no perder. El centro sube el precio a S/ 100. Los costos no cambian.',
      pregunta: '¿Cuántos participantes necesita ahora?',
      opciones: [
        { clave: 'a', texto: '15' },
        { clave: 'b', texto: '18' },
        { clave: 'c', texto: '30, igual que antes' },
      ],
      correcta: 'a',
      valores: { p: 100 },
      explicacion:
        'Cada participante dejaba $60-20=40$ soles y ahora deja $100-20=80$, el doble. Por eso basta la mitad: $\\dfrac{1\\,200}{80}=15$.',
    },
    {
      situacion:
        'El precio vuelve a S/ 60. Otra institución presta el local y el costo fijo baja de S/ 1 200 a S/ 400.',
      pregunta: '¿Qué le pasa a la recta del costo?',
      opciones: [
        { clave: 'a', texto: 'Baja entera, con la misma inclinación' },
        { clave: 'b', texto: 'Empieza en el mismo punto y sube más lento' },
        { clave: 'c', texto: 'No cambia: se mueve la del ingreso' },
      ],
      correcta: 'a',
      valores: { f: 400 },
      explicacion:
        'El costo fijo es la altura donde empieza la recta. Cada participante sigue costando S/ 20, así que la inclinación no cambia. Ahora bastan $\\dfrac{400}{40}=10$ participantes.',
    },
  ],
  parametros: [
    {
      clave: 'p',
      nombre: 'Precio por participante',
      simbolo: '',
      escribir: String,
      minimo: 30,
      maximo: 100,
      paso: 10,
      inicial: 60,
    },
    {
      clave: 'v',
      nombre: 'Costo por participante',
      simbolo: '',
      escribir: String,
      minimo: 0,
      maximo: 60,
      paso: 10,
      inicial: 20,
    },
    {
      clave: 'f',
      nombre: 'Costo fijo',
      simbolo: '',
      escribir: String,
      minimo: 0,
      maximo: 2000,
      paso: 200,
      inicial: 1200,
    },
  ],
  dibujo: ({ p = 60, v = 20, f = 1200 }) => ({
    trazos: [
      { nombre: 'Ingreso', funcion: { tipo: 'recta', m: p, b: 0 } },
      { nombre: 'Costo', funcion: { tipo: 'recta', m: v, b: f } },
    ],
    puntos: [p > v ? [f / (p - v), (p * f) / (p - v)] : [NaN, NaN]],
    x: [-9, 80],
    y: [-700, 6000],
    ejes: { x: 'participantes', y: 'soles' },
  }),
  tiradores: ({ p = 60, f = 1200 }) => [
    { x: 0, y: f, eje: 'y', mover: (_, py) => ({ f: py }) },
    { x: 40, y: 40 * p, eje: 'y', mover: (_, py) => ({ p: py / 40 }) },
  ],
  lectura: ({ p = 60, v = 20, f = 1200 }) => {
    if (p <= v)
      return `Cada participante paga ${soles(p, 0)} y cuesta ${soles(v, 0)}: así nunca se recupera el costo fijo.`;
    const x = f / (p - v);
    return `Cada participante deja ${soles(p - v, 0)}. Equilibrio: $\\dfrac{${num(f)}}{${p}-${v}}${Number.isInteger(x) ? '=' : '\\approx'}${num(x, Number.isInteger(x) ? 0 : 1)}$. No se pierde desde ${Math.ceil(x)} participantes.`;
  },
};

export const utilidad: Laboratorio = {
  titulo: '¿ganancia o pérdida?',
  contexto: 'En el taller, cada participante paga S/ 60 y cuesta S/ 20: deja S/ 40. Los gastos fijos son S/ 1 200.',
  caso: {
    situacion:
      'En el taller, cada participante paga S/ 60 y cuesta S/ 20: deja S/ 40. Los gastos fijos son S/ 1 200. Hasta hoy hay 10 inscritos.',
    meta: 'halla cuántos participantes hacen falta para ganar S/ 800.',
    cumple: ({ x }) => x === 50,
    logro: 'Con 50 participantes: $40\\cdot50-1\\,200=800$ soles.',
  },
  apuestas: [
    {
      situacion: 'Con 30 participantes, el taller no gana ni pierde. El día del evento llegan 40.',
      pregunta: '¿Cuánto gana?',
      opciones: [
        { clave: 'a', texto: 'S/ 400' },
        { clave: 'b', texto: 'S/ 600' },
        { clave: 'c', texto: 'S/ 1 600' },
      ],
      correcta: 'a',
      valores: { x: 40 },
      explicacion:
        'Los primeros 30 pagan los gastos fijos. Los otros 10 dejan S/ 40 cada uno: $40\\cdot10=400$ soles. No son 60, porque cada uno también cuesta S/ 20.',
    },
    {
      situacion: 'Otro día llegan solo 15, la mitad de los 30 que hacían falta.',
      pregunta: '¿Cuánto pierde?',
      opciones: [
        { clave: 'a', texto: 'S/ 300' },
        { clave: 'b', texto: 'S/ 600' },
        { clave: 'c', texto: 'S/ 1 200' },
      ],
      correcta: 'b',
      valores: { x: 15 },
      explicacion: 'Los 15 cubren $40\\cdot15=600$ de los 1 200 soles fijos. Faltan los otros 600.',
    },
  ],
  parametros: [
    { clave: 'x', nombre: 'Participantes', simbolo: '', escribir: String, minimo: 0, maximo: 60, paso: 1, inicial: 10 },
  ],
  dibujo: ({ x = 0 }) => ({
    trazos: [{ nombre: 'Utilidad: 40x − 1 200', funcion: { tipo: 'recta', m: 40, b: -1200 } }],
    puntos: [[x, 40 * x - 1200]],
    x: [-7, 65],
    y: [-1500, 1500],
    ejes: { x: 'participantes', y: 'soles' },
  }),
  tiradores: ({ x = 0 }) => [{ x: x, y: 40 * x - 1200, eje: 'x', mover: (px) => ({ x: px }) }],
  lectura: ({ x = 0 }) => {
    const u = 40 * x - 1200;
    const caso = u === 0 ? 'no gana ni pierde: es el equilibrio' : u > 0 ? 'hay ganancia' : 'hay pérdida';
    return `$U(${x})=40\\cdot${x}-1\\,200=${num(u)}$ soles: ${caso}.`;
  },
};

export const planes: Laboratorio = {
  titulo: '¿qué plan conviene?',
  contexto:
    'Un centro contrata una plataforma para sus sesiones virtuales. Plan mensual: S/ 120 fijos más S/ 2 por sesión. Plan por uso: S/ 8 por sesión.',
  caso: {
    situacion:
      'Un centro psicológico contrata una plataforma para sus sesiones virtuales. Plan mensual: S/ 120 fijos más S/ 2 por sesión. Plan por uso: S/ 8 por sesión, sin monto fijo.',
    meta: 'sin cambiar las tarifas, halla con cuántas sesiones cuestan lo mismo.',
    cumple: ({ f, x }) => f === 120 && x === 20,
    logro: 'Con 20 sesiones, los dos cuestan S/ 160. Ese valor resuelve $120+2x=8x$.',
  },
  apuestas: [
    {
      situacion: 'Este mes el centro tendrá 35 sesiones.',
      pregunta: '¿Qué plan le cuesta menos?',
      opciones: [
        { clave: 'a', texto: 'El plan mensual' },
        { clave: 'b', texto: 'El plan por uso' },
        { clave: 'c', texto: 'Cuestan lo mismo' },
      ],
      correcta: 'a',
      valores: { x: 35 },
      explicacion:
        'Mensual: $120+2\\cdot35=190$ soles. Por uso: $8\\cdot35=280$. Con muchas sesiones pesa más lo que se cobra por cada una.',
    },
    {
      situacion: 'El plan mensual sube su monto fijo de S/ 120 a S/ 180. Lo demás sigue igual.',
      pregunta: '¿Desde cuándo conviene ahora el plan mensual?',
      opciones: [
        { clave: 'a', texto: 'Con más de 20 sesiones' },
        { clave: 'b', texto: 'Con más de 30 sesiones' },
        { clave: 'c', texto: 'Con más de 80 sesiones' },
      ],
      correcta: 'b',
      valores: { f: 180 },
      explicacion:
        'En cada sesión el plan mensual ahorra $8-2=6$ soles. Para recuperar 180 hacen falta $\\dfrac{180}{6}=30$ sesiones.',
    },
  ],
  parametros: [
    {
      clave: 'f',
      nombre: 'Monto fijo del plan mensual',
      simbolo: '',
      escribir: String,
      minimo: 60,
      maximo: 240,
      paso: 30,
      inicial: 120,
    },
    { clave: 'x', nombre: 'Sesiones', simbolo: '', escribir: String, minimo: 0, maximo: 40, paso: 1, inicial: 10 },
  ],
  dibujo: ({ f = 0, x = 0 }) => ({
    trazos: [
      { nombre: 'Plan mensual', funcion: { tipo: 'recta', m: 2, b: f } },
      { nombre: 'Plan por uso', funcion: { tipo: 'recta', m: 8, b: 0 } },
    ],
    puntos: [
      [x, 2 * x + f],
      [x, 8 * x],
    ],
    x: [-5, 44],
    y: [-40, 350],
    ejes: { x: 'sesiones', y: 'soles' },
  }),
  tiradores: ({ f = 0, x = 0 }) => [
    { x: 0, y: f, eje: 'y', mover: (_, py) => ({ f: py }) },
    { x: x, y: 8 * x, eje: 'x', mover: (px) => ({ x: px }) },
  ],
  lectura: ({ f = 0, x = 0 }) => {
    const [mensual, uso] = [2 * x + f, 8 * x];
    const fin = mensual === uso ? 'Cuestan lo mismo.' : `Conviene el plan ${mensual < uso ? 'mensual' : 'por uso'}.`;
    return `Mensual: $${f}+2\\cdot${x}=${num(mensual)}$ soles. Por uso: $8\\cdot${x}=${num(uso)}$. ${fin}`;
  },
};

export const produccion: Laboratorio = {
  titulo: 'vender para cubrir los costos',
  contexto:
    'Una asociación vende una guía legal a S/ 30. Imprimir cada una cuesta S/ 10 y los costos fijos son S/ 2 000.',
  caso: {
    situacion:
      'Una asociación publica una guía legal. Vende cada ejemplar a S/ 30, imprimirlo cuesta S/ 10 y los costos fijos son S/ 2 000. Ya tiene 60 pedidos.',
    meta: 'sin cambiar el precio ni los costos, halla cuántas guías debe vender para ganar S/ 1 000.',
    cumple: ({ p, f, x }) => p === 30 && f === 2000 && x === 150,
    logro: 'Cada guía deja S/ 20 y debe cubrir S/ 3 000: $\\dfrac{3\\,000}{20}=150$.',
  },
  apuestas: [
    {
      situacion: 'La asociación consigue 80 pedidos de la guía a S/ 30.',
      pregunta: '¿Qué resultado tendrá?',
      opciones: [
        { clave: 'a', texto: 'Gana S/ 1 600' },
        { clave: 'b', texto: 'Pierde S/ 400' },
        { clave: 'c', texto: 'No gana ni pierde' },
      ],
      correcta: 'b',
      valores: { x: 80 },
      explicacion: 'Las 80 guías dejan $20\\cdot80=1\\,600$ soles, y los costos fijos son 2 000. Faltan 400.',
    },
    {
      situacion:
        'A S/ 30, la asociación necesita vender 100 guías para no perder. Para atraer compradores, rebaja el precio a S/ 20.',
      pregunta: '¿Cuántas necesita ahora para no perder?',
      opciones: [
        { clave: 'a', texto: '100, las mismas' },
        { clave: 'b', texto: '150' },
        { clave: 'c', texto: '200, el doble' },
      ],
      correcta: 'c',
      valores: { p: 20 },
      explicacion:
        'El precio bajó un tercio, pero lo que deja cada guía bajó a la mitad: de 20 a 10 soles. Por eso necesita $\\dfrac{2\\,000}{10}=200$.',
    },
  ],
  parametros: [
    {
      clave: 'p',
      nombre: 'Precio de cada guía',
      simbolo: '',
      escribir: String,
      minimo: 20,
      maximo: 50,
      paso: 5,
      inicial: 30,
    },
    {
      clave: 'f',
      nombre: 'Costo fijo',
      simbolo: '',
      escribir: String,
      minimo: 1000,
      maximo: 4000,
      paso: 500,
      inicial: 2000,
    },
    {
      clave: 'x',
      nombre: 'Guías vendidas',
      simbolo: '',
      escribir: String,
      minimo: 0,
      maximo: 300,
      paso: 10,
      inicial: 60,
    },
  ],
  dibujo: ({ p = 0, f = 0, x = 0 }) => ({
    trazos: [{ nombre: 'Utilidad', funcion: { tipo: 'recta', m: p - 10, b: -f } }],
    puntos: [[x, (p - 10) * x - f]],
    x: [-35, 320],
    y: [-4500, 8000],
    ejes: { x: 'guías vendidas', y: 'soles' },
  }),
  tiradores: ({ p = 0, f = 0, x = 0 }) => [{ x: x, y: (p - 10) * x - f, eje: 'x', mover: (px) => ({ x: px }) }],
  lectura: ({ p = 0, f = 0, x = 0 }) => {
    const u = (p - 10) * x - f;
    const fin = u === 0 ? 'No gana ni pierde.' : u > 0 ? 'Hay ganancia.' : 'Hay pérdida.';
    return `Cada guía deja $${p}-10=${p - 10}$ soles. Utilidad: $${p - 10}\\cdot${x}-${num(f)}=${num(u)}$ soles. ${fin}`;
  },
};
