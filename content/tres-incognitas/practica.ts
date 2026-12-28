import { conSigno, num, numero, soles, termino } from '../formato.ts';
import type { GeneradorPractica } from '../tipos.ts';

// Mismos tipos de ejercicio que los retos, con números al azar. Pendiente de revisión de la responsable.

const VECES: Readonly<Record<number, string>> = { 2: 'doble', 3: 'triple', 4: 'cuádruple' };

/** `ax+by+cz=d`, sin los términos que valen cero. */
const plano = (a: number, b: number, c: number, d: number) => {
  const partes = conSigno(a, 'x') + conSigno(b, 'y') + conSigno(c, 'z');
  return `${partes.replace(/^\+/, '')}=${num(d)}`;
};

const comparaOrdenada =
  (relato: string, mayor: string, menor: string): GeneradorPractica =>
  (azar) => {
    const d = azar(2, 20);
    return {
      titulo: 'Escribe la comparación en orden',
      relato: `${relato} Hay ${d} ${mayor} más que ${menor}.`,
      enunciado: '¿Cómo se escribe esa condición?',
      respuesta: {
        tipo: 'opciones',
        correcta: `$y-z=${d}$`,
        otras: [`$y+z=${d}$`, `$z-y=${d}$`, `$y=${d}z$`],
        mensajes: [
          'Eso es un total. La frase compara: es una resta.',
          `Así habría más ${menor}. Prueba con números.`,
          '«Más que» suma, no multiplica.',
        ],
      },
      pista: 'Escribe primero la frase con un igual. Después pasa las letras a la izquierda.',
      explicacion: `$y=z+${d}$. Al restar $z$ en los dos lados: $y-z=${d}$.`,
    };
  };

const eligePresupuesto =
  (relato: string, unidad: string): GeneradorPractica =>
  (azar) => {
    const [p, q, r] = [azar(20, 40, 5), azar(45, 60, 5), azar(65, 90, 5)];
    const [n, t] = [azar(100, 300, 10), azar(6000, 15000, 500)];
    return {
      titulo: 'Reconoce el presupuesto',
      relato: `${relato} ($x$, $y$, $z$). Cada ${unidad} cuesta ${soles(p, 0)}, ${soles(q, 0)} y ${soles(r, 0)}, en ese orden. Son ${n} en total y se gastan ${soles(t, 0)}.`,
      enunciado: '¿Qué ecuación expresa el gasto?',
      respuesta: {
        tipo: 'opciones',
        correcta: `$${p}x+${q}y+${r}z=${num(t)}$`,
        otras: [`$x+y+z=${num(t)}$`, `$${p}x+${q}y+${r}z=${n}$`, `$${r}x+${q}y+${p}z=${num(t)}$`],
        mensajes: [
          'A la izquierda cuentas unidades y a la derecha, soles. Faltan los precios.',
          'A la izquierda hay soles, pero a la derecha pusiste el número de unidades.',
          'Los precios están en otro orden. Mira cuál corresponde a $x$.',
        ],
      },
      pista: 'El gasto suma, para cada tipo, cantidad por precio.',
      explicacion: `Cada tipo aporta su precio por su cantidad, y la suma es ${soles(t, 0)}.`,
    };
  };

