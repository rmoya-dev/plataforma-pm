import type { Certificacion, ClaveCertificacion } from '@pm/engine';

/** Funciones que se pueden dibujar. Cada una se evalúa con `valorEn`. */
export type Funcion =
  /** `f(x) = c · b^(r·x + s) + k` */
  | { tipo: 'exponencial'; c: number; b: number; r?: number; s?: number; k: number }
  /** `f(x) = m·x + b` */
  | { tipo: 'recta'; m: number; b: number }
  /** `f(x) = a·x² + b·x + c` */
  | { tipo: 'parabola'; a: number; b: number; c: number }
  /** `f(x) = tope / (1 + a·e^(−k·x))` */
  | { tipo: 'logistica'; tope: number; a: number; k: number }
  /** `f(x) = a·log_base(x + h) + k`; no existe si `x + h ≤ 0`. */
  | { tipo: 'logaritmo'; a: number; base: number; h: number; k: number };

export interface Trazo {
  funcion: Funcion;
  /** Nombre para la leyenda; hace falta cuando hay más de un trazo. */
  nombre?: string;
}

/** Lo que se dibuja y la ventana que se ve. */
export interface Dibujo {
  trazos: readonly Trazo[];
  /** Rectas punteadas de referencia: horizontales (`y`) o verticales (`x`). */
  guias?: readonly ({ x: number } | { y: number })[];
  puntos?: readonly (readonly [number, number])[];
  x: readonly [number, number];
  y: readonly [number, number];
  /** Qué mide cada eje, en palabras. */
  ejes?: { x: string; y: string };
}

export function valorEn(f: Funcion, x: number): number {
  switch (f.tipo) {
    case 'exponencial':
      return f.c * f.b ** ((f.r ?? 1) * x + (f.s ?? 0)) + f.k;
    case 'recta':
      return f.m * x + f.b;
    case 'parabola':
      return f.a * x * x + f.b * x + f.c;
    case 'logistica':
      return f.tope / (1 + f.a * Math.exp(-f.k * x));
    case 'logaritmo':
      return x + f.h > 0 ? (f.a * Math.log(x + f.h)) / Math.log(f.base) + f.k : NaN;
  }
}

/** Curva exponencial con su asíntota punteada y el punto donde corta al eje y. */
export function curvaExponencial(
  curva: Omit<Extract<Funcion, { tipo: 'exponencial' }>, 'tipo'> & Pick<Dibujo, 'x' | 'y' | 'ejes'>,
): Dibujo {
  const { x, y, ejes, ...resto } = curva;
  const funcion: Funcion = { tipo: 'exponencial', ...resto };
  return {
    trazos: [{ funcion }],
    guias: [{ y: curva.k }],
    puntos: [[0, valorEn(funcion, 0)]],
    x,
    y,
    ...(ejes ? { ejes } : {}),
  };
}

export interface Teoria {
  titulo: string;
  parrafos: readonly string[];
  puntos: readonly string[];
  idea: string;
}

/** Número que el estudiante mueve con un deslizador. */
export interface Parametro {
  clave: string;
  nombre: string;
  /** Símbolo en LaTeX, sin los `$`. */
  simbolo: string;
  minimo: number;
  maximo: number;
  paso: number;
  inicial: number;
  decimales?: number;
}

export type Valores = Readonly<Record<string, number>>;

/** Compara lo que se lleva con lo que pide una condición. */
export interface Medidor {
  etiqueta: string;
  valor: number;
  meta: number;
}

/** Laboratorio de una fase: se mueven los parámetros y cambian la gráfica, los medidores y la lectura. */
export interface Laboratorio {
  titulo: string;
  parametros: readonly Parametro[];
  dibujo?: (v: Valores) => Dibujo;
  medidores?: (v: Valores) => readonly Medidor[];
  /** Una o dos frases que dicen qué pasa con esos valores. */
  lectura: (v: Valores) => string;
}

/** Todo lo que necesita la pantalla para mostrar una certificación corta. */
export interface PaqueteCertificacion {
  contenido: Certificacion;
  respuestas: ClaveCertificacion;
  /** Clave de fase → teoría breve. */
  teoria: Readonly<Record<string, Teoria>>;
  /** Clave de fase → laboratorio. */
  laboratorios: Readonly<Record<string, Laboratorio>>;
  /** Clave de reto → gráfica. */
  graficas: Readonly<Record<string, Dibujo>>;
}
