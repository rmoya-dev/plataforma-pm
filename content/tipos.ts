import type { Certificacion, ClaveCertificacion } from '@pm/engine';

/** Curva `f(x) = c · b^(r·x + s) + k`, con la ventana que se dibuja. La asíntota es `y = k`. */
export interface Curva {
  c: number;
  b: number;
  r?: number;
  s?: number;
  k: number;
  x: readonly [number, number];
  y: readonly [number, number];
}

export function valorEn(curva: Curva, x: number): number {
  return curva.c * curva.b ** ((curva.r ?? 1) * x + (curva.s ?? 0)) + curva.k;
}

export interface Teoria {
  titulo: string;
  parrafos: readonly string[];
  puntos: readonly string[];
  idea: string;
}

/** Laboratorio de una fase: qué parámetros de `f(x) = a^x + k` se pueden mover. */
export type Laboratorio = 'base' | 'desplazamiento';

/** Todo lo que necesita la pantalla para mostrar una certificación corta. */
export interface PaqueteCertificacion {
  contenido: Certificacion;
  respuestas: ClaveCertificacion;
  /** Clave de fase → teoría breve. */
  teoria: Readonly<Record<string, Teoria>>;
  /** Clave de fase → laboratorio. */
  laboratorios: Readonly<Record<string, Laboratorio>>;
  /** Clave de reto → curva. */
  curvas: Readonly<Record<string, Curva>>;
}