const alcanzan: GeneradorPractica = (azar) => {
  const [caso, k, z, y] = [azar(0, 2), azar(2, 3), azar(3, 8), azar(2, 6)];
  const x = k * y;
  const total = x + y + z;
  const datos = [
    `Son ${total} en total y hay el ${VECES[k] ?? ''} de penales que de civiles.`,
    `Son ${total} en total, hay el ${VECES[k] ?? ''} de penales que de civiles y ${z} son laborales.`,
    `Son ${total} en total, ${x} son penales, ${y} son civiles y ${z + 2} son laborales.`,
  ][caso];
  const textos = ['No: falta una condición', 'Sí: hay tres condiciones distintas', 'No: los datos se contradicen'];
  const correcta = textos[caso] ?? '';
  return {
    titulo: '¿Alcanzan los datos?',
    relato: `Un juzgado tiene expedientes penales, civiles y laborales. ${datos ?? ''}`,
    enunciado: '¿Se puede saber cuántos hay de cada tipo?',
    respuesta: {
      tipo: 'opciones',
      correcta,
      otras: [...textos.filter((t) => t !== correcta), 'Sí: basta con el total'],
      mensajes: [
        'Cuenta las condiciones y comprueba si se pueden cumplir juntas.',
        'Cuenta las condiciones y comprueba si se pueden cumplir juntas.',
        'Hay muchas formas de repartir un mismo total.',
      ],
    },
    pista: 'Hay tres incógnitas. ¿Cuántas condiciones distintas da el texto?',
    explicacion:
      [
        'Solo hay dos condiciones para tres incógnitas: hay varias respuestas posibles.',
        `Con el total, la comparación y los laborales sale una sola respuesta: ${x}, ${y} y ${z}.`,
        `$${x}+${y}+${z + 2}=${total + 2}$, no ${total}.`,
      ][caso] ?? '',
  };
};

const subeEscalera: GeneradorPractica = (azar) => {
  const [x, y, z] = [azar(1, 9), azar(1, 8), azar(1, 6)];
  const [b, c, e, k] = [azar(2, 4), azar(1, 3), azar(1, 3), azar(2, 6)];
  const [d1, d2] = [x + b * y - c * z, y + e * z];
  return {
    titulo: 'Sube la escalera',
    relato: `Un sistema escalonado es $${plano(1, b, -c, d1)}$, $\\;${plano(0, 1, e, d2)}$, $\\;${k}z=${k * z}$.`,
    enunciado: '¿Cuánto vale $x$?',
    respuesta: { tipo: 'numero', campo: 'Valor de x', valor: x },
    errores: [
      { valor: z, mensaje: 'Ese es el valor de $z$. Sigue subiendo.' },
      { valor: y, mensaje: 'Ese es el valor de $y$. Falta la primera ecuación.' },
      { valor: d1 - b * y - c * z, mensaje: `En la primera, $${termino(c, 'z')}$ se resta: pasa sumando.` },
    ],
    pista: 'Empieza por la última ecuación y reemplaza hacia arriba.',
    guia: [`$z=${z}$.`, `$y=${d2}-${e * z}=${y}$.`, `$x=${d1}-${b * y}+${c * z}$.`],
    explicacion: `$z=${z}$, $y=${y}$ y $x=${x}$. Comprobación: $${x}+${b * y}-${c * z}=${d1}$.`,
  };
};

const eliminaX: GeneradorPractica = (azar) => {
  const [k, d1, d2] = [azar(2, 4), azar(5, 12), azar(1, 9)];
  // k·x − y + z = d2, menos k veces x + y + z = d1.
  const [cy, cz, cd] = [-1 - k, 1 - k, d2 - k * d1];
  return {
    titulo: 'Elimina la x',
    relato: `Multiplicas $x+y+z=${d1}$ por $-${k}$ y la sumas a $${k}x-y+z=${d2}$.`,
    enunciado: '¿Qué ecuación queda?',
    respuesta: {
      tipo: 'opciones',
      correcta: `$${plano(0, cy, cz, cd)}$`,
      otras: [`$${plano(0, cy, cz, d2 - d1)}$`, `$${plano(0, k - 1, cz, cd)}$`, `$${plano(0, cy, k + 1, cd)}$`],
      mensajes: [
        `Falta multiplicar el ${d1} por $-${k}$.`,
        `Revisa las $y$: $-${k}y-y$.`,
        `Revisa las $z$: $-${k}z+z$.`,
      ],
    },
    pista: 'Multiplica todos los términos de la primera, también el de la derecha.',
    explicacion: `La primera queda $-${k}x-${k}y-${k}z=-${k * d1}$. Al sumar por columnas: $${plano(0, cy, cz, cd)}$.`,
  };
};

