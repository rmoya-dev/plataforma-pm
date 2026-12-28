import { conSigno, num, soles } from '../formato.ts';
import type { GeneradorPractica } from '../tipos.ts';

// Mismos tipos de ejercicio que los retos, con números al azar. Pendiente de revisión de la responsable.

const leeCortes: GeneradorPractica = (azar) => {
  const [r, s] = [azar(1, 6), azar(7, 12)];
  return {
    titulo: 'Lee los cortes',
    relato: `Una parábola corta al eje horizontal en $-${r}$ y en ${s}. Corta al eje vertical en $-${r * s}$.`,
    enunciado: '¿Cuáles son las soluciones de $f(x)=0$?',
    respuesta: {
      tipo: 'opciones',
      correcta: `$x=-${r}$ y $x=${s}$`,
      otras: [`$x=${r}$ y $x=-${s}$`, `$x=0$ y $x=-${r * s}$`, `Solo $x=${s}$`],
      mensajes: [
        'Los signos están al revés. Lee el número que hay en cada corte.',
        'Ese es el corte con el eje vertical. Las soluciones están en el horizontal.',
        'Una solución puede ser negativa. Cuenta todos los cortes con el eje horizontal.',
      ],
    },
    pista: 'Las soluciones están donde la altura es cero.',
    explicacion: `La altura es cero en los dos cortes con el eje horizontal: $x=-${r}$ y $x=${s}$.`,
  };
};

const ordena: GeneradorPractica = (azar) => {
  const [a, b, k] = [azar(2, 5), azar(6, 9), azar(10, 20)];
  const opcion = (x: number, y: number, z: number) => `$a=${x},\\;b=${y},\\;c=${z}$`;
  return {
    titulo: 'Ordena y lee los coeficientes',
    relato: `Una ecuación dice $${a}x^{2}-${b}x=${k}$.`,
    enunciado: 'Al ordenarla, ¿cuánto valen $a$, $b$ y $c$?',
    respuesta: {
      tipo: 'opciones',
      correcta: opcion(a, -b, -k),
      otras: [opcion(a, -b, k), opcion(a, b, -k), opcion(-b, a, -k)],
      mensajes: [
        `Al pasar el ${k} al otro lado, cambia de signo.`,
        `El ${b} está restando y no se movió: conserva su signo.`,
        '$a$ acompaña a $x^{2}$ y $b$ acompaña a $x$. Los intercambiaste.',
      ],
    },
    pista: 'Deja un cero a la derecha. Después lee cada número con su signo.',
    explicacion: `Queda $${a}x^{2}-${b}x-${k}=0$. Cada coeficiente lleva su signo.`,
  };
};

const cuentaSoluciones: GeneradorPractica = (azar) => {
  const caso = azar(0, 2);
  const m = azar(2, 6);
  const b = 2 * m;
  const c = caso === 0 ? m * m - azar(1, 3) : caso === 1 ? m * m : m * m + azar(1, 5);
  const d = b * b - 4 * c;
  const textos = [
    'Dos, porque $\\Delta$ es positivo',
    'Una, porque $\\Delta$ es cero',
    'Ninguna, porque $\\Delta$ es negativo',
  ];
  const correcta = textos[caso] ?? '';
  return {
    titulo: 'Cuenta las soluciones',
    relato: `Mira la ecuación $x^{2}-${b}x+${c}=0$.`,
    enunciado: '¿Cuántas soluciones reales tiene?',
    respuesta: {
      tipo: 'opciones',
      correcta,
      otras: [...textos.filter((t) => t !== correcta), 'No se puede saber sin dibujarla'],
      mensajes: [
        `Vuelve a calcular: $${b}^{2}-4\\cdot${c}$.`,
        `Vuelve a calcular: $${b}^{2}-4\\cdot${c}$.`,
        'El signo del discriminante lo dice sin dibujar.',
      ],
    },
    pista: 'Calcula $\\Delta=b^{2}-4ac$ y mira su signo.',
    explicacion: `$\\Delta=${b * b}-${4 * c}=${d}$. ${correcta}.`,
  };
};

