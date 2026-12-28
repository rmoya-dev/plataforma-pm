import { num, numero } from '../formato.ts';
import type { GeneradorPractica } from '../tipos.ts';

// Mismos tipos de ejercicio que los retos, con números al azar. Pendiente de revisión de la responsable.

const decimal = (p: number) => (p / 100).toFixed(2);

const eligeModelo =
  (relato: (n: string, p: number) => string): GeneradorPractica =>
  (azar) => {
    const [n, p] = [azar(1000, 9000, 500), azar(2, 9)];
    const N = num(n);
    return {
      titulo: 'Elige el modelo',
      relato: relato(numero(n), p),
      enunciado: '¿Qué modelo da la cantidad después de $x$ años?',
      respuesta: {
        tipo: 'opciones',
        correcta: `$${N}\\,(1.0${p})^{x}$`,
        otras: [`$${N}\\cdot${p}^{x}$`, `$${N}\\,(0.0${p})^{x}$`, `$${N}\\,(1.${p})^{x}$`],
        mensajes: [
          `Así se multiplicaría por ${p} cada año. Prueba con $x=1$.`,
          `Así quedaría solo el ${p}\u00a0%. Falta conservar el 100\u00a0%.`,
          `$1.${p}$ es crecer ${p}0\u00a0%. En decimal, ${p}\u00a0% es $0.0${p}$.`,
        ],
      },
      pista: 'Crecer es conservar el 100 % y agregar la tasa.',
      explicacion: `$1+0.0${p}=1.0${p}$. Cada año se multiplica por ese número.`,
    };
  };

const factorQueda =
  (relato: (p: number) => string): GeneradorPractica =>
  (azar) => {
    // Desde 11 %, los cuatro números son siempre distintos.
    const p = azar(11, 40);
    return {
      titulo: 'El factor cuando se pierde',
      relato: relato(p),
      enunciado: '¿Por qué número se multiplica cada año?',
      respuesta: {
        tipo: 'opciones',
        correcta: `$${decimal(100 - p)}$`,
        otras: [`$${decimal(p)}$`, `$${decimal(100 + p)}$`, `$-${decimal(p)}$`],
        mensajes: [
          'Esa es la parte que se va. Multiplica por la que se queda.',
          'Así aumentaría.',
          'Con un factor negativo la cantidad saldría negativa.',
        ],
      },
      pista: `Si se va el ${p}\u00a0%, ¿qué porcentaje se queda?`,
      explicacion: `Se queda el ${100 - p}\u00a0%: $1-${decimal(p)}=${decimal(100 - p)}$.`,
    };
  };

const reconoceTabla =
  (que: string): GeneradorPractica =>
  (azar) => {
    const [caso, a, f, d] = [azar(0, 2), azar(10, 40, 5) * 8, azar(2, 3), azar(20, 90, 5)];
    const datos = [
      [a, a * f, a * f * f, a * f ** 3],
      [a, a + d, a + 2 * d, a + 3 * d],
      [a * 8, a * 4, a * 2, a],
    ][caso];
    const textos = [
      'Se multiplica por el mismo factor y crece',
      'Aumenta la misma cantidad',
      'Se multiplica por el mismo factor y baja',
    ];
    const correcta = textos[caso] ?? '';
    return {
      titulo: 'Reconoce el patrón',
      relato: `${que} en cuatro años seguidos: ${(datos ?? []).map((x) => numero(x)).join('; ')}.`,
      enunciado: '¿Qué patrón siguen?',
      respuesta: {
        tipo: 'opciones',
        correcta,
        otras: [...textos.filter((t) => t !== correcta), 'Crece y se frena en un tope'],
        mensajes: Array.from(
          { length: 3 },
          () => 'Resta los números seguidos y después divídelos. ¿Cuál de los dos resultados se repite?',
        ),
      },
      pista: 'Haz las dos pruebas: restar y dividir los números seguidos.',
      explicacion:
        [
          `Cada número es ${f} veces el anterior.`,
          `Cada año aumenta ${d}.`,
          'Cada número es la mitad del anterior: el factor es $0.5$.',
        ][caso] ?? '',
    };
  };

const proyecta =
  (relato: (n: string, p: number) => string, campo: string): GeneradorPractica =>
  (azar) => {
    const [n, p, x] = [azar(2000, 20000, 1000), azar(2, 9), azar(3, 6)];
    const valor = Math.round(n * (1 + p / 100) ** x);
    return {
      titulo: 'Proyecta la población',
      relato: relato(numero(n), p),
      enunciado: `¿Cuántos habrá dentro de ${x} años? Escribe el resultado sin decimales.`,
      respuesta: { tipo: 'numero', campo, valor },
      errores: [
        {
          valor: Math.round(n * (1 + (p * x) / 100)),
          mensaje: `Sumaste ${p}\u00a0% cada año sobre la cantidad inicial. Cada año se calcula sobre lo que ya hay.`,
        },
        { valor: Math.round(n * (1 + p / 100)), mensaje: 'Eso es después de un año.' },
        { valor: Math.round(n * (1 - p / 100) ** x), mensaje: 'Crece: el factor es mayor que 1.' },
      ],
      pista: `El factor es $1.0${p}$ y el exponente, ${x}.`,
      guia: [`$${num(n)}\\,(1.0${p})^{${x}}$.`, `$1.0${p}^{${x}}\\approx${((1 + p / 100) ** x).toFixed(6)}$.`],
      explicacion: `$${num(n)}\\,(1.0${p})^{${x}}\\approx${num(valor)}$.`,
    };
  };

