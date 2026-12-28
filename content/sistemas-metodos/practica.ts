import { conSigno, num, soles, termino } from '../formato.ts';
import type { GeneradorPractica } from '../tipos.ts';

// Mismos tipos de ejercicio que los retos, con números al azar. Pendiente de revisión de la responsable.

/** `ax+by=c`. */
const recta = (a: number, b: number, c: number) => `${termino(a, 'x')}${conSigno(b, 'y')}=${num(c)}`;

const eligePar: GeneradorPractica = (azar) => {
  const [y, d] = [azar(1, 5), azar(1, 4)];
  const x = y + d;
  return {
    titulo: 'Elige la solución',
    relato: `El sistema es $${recta(1, 1, x + y)}$, $\\;${recta(1, -1, d)}$.`,
    enunciado: '¿Qué par cumple las dos ecuaciones?',
    respuesta: {
      tipo: 'opciones',
      correcta: `$(${x},${y})$`,
      otras: [`$(${y},${x})$`, `$(${x + y},0)$`, `$(${x + 1},${y + 1})$`],
      mensajes: [
        'Los números están intercambiados: el primero es $x$.',
        'Cumple la primera, pero no la segunda. Compruébalo.',
        'Cumple la segunda, pero no la primera. Compruébalo.',
      ],
    },
    pista: 'Escribe cada par en las dos ecuaciones.',
    explicacion: `$${x}+${y}=${x + y}$ y $${x}-${y}=${d}$.`,
  };
};

const compruebaPar: GeneradorPractica = (azar) => {
  const [x, y, a] = [azar(2, 7), azar(1, 6), azar(2, 4)];
  const [fallaUno, fallaDos] = [azar(0, 1), azar(0, 1)];
  const [uno, dos] = [x + y + 2 * fallaUno, a * x - y + 3 * fallaDos];
  const textos = [
    'Sí: cumple las dos',
    'No: solo cumple la segunda',
    'No: solo cumple la primera',
    'No: no cumple ninguna',
  ];
  const correcta = textos[(fallaUno ? 1 : 0) + (fallaDos ? 2 : 0)] ?? '';
  return {
    titulo: 'Comprueba un par',
    relato: `Alguien afirma que $(${x},${y})$ resuelve el sistema $${recta(1, 1, uno)}$, $\\;${recta(a, -1, dos)}$.`,
    enunciado: '¿Tiene razón?',
    respuesta: {
      tipo: 'opciones',
      correcta,
      otras: textos.filter((t) => t !== correcta),
      mensajes: Array.from({ length: 3 }, () => `Calcula las dos: $${x}+${y}$ y $${a}\\cdot${x}-${y}$.`),
    },
    pista: 'Escribe los números en cada ecuación, una por una.',
    explicacion: `$${x}+${y}=${x + y}$ y la primera pide ${uno}. $${a}\\cdot${x}-${y}=${a * x - y}$ y la segunda pide ${dos}. ${correcta}.`,
  };
};

const cuentaSoluciones: GeneradorPractica = (azar) => {
  const [caso, b, c, k] = [azar(0, 2), azar(2, 5), azar(3, 9), azar(2, 4)];
  const segunda =
    caso === 0 ? recta(k, k * b, k * c) : caso === 1 ? recta(k, k * b, k * c + azar(1, 5)) : recta(k, -b, k * c);
  const textos = ['Infinitas: dicen lo mismo', 'Ninguna: se contradicen', 'Una: las rectas se cruzan'];
  const correcta = textos[caso] ?? '';
  return {
    titulo: 'Cuenta sin resolver',
    relato: `Mira el sistema $${recta(1, b, c)}$, $\\;${segunda}$.`,
    enunciado: '¿Cuántas soluciones tiene?',
    respuesta: {
      tipo: 'opciones',
      correcta,
      otras: [...textos.filter((t) => t !== correcta), 'Exactamente dos'],
      mensajes: [
        `Multiplica la primera por ${k} y compárala con la segunda.`,
        `Multiplica la primera por ${k} y compárala con la segunda.`,
        'Dos rectas distintas no pueden cruzarse en dos puntos.',
      ],
    },
    pista: `Multiplica la primera ecuación por ${k}.`,
    explicacion: `La primera por ${k} es $${recta(k, k * b, k * c)}$. La segunda es $${segunda}$. ${correcta}.`,
  };
};