const encuentraFactores: GeneradorPractica = (azar) => {
  const [p, dif] = [azar(1, 5), azar(1, 5)];
  const q = p + dif;
  return {
    titulo: 'Encuentra los factores',
    relato: `Resuelve $x^{2}-${p + q}x+${p * q}=0$ por factorización.`,
    enunciado: '¿Cuál es la factorización correcta?',
    respuesta: {
      tipo: 'opciones',
      correcta: `$(x-${p})(x-${q})=0$`,
      otras: [`$(x+${p})(x+${q})=0$`, `$(x+${p})(x-${q})=0$`, `$(x-${p + q})(x-${p * q})=0$`],
      mensajes: [
        `Esos números suman ${p + q}, y necesitas $-${p + q}$.`,
        `Multiplicados dan $-${p * q}$, y necesitas ${p * q}.`,
        'Copiaste los números de la ecuación. Busca dos que los formen al multiplicarse y al sumarse.',
      ],
    },
    pista: `Dos números que multiplicados den ${p * q} y sumados den $-${p + q}$.`,
    explicacion: `$(-${p})\\cdot(-${q})=${p * q}$ y $-${p}-${q}=-${p + q}$. Las soluciones son ${p} y ${q}.`,
  };
};

const usaFormula: GeneradorPractica = (azar) => {
  const [m, k] = [azar(2, 7), azar(0, 2)];
  const n = 2 * k + 1;
  const b = 2 * m - n;
  const d = b * b + 8 * m * n;
  const raiz = Math.sqrt(d);
  return {
    titulo: 'La solución mayor',
    relato: `Resuelve $2x^{2}${conSigno(-b, 'x')}-${m * n}=0$ con la fórmula general.`,
    enunciado: '¿Cuál es la solución mayor?',
    respuesta: { tipo: 'numero', campo: 'Solución mayor', valor: m },
    errores: [
      { valor: (b + raiz) / 2, mensaje: 'Dividiste entre 2. El denominador es $2a$, y aquí $a=2$.' },
      { valor: b + raiz, mensaje: 'Falta dividir entre $2a$.' },
    ],
    pista: `El discriminante es ${d} y su raíz es ${raiz}.`,
    guia: [`$\\Delta=${b * b}+${8 * m * n}=${d}$.`, `$\\sqrt{${d}}=${raiz}$.`, `$x=\\dfrac{${b}+${raiz}}{4}$.`],
    explicacion: `$x=\\dfrac{${b}+${raiz}}{4}=${m}$. La otra solución es $-${num(n / 2, 1)}$.`,
  };
};

const laOtra: GeneradorPractica = (azar) => {
  const [a, r] = [azar(2, 6), azar(2, 12)];
  return {
    titulo: 'No pierdas ninguna solución',
    relato: `Resuelve $${a}x^{2}=${a * r}x$. Una solución es $x=0$.`,
    enunciado: '¿Cuál es la otra solución?',
    respuesta: { tipo: 'numero', campo: 'La otra solución', valor: r },
    errores: [
      { valor: a * r, mensaje: `Falta dividir entre ${a}.` },
      { valor: a * r - a, mensaje: `El ${a} multiplica a $x^{2}$: se quita dividiendo, no restando.` },
    ],
    pista: `Pasa todo a un lado y saca $${a}x$ como factor.`,
    guia: [`$${a}x^{2}-${a * r}x=0$.`, `$${a}x(x-${r})=0$.`, 'Iguala el segundo factor a cero.'],
    explicacion: `$${a}x(x-${r})=0$ da $x=0$ y $x=${r}$.`,
  };
};

const rectangulo =
  (lugar: string): GeneradorPractica =>
  (azar) => {
    const [x, d] = [azar(3, 12), azar(1, 6)];
    return {
      titulo: 'Halla el ancho',
      relato: `${lugar} tiene ${x * (x + d)} m² de área. Su largo mide ${d} m más que su ancho.`,
      enunciado: '¿Cuántos metros mide el ancho?',
      respuesta: { tipo: 'numero', campo: 'Ancho en metros', valor: x },
      errores: [
        { valor: x + d, mensaje: 'Ese es el largo. Te piden el ancho.' },
        { valor: -(x + d), mensaje: 'Cumple la ecuación, pero una medida no puede ser negativa.' },
        { valor: (x * (x + d)) / 2, mensaje: 'Dividiste el área entre 2. El área es ancho por largo.' },
      ],
      pista: `Si $x$ es el ancho, el largo es $x+${d}$.`,
      guia: [`$x(x+${d})=${x * (x + d)}$.`, `$x^{2}+${d}x-${x * (x + d)}=0$.`, `$(x-${x})(x+${x + d})=0$.`],
      explicacion: `$x=${x}$ m. El largo mide ${x + d} m y $${x}\\cdot${x + d}=${x * (x + d)}$ m².`,
    };
  };