/** Porcentaje, años y cantidad que hace exacto el resultado. */
const EXACTOS = [
  [50, 2, 4],
  [50, 3, 8],
  [20, 2, 25],
  [100, 3, 5],
  [25, 2, 16],
] as const;

const retrocede =
  (relato: (p: number, x: number, m: string) => string, campo: string): GeneradorPractica =>
  (azar) => {
    const [p, x, k] = EXACTOS[azar(0, EXACTOS.length - 1)] ?? EXACTOS[0];
    const n = k * azar(4, 12);
    const f = 1 + p / 100;
    const m = Math.round(n * f ** x);
    return {
      titulo: 'Vuelve al inicio',
      relato: relato(p, x, numero(m)),
      enunciado: '¿Cuántos había al empezar?',
      respuesta: { tipo: 'numero', campo, valor: n },
      errores: [
        { valor: m * f ** x, mensaje: 'Multiplicaste: eso avanza en el tiempo. Para volver, divide.' },
        { valor: m / (f * x), mensaje: `El ${x} es un exponente, no un factor.` },
        { valor: m / f, mensaje: 'Eso es retroceder un solo año.' },
      ],
      pista: `Divide entre $${num(f, p % 100 ? 2 : 0)}^{${x}}$. El resultado debe ser menor que ${numero(m)}.`,
      guia: [
        `$N_0\\cdot${num(f, p % 100 ? 2 : 0)}^{${x}}=${num(m)}$.`,
        `$${num(f, p % 100 ? 2 : 0)}^{${x}}=${Number((f ** x).toFixed(4))}$.`,
      ],
      explicacion: `$N_0=\\dfrac{${num(m)}}{${Number((f ** x).toFixed(4))}}=${n}$.`,
    };
  };

const cuentaPeriodos: GeneradorPractica = (azar) => {
  const [i, a, p] = [azar(0, 3), azar(2, 6), azar(2, 9)];
  const [nombre, veces] = (
    [
      ['mes', 12],
      ['bimestre', 6],
      ['trimestre', 4],
      ['semestre', 2],
    ] as const
  )[i as 0 | 1 | 2 | 3];
  return {
    titulo: 'Cuenta los periodos',
    relato: `Los usuarios de una app de apoyo emocional crecen ${p}\u00a0% cada ${nombre}.`,
    enunciado: `¿Qué exponente se usa para proyectar ${a} años?`,
    respuesta: { tipo: 'numero', campo: 'Exponente', valor: a * veces },
    errores: [
      { valor: a, mensaje: `El exponente cuenta veces que se aplica la tasa. Se aplica cada ${nombre}.` },
      { valor: veces, mensaje: 'Eso es para un solo año.' },
      { valor: a * p, mensaje: 'La tasa no va en el exponente.' },
    ],
    pista: `¿Cuántas veces cabe un ${nombre} en un año?`,
    guia: [`En un año: ${veces}.`, `En ${a} años: $${veces}\\cdot${a}$.`],
    explicacion: `$${veces}\\cdot${a}=${a * veces}$ periodos.`,
  };
};

const comportamiento: GeneradorPractica = (azar) => {
  const [caso, k] = [azar(0, 2), azar(1, 9)];
  const datos = [
    [10 * k, 20 * k, 40 * k, 80 * k],
    [1000 * k, 900 * k, 810 * k, 729 * k],
    [500 * k, 800 * k, 950 * k, 990 * k],
  ][caso];
  const textos = ['Crece sin tope', 'Decae', 'Se acerca a un tope'];
  const correcta = textos[caso] ?? '';
  return {
    titulo: 'Clasifica el comportamiento',
    relato: `Una población tuvo estos valores, año a año: ${(datos ?? []).map((x) => numero(x)).join('; ')}.`,
    enunciado: '¿Cómo se comporta?',
    respuesta: {
      tipo: 'opciones',
      correcta,
      otras: [...textos.filter((t) => t !== correcta), 'No cambia'],
      mensajes: Array.from({ length: 3 }, () => 'Mira si suben o bajan. Si suben, compara los aumentos.'),
    },
    pista: 'Calcula cuánto cambia de un año al siguiente.',
    explicacion:
      [
        'Se duplica cada año: los aumentos son cada vez mayores.',
        'Cada año queda el 90 %: baja.',
        'Los aumentos son cada vez menores: se frena.',
      ][caso] ?? '',
  };
};