const sustituye: GeneradorPractica = (azar) => {
  const [y, k, a, b] = [azar(1, 6), azar(1, 5), azar(2, 5), azar(2, 5)];
  const c = a * (y + k) + b * y;
  return {
    titulo: 'Resuelve por sustitución',
    relato: `El sistema es $${recta(1, -1, k)}$, $\\;${recta(a, b, c)}$.`,
    enunciado: '¿Cuánto vale $y$?',
    respuesta: { tipo: 'numero', campo: 'Valor de y', valor: y },
    errores: [
      { valor: y + k, mensaje: 'Ese es el valor de $x$. Te piden $y$.' },
      { valor: (c - k) / (a + b), mensaje: `Faltó el paréntesis: el ${a} también multiplica a ${k}.` },
      { valor: c / (a + b), mensaje: `Falta quitar $${a}\\cdot${k}$ antes de dividir.` },
    ],
    pista: `De la primera, $x=y+${k}$. Escríbelo en la segunda, con paréntesis.`,
    guia: [`$${a}(y+${k})+${b}y=${c}$.`, `$${a + b}y+${a * k}=${c}$.`, `$${a + b}y=${c - a * k}$.`],
    explicacion: `$${a + b}y=${c - a * k}$, entonces $y=${y}$ y $x=${y + k}$.`,
  };
};

const reduce: GeneradorPractica = (azar) => {
  const [x, y, a, b] = [azar(2, 8), azar(1, 7), azar(2, 5), azar(2, 5)];
  const [d, c] = [x - y, a * x + b * y];
  return {
    titulo: 'Resuelve por reducción',
    relato: `El sistema es $${recta(1, -1, d)}$, $\\;${recta(a, b, c)}$.`,
    enunciado: '¿Cuánto vale $x$?',
    respuesta: { tipo: 'numero', campo: 'Valor de x', valor: x },
    errores: [
      { valor: y, mensaje: 'Ese es el valor de $y$. Te piden $x$.' },
      { valor: (c + d) / (a + b), mensaje: 'Al multiplicar la primera, multiplica también el número de la derecha.' },
      { valor: c + b * d, mensaje: `Ese es el valor de $${a + b}x$. Falta dividir.` },
    ],
    pista: `Multiplica la primera por ${b} y suma las dos.`,
    guia: [`Primera por ${b}: $${recta(b, -b, b * d)}$.`, `Suma: $${a + b}x=${c + b * d}$.`, `Divide entre ${a + b}.`],
    explicacion: `$${a + b}x=${c + b * d}$, entonces $x=${x}$ y $y=${y}$.`,
  };
};

const iguala: GeneradorPractica = (azar) => {
  const [x, m, n, b] = [azar(1, 7), azar(4, 8), azar(1, 3), azar(1, 9)];
  const c = (m - n) * x + b;
  return {
    titulo: 'Resuelve por igualación',
    relato: `En un sistema, al despejar queda $y=${m}x+${b}$ y $y=${termino(n, 'x')}+${c}$.`,
    enunciado: '¿Cuánto vale $x$?',
    respuesta: { tipo: 'numero', campo: 'Valor de x', valor: x },
    errores: [
      { valor: (c + b) / (m - n), mensaje: `El ${b} pasa restando al otro lado.` },
      { valor: (c - b) / (m + n), mensaje: `Los términos con $x$ se restan: $${m}x-${termino(n, 'x')}$.` },
      { valor: m * x + b, mensaje: 'Ese es el valor de $y$. Te piden $x$.' },
    ],
    pista: 'Las dos expresiones valen lo mismo: iguálalas.',
    guia: [`$${m}x+${b}=${termino(n, 'x')}+${c}$.`, `$${termino(m - n, 'x')}=${c - b}$.`],
    explicacion: `$${termino(m - n, 'x')}=${c - b}$, entonces $x=${x}$.`,
  };
};

const sumaColumnas: GeneradorPractica = (azar) => {
  const [x, y, a, c, b] = [azar(2, 9), azar(1, 8), azar(1, 5), azar(1, 4), azar(1, 6)];
  const [uno, dos] = [a * x + b * y, c * x - b * y];
  return {
    titulo: 'Suma las dos ecuaciones',
    relato: `Al sumar $${recta(a, b, uno)}$ y $${recta(c, -b, dos)}$ desaparece $y$.`,
    enunciado: '¿Cuánto vale $x$?',
    respuesta: { tipo: 'numero', campo: 'Valor de x', valor: x },
    errores: [
      {
        valor: (uno - dos) / (a + c),
        mensaje: 'A la izquierda sumaste y a la derecha restaste. Suma las tres columnas.',
      },
      { valor: uno + dos, mensaje: `Ese es el valor de $${a + c}x$. Falta dividir.` },
      { valor: y, mensaje: 'Ese es el valor de $y$. Te piden $x$.' },
    ],
    pista: 'Suma por columnas: las $x$, las $y$ y los números.',
    guia: [
      `$${termino(a, 'x')}+${termino(c, 'x')}=${a + c}x$.`,
      `$${uno}${conSigno(dos) || '+0'}=${uno + dos}$.`,
      `Divide entre ${a + c}.`,
    ],
    explicacion: `$${a + c}x=${uno + dos}$, entonces $x=${x}$.`,
  };
};

