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

/** Un tema con al menos una de sus dos partes abierta: los cerrados no se listan. */
export interface TemaListado {
  certificacion: { abierta: boolean; completa: boolean } | null;
  /** Con las tareas cerradas no llegan sus ejercicios: `estados` va vacío. */
  tareas: { abierta: boolean; estados: readonly EstadoEjercicio[] } | null;
}
/** `neutro`: no hay nada que hacer, pero tampoco se puede decir que se completó. */
export interface ResumenTema {
  estado: 'pendiente' | 'completo' | 'neutro';
  texto: string;
}

/** Un tema en una línea: si está completo o qué falta. */
export function resumenTema({ certificacion: c, tareas: t }: TemaListado): ResumenTema {
  const cuantos = (e: EstadoEjercicio) => (t?.abierta ? t.estados.filter((x) => x === e).length : 0);
  const porHacer = cuantos('pendiente');
  const porConfirmar = cuantos('entregado');
  const faltan = [
    c?.abierta && !c.completa && 'certificación',
    porHacer > 0 && `${porHacer} ${porHacer === 1 ? 'tarea' : 'tareas'}`,
    porConfirmar > 0 && `confirmar ${porConfirmar} ${porConfirmar === 1 ? 'envío' : 'envíos'}`,
  ].filter((x) => x !== false && x !== undefined);
  if (faltan.length > 0) {
    const ultimo = faltan.pop() ?? '';
    return { estado: 'pendiente', texto: `Pendiente: ${faltan.length ? `${faltan.join(', ')} y ` : ''}${ultimo}` };
  }
  if (!c && t?.estados.length === 0) return { estado: 'neutro', texto: 'Aún sin ejercicios' };
  // Una parte cerró sin que se sepa si se terminó: no se da por completo.
  if ((c && !c.completa) || (t && !t.abierta)) return { estado: 'neutro', texto: 'Sin pendientes' };
  return { estado: 'completo', texto: 'Completo' };
}