const dosAnios =
  (relato: (n: string, p: number) => string, campo: string): GeneradorPractica =>
  (azar) => {
    const [n, p] = [azar(1, 9) * 1000, azar(10, 40, 10)];
    const q = 1 - p / 100;
    const valor = Math.round(n * q * q);
    return {
      titulo: 'Dos años de pérdida',
      relato: relato(numero(n), p),
      enunciado: '¿Cuántas quedan después de 2 años?',
      respuesta: { tipo: 'numero', campo, valor },
      errores: [
        {
          valor: n * (1 - (2 * p) / 100),
          mensaje: 'El segundo año se pierde un porcentaje de lo que quedó, no del total inicial.',
        },
        { valor: n * q, mensaje: 'Eso queda después del primer año.' },
        { valor: n - valor, mensaje: 'Esas son las que se fueron.' },
      ],
      pista: `Calcula primero cuántas quedan al final del primer año.`,
      guia: [
        `Primer año: $${num(n)}\\cdot${q.toFixed(1)}=${num(n * q)}$.`,
        `Segundo año: $${num(n * q)}\\cdot${q.toFixed(1)}$.`,
      ],
      explicacion: `$${num(n)}\\cdot${q.toFixed(1)}^{2}=${num(valor)}$.`,
    };
  };

const inicioLogistico: GeneradorPractica = (azar) => {
  const [a, m, k] = [azar(3, 9), azar(2, 9) * 100, azar(2, 8)];
  const tope = (1 + a) * m;
  return {
    titulo: 'El inicio de un modelo con tope',
    relato: `Las personas atendidas por un programa siguen $P(x)=\\dfrac{${num(tope)}}{1+${a}e^{-0.${k}x}}$, con $x$ en años.`,
    enunciado: '¿Cuántas había al inicio, cuando $x=0$?',
    respuesta: { tipo: 'numero', campo: 'Personas al inicio', valor: m },
    errores: [
      { valor: tope, mensaje: 'Ese es el tope: la cantidad después de mucho tiempo.' },
      { valor: tope / a, mensaje: 'Falta sumar el 1 en el denominador.' },
    ],
    pista: 'Con $x=0$, la potencia vale $e^{0}=1$.',
    guia: [`Denominador: $1+${a}\\cdot1=${1 + a}$.`, `Divide: $${num(tope)}\\div${1 + a}$.`],
    explicacion: `$P(0)=\\dfrac{${num(tope)}}{${1 + a}}=${num(m)}$ personas.`,
  };
};

/** Clave de reto → ejercicios de su mismo tipo. */
export const practicaReto: Readonly<Record<string, readonly GeneradorPractica[]>> = {
  ciudad: [
    eligeModelo((n, p) => `Un distrito de ${n} habitantes crece ${p}\u00a0% cada año.`),
    eligeModelo((n, p) => `Un colegio profesional tiene ${n} afiliados y aumentan ${p}\u00a0% cada año.`),
    eligeModelo((n, p) => `Una red de salud mental atiende a ${n} personas, y aumentan ${p}\u00a0% cada año.`),
  ],
  comunidad: [
    factorQueda((p) => `Un centro poblado pierde ${p}\u00a0% de sus habitantes cada año.`),
    factorQueda((p) => `Un sindicato pierde ${p}\u00a0% de sus afiliados cada año.`),
    factorQueda((p) => `Una terapia de grupo pierde ${p}\u00a0% de sus asistentes cada año.`),
  ],
  cultivo: [
    reconoceTabla('Las denuncias por delitos informáticos fueron,'),
    reconoceTabla('Las consultas de un servicio de psicología fueron,'),
  ],
  'tres-anios': [
    proyecta((n, p) => `Una provincia de ${n} habitantes crece ${p}\u00a0% cada año.`, 'Habitantes'),
    proyecta((n, p) => `Una línea de ayuda recibe ${n} llamadas al año, y aumentan ${p}\u00a0% cada año.`, 'Llamadas'),
  ],
  app: [
    retrocede(
      (p, x, m) => `Los miembros de un colectivo crecieron ${p}\u00a0% cada año. Después de ${x} años son ${m}.`,
      'Miembros al inicio',
    ),
    retrocede(
      (p, x, m) => `Los expedientes de un juzgado crecieron ${p}\u00a0% cada año. Después de ${x} años son ${m}.`,
      'Expedientes al inicio',
    ),
  ],
  trimestres: [cuentaPeriodos],
  patrones: [comportamiento],
  'treinta-y-tres': [
    dosAnios((n, p) => `Una comunidad de ${n} personas pierde ${p}\u00a0% de su población cada año.`, 'Personas'),
    dosAnios(
      (n, p) => `Una lengua originaria tiene ${n} hablantes, y pierde ${p}\u00a0% de esas personas cada año.`,
      'Personas',
    ),
  ],
  represa: [inicioLogistico],
};