const limite =
  (evento: string, lugar: string): GeneradorPractica =>
  (azar) => {
    const p = azar(10, 40, 10);
    const q = p + azar(30, 80, 10);
    const tope = q - 10;
    return {
      titulo: 'Elige la que se puede',
      relato: `Para cubrir una meta de ganancia, ${evento} necesita $x$ asistentes, y $x^{2}-${p + q}x+${num(p * q)}=0$. ${lugar} admite ${tope} personas.`,
      enunciado: '¿Con cuántos asistentes cumple la meta?',
      respuesta: { tipo: 'numero', campo: 'Asistentes', valor: p },
      errores: [
        { valor: q, mensaje: `Cumple la ecuación, pero solo caben ${tope} personas.` },
        { valor: tope, mensaje: 'Ese es el límite del lugar, no una solución de la ecuación.' },
        { valor: (p + q) / 2, mensaje: 'Promediaste las dos soluciones. Ese número no cumple la ecuación.' },
      ],
      pista: `Busca dos números que multiplicados den $${num(p * q)}$ y sumados den ${p + q}.`,
      guia: [`$(x-${p})(x-${q})=0$.`, `Compara cada solución con ${tope}.`],
      explicacion: `Las soluciones son ${p} y ${q}, pero ${q} no caben. Sirve ${p}.`,
    };
  };

const ingresoTrasSubir =
  (quien: string, que: string): GeneradorPractica =>
  (azar) => {
    const [r, n, k] = [azar(100, 300, 50), azar(20, 40, 5), azar(2, 6)];
    const total = (r + 10 * k) * (n - k);
    return {
      titulo: 'Sube la renta, baja la demanda',
      relato: `${quien} alquila ${n} ${que} a ${soles(r, 0)} cada uno. Por cada aumento de S/\u00a010 se desocupa 1. Se hacen ${k} aumentos.`,
      enunciado: '¿Cuántos soles ingresa en total?',
      respuesta: { tipo: 'numero', campo: 'Ingreso en soles', valor: total },
      errores: [
        { valor: (r + 10 * k) * n, mensaje: 'Olvidaste los que se desocuparon.' },
        { valor: r * (n - k), mensaje: 'Olvidaste subir la renta.' },
        { valor: (r + k) * (n - k), mensaje: 'Cada aumento es de 10 soles, no de 1.' },
        { valor: (r + 10 * k) * (n + k), mensaje: 'Al subir la renta se alquilan menos, no más.' },
      ],
      pista: 'Calcula por separado la renta nueva y cuántos quedan alquilados.',
      guia: [`Renta: $${r}+10\\cdot${k}=${r + 10 * k}$.`, `Alquilados: $${n}-${k}=${n - k}$.`, 'Multiplica.'],
      explicacion: `$${r + 10 * k}\\cdot${n - k}=${num(total)}$ soles.`,
    };
  };

/** Clave de reto → ejercicios de su mismo tipo. */
export const practicaReto: Readonly<Record<string, readonly GeneradorPractica[]>> = {
  cortes: [leeCortes],
  coeficientes: [ordena],
  cuantas: [cuentaSoluciones],
  factoriza: [encuentraFactores],
  formula: [usaFormula],
  perdida: [laOtra],
  mural: [
    rectangulo('Una sala de audiencias'),
    rectangulo('Un salón para talleres'),
    rectangulo('Un terreno en litigio'),
  ],
  aforo: [
    limite('un seminario', 'El auditorio'),
    limite('un taller de mediación', 'La sala'),
    limite('una charla de salud mental', 'El local'),
  ],
  alquiler: [
    ingresoTrasSubir('Un centro médico', 'consultorios'),
    ingresoTrasSubir('Un edificio', 'escritorios de abogados'),
    ingresoTrasSubir('Una universidad', 'casilleros'),
  ],
};