const reduceADos =
  (relato: string, a: string, b: string): GeneradorPractica =>
  (azar) => {
    const [y, x, p, difQ, difR] = [azar(5, 20), azar(5, 30), azar(20, 30), azar(1, 6), azar(7, 12)];
    const [q, r] = [p + difQ, p + difR];
    const [n, t] = [x + 2 * y, p * x + (q + r) * y];
    return {
      titulo: 'Dos cantidades iguales',
      relato: `${relato} suman ${n} horas a ${soles(p, 0)}, ${soles(q, 0)} y ${soles(r, 0)} cada una, en ese orden. El total es ${soles(t, 0)}, y las dos últimas tienen las mismas horas.`,
      enunciado: `¿Cuántas horas son de ${b}?`,
      respuesta: { tipo: 'numero', campo: 'Horas', valor: y },
      errores: [
        { valor: x, mensaje: `Esas son las horas de ${a}.` },
        { valor: 2 * y, mensaje: 'Esas son las horas de las dos últimas juntas.' },
        { valor: n / 3, mensaje: 'Solo las dos últimas son iguales, no las tres.' },
      ],
      pista: `Usa $y$ para las dos iguales. La primera es $${n}-2y$.`,
      guia: [
        `$${p}(${n}-2y)+${q}y+${r}y=${num(t)}$.`,
        `$${num(p * n)}+${q + r - 2 * p}y=${num(t)}$.`,
        `$${q + r - 2 * p}y=${num((q + r - 2 * p) * y)}$.`,
      ],
      explicacion: `$y=${y}$ horas y $x=${n}-${2 * y}=${x}$ horas de ${a}.`,
    };
  };

const revisaTerna: GeneradorPractica = (azar) => {
  const [x, y, z] = [azar(1, 5), azar(1, 5), azar(1, 5)];
  const [caso, k, d] = [azar(0, 3), azar(2, 4), azar(1, 3)];
  const ds = [x + y + z, k * x - y, y + k * z].map((v, i) => (i + 1 === caso ? v + d : v));
  const textos = [
    'Sí: cumple las tres',
    'No: falla en la primera',
    'No: falla en la segunda',
    'No: falla en la tercera',
  ];
  const correcta = textos[caso] ?? '';
  return {
    titulo: 'Revisa la propuesta',
    relato: `Alguien propone $(${x},${y},${z})$ para el sistema $${plano(1, 1, 1, ds[0] ?? 0)}$, $\\;${plano(k, -1, 0, ds[1] ?? 0)}$, $\\;${plano(0, 1, k, ds[2] ?? 0)}$.`,
    enunciado: '¿Es solución?',
    respuesta: {
      tipo: 'opciones',
      correcta,
      otras: textos.filter((t) => t !== correcta),
      mensajes: Array.from({ length: 3 }, () => 'Reemplaza los tres números en cada ecuación, en orden.'),
    },
    pista: `Reemplaza $x=${x}$, $y=${y}$ y $z=${z}$ en cada una.`,
    explicacion: `Las sumas dan ${x + y + z}, ${k * x - y} y ${y + k * z}. ${correcta}.`,
  };
};

const ultimaFila: GeneradorPractica = (azar) => {
  const [caso, k, n] = [azar(0, 2), azar(2, 9), azar(2, 9)];
  const fila = [`${k}z=${k * n}`, `0z=${n}`, '0z=0'][caso] ?? '';
  const textos = ['Una sola solución', 'Ninguna solución', 'Infinitas soluciones'];
  const correcta = textos[caso] ?? '';
  return {
    titulo: 'Lee la última ecuación',
    relato: `Después de eliminar, un sistema de tres incógnitas termina en $${fila}$. Las otras dos ecuaciones están bien.`,
    enunciado: '¿Cuántas soluciones tiene?',
    respuesta: {
      tipo: 'opciones',
      correcta,
      otras: [...textos.filter((t) => t !== correcta), 'Exactamente tres soluciones'],
      mensajes: [
        `¿Qué valores de $z$ hacen verdadera $${fila}$?`,
        `¿Qué valores de $z$ hacen verdadera $${fila}$?`,
        'Tres son las incógnitas, no las soluciones.',
      ],
    },
    pista: '¿Qué valores de $z$ hacen verdadera la igualdad?',
    explicacion:
      ['Un solo valor de $z$ la cumple.', 'Ningún valor de $z$ la cumple.', 'Cualquier valor de $z$ la cumple.'][
        caso
      ] ?? '',
  };
};