const interpretaFinal: GeneradorPractica = (azar) => {
  const [caso, n, k] = [azar(0, 2), azar(2, 9), azar(2, 6)];
  const final = [`0=${n}`, '0=0', `${k}x=${k * n}`][caso] ?? '';
  const textos = ['No hay solución', 'Hay infinitas soluciones', 'Hay una sola solución'];
  const correcta = textos[caso] ?? '';
  return {
    titulo: 'Lee el resultado final',
    relato: `Al resolver un sistema de dos ecuaciones llegas a $${final}$.`,
    enunciado: '¿Qué concluyes?',
    respuesta: {
      tipo: 'opciones',
      correcta,
      otras: [...textos.filter((t) => t !== correcta), 'Hay que cambiar de método'],
      mensajes: [
        `Pregúntate cuándo es verdad $${final}$.`,
        `Pregúntate cuándo es verdad $${final}$.`,
        'Todos los métodos llegan a la misma conclusión.',
      ],
    },
    pista: '¿La igualdad es siempre verdadera, siempre falsa o depende de $x$?',
    explicacion: `$${final}$ es ${['siempre falsa: las rectas son paralelas', 'siempre verdadera: es la misma recta', `verdadera solo si x vale ${n}`][caso] ?? ''}. ${correcta}.`,
  };
};

const dosCuentas =
  (quien: string, uno: string, dos: string, campo: string): GeneradorPractica =>
  (azar) => {
    const [p, q, a, b, c] = [azar(20, 90, 10), azar(20, 90, 10), azar(2, 4), azar(2, 4), azar(3, 6)];
    const [f1, f2] = [a * p + b * q, c * p + q];
    return {
      titulo: 'Halla el precio en dos facturas',
      relato: `${quien} cobró ${soles(f1, 0)} por ${a} ${uno} y ${b} ${dos}. Otra factura fue de ${soles(f2, 0)} por ${c} ${uno} y 1 de ${dos}.`,
      enunciado: `¿Cuántos soles cuesta cada una de las ${uno}?`,
      respuesta: { tipo: 'numero', campo, valor: p },
      errores: [
        { valor: q, mensaje: 'Ese es el precio del otro servicio.' },
        { valor: f1 / (a + b), mensaje: 'Eso es un promedio. Los dos servicios tienen precios distintos.' },
        { valor: f2 / (c + 1), mensaje: 'Eso es un promedio. Los dos servicios tienen precios distintos.' },
      ],
      pista: `Con $x$ y $y$ como precios, de la segunda factura sale $y=${num(f2)}-${c}x$.`,
      guia: [
        `$${a}x+${b}(${num(f2)}-${c}x)=${num(f1)}$.`,
        `$${a}x+${num(b * f2)}-${b * c}x=${num(f1)}$.`,
        `$-${b * c - a}x=${num(f1 - b * f2)}$.`,
      ],
      explicacion: `$x=${p}$ soles y $y=${q}$ soles. Comprobación: $${a}\\cdot${p}+${b}\\cdot${q}=${num(f1)}$.`,
    };
  };

/** Clave de reto → ejercicios de su mismo tipo. */
export const practicaReto: Readonly<Record<string, readonly GeneradorPractica[]>> = {
  cruce: [eligePar],
  comprueba: [compruebaPar],
  cuantas: [cuentaSoluciones],
  sustitucion: [sustituye],
  reduccion: [reduce],
  igualacion: [iguala],
  suma: [sumaColumnas],
  'cero-cero': [interpretaFinal],
  facturas: [
    dosCuentas('Una notaría', 'legalizaciones', 'copias', 'Precio de la legalización'),
    dosCuentas('Un consultorio', 'evaluaciones', 'constancias', 'Precio de la evaluación'),
    dosCuentas('Un centro de conciliación', 'audiencias', 'actas', 'Precio de la audiencia'),
  ],
};
