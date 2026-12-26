import type { EstadoEjercicio } from './entregas.ts';
import { diaPeru } from './temas.ts';

export interface TemaAbierto {
  tema: number;
  certificacion: { cierra: string | null; completa: boolean } | null;
  tareas: { cierra: string | null; estados: readonly EstadoEjercicio[] } | null;
}
export interface Paso {
  que: 'certificacion' | 'tareas' | 'confirmar';
  tema: number;
  cierra: string | null;
  /** Ejercicio en el que se abre. */
  ejercicio: number;
}

/** Lo que conviene hacer ahora: lo que cierra antes y, si cierran a la vez, en el orden del curso. */
export function siguientePaso(temas: readonly TemaAbierto[]): Paso | null {
  const pasos = temas.flatMap(({ tema, certificacion: c, tareas: t }): Paso[] => {
    const falta = t?.estados.indexOf('pendiente') ?? -1;
    const sinConfirmar = t?.estados.indexOf('entregado') ?? -1;
    return [
      ...(c && !c.completa ? [{ que: 'certificacion' as const, tema, cierra: c.cierra, ejercicio: 0 }] : []),
      ...(t && falta >= 0
        ? [{ que: 'tareas' as const, tema, cierra: t.cierra, ejercicio: falta }]
        : t && sinConfirmar >= 0
          ? [{ que: 'confirmar' as const, tema, cierra: t.cierra, ejercicio: sinConfirmar }]
          : []),
    ];
  });
  // Se compara por día: unos minutos de diferencia no cambian qué conviene hacer primero.
  const cuando = (p: Paso) => (p.cierra ? Date.parse(diaPeru(new Date(p.cierra))) : Infinity);
  // `sort` conserva el orden de los que empatan.
  return pasos.sort((a, b) => (cuando(a) === cuando(b) ? 0 : cuando(a) - cuando(b)))[0] ?? null;
}