const usaElTotal =
  (evento: string, uno: string, dos: string, tres: string): GeneradorPractica =>
  (azar) => {
    const [k, m, u] = [azar(2, 3), azar(5, 9), azar(5, 20)];
    // k·(N − z) = m·z, con z = k·u y N = (k + m)·u.
    const [z, n] = [k * u, (k + m) * u];
    return {
      titulo: 'Reemplaza la suma completa',
      relato: `${evento} reunió a ${n} personas: ${uno}, ${dos} y ${tres}. El ${VECES[k] ?? ''} de la suma de ${uno} y ${dos} equivale a ${m} veces los ${tres}.`,
      enunciado: `¿Cuántos ${tres} hubo?`,
      respuesta: { tipo: 'numero', campo: `Cantidad de ${tres}`, valor: z },
      errores: [
        { valor: n - z, mensaje: `Esos son ${uno} y ${dos} juntos.` },
        { valor: n / m, mensaje: `Falta quitar los ${tres} del total: entre los otros dos suman $${n}-z$.` },
        { valor: (k * n) / m, mensaje: `Falta quitar los ${tres} del total: entre los otros dos suman $${n}-z$.` },
      ],
      pista: `Si $z$ son los ${tres}, los otros dos grupos suman $${n}-z$.`,
      guia: [`$${k}(${n}-z)=${m}z$.`, `$${num(k * n)}=${k + m}z$.`],
      explicacion: `$z=\\dfrac{${num(k * n)}}{${k + m}}=${numero(z)}$ ${tres}.`,
    };
  };

/** Clave de reto → ejercicios de su mismo tipo. */
export const practicaReto: Readonly<Record<string, readonly GeneradorPractica[]>> = {
  comparacion: [
    comparaOrdenada(
      'Un estudio jurídico tiene $x$ socios, $y$ abogados y $z$ practicantes.',
      'abogados',
      'practicantes',
    ),
    comparaOrdenada('Una clínica atiende a $x$ niños, $y$ adultos y $z$ adolescentes.', 'adultos', 'adolescentes'),
    comparaOrdenada('Una biblioteca tiene $x$ revistas, $y$ códigos y $z$ manuales.', 'códigos', 'manuales'),
  ],
  cultivos: [
    eligePresupuesto('Un centro contrata horas de taller, de consulta y de evaluación', 'hora'),
    eligePresupuesto('Una notaría compra cajas de papel, de archivadores y de sobres', 'caja'),
    eligePresupuesto('Una facultad imprime ejemplares de guías, de manuales y de códigos', 'ejemplar'),
  ],
  faltan: [alcanzan],
  escalonado: [subeEscalera],
  elimina: [eliminaX],
  cafe: [
    reduceADos('Las horas de lectura, de campo y de redacción de una investigación', 'lectura', 'campo'),
    reduceADos('Las horas de audiencia, de asesoría y de trámite de un caso', 'audiencia', 'asesoría'),
    reduceADos('Las horas de entrevista, de prueba y de informe de una evaluación', 'entrevista', 'prueba'),
  ],
  refrigerio: [revisaTerna],
  filas: [ultimaFila],
  taquilla: [
    usaElTotal('Un foro de Derecho', 'estudiantes', 'egresados', 'ponentes'),
    usaElTotal('Una jornada de Psicología', 'alumnos', 'docentes', 'invitados'),
    usaElTotal('Una audiencia pública', 'vecinos', 'dirigentes', 'funcionarios'),
  ],
};
