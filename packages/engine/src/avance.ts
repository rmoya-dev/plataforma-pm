import { totalesPorFase } from './contenido.ts';
import type { Certificacion, Fase, Nivel } from './contenido.ts';
import { resumirAvance } from './xp.ts';

/** Retos resueltos: clave de fase → claves de reto. Nunca se modifica; cada cambio devuelve uno nuevo. */
export type Avance = Readonly<Record<string, readonly string[]>>;

export type EstadoReto = 'resuelto' | 'activo' | 'bloqueado';

function resueltos(avance: Avance, fase: string): readonly string[] {
  return Object.hasOwn(avance, fase) ? (avance[fase] ?? []) : [];
}

function faseCompleta(fase: Fase, avance: Avance): boolean {
  const hechos = resueltos(avance, fase.clave);
  return fase.retos.every((r) => hechos.includes(r.clave));
}

/** Descarta fases y retos que no existen en esta certificación, y los repetidos. */
export function depurarAvance(certificacion: Certificacion, avance: Avance): Avance {
  return unirAvances(certificacion, avance, {});
}

/** Une el avance de dos dispositivos: un reto resuelto nunca se desmarca. */
export function unirAvances(certificacion: Certificacion, a: Avance, b: Avance): Avance {
  const union: Record<string, readonly string[]> = {};
  for (const fase of certificacion.fases) {
    const hechos = new Set([...resueltos(a, fase.clave), ...resueltos(b, fase.clave)]);
    const claves = fase.retos.map((r) => r.clave).filter((c) => hechos.has(c));
    if (claves.length > 0) union[fase.clave] = claves;
  }
  return union;
}

/** Una fase se abre al completar la anterior, o si ya tiene algún reto resuelto. */
export function faseDesbloqueada(certificacion: Certificacion, avance: Avance, claveFase: string): boolean {
  const i = certificacion.fases.findIndex((f) => f.clave === claveFase);
  const fase = certificacion.fases[i];
  if (!fase) return false;
  const anterior = certificacion.fases[i - 1];
  if (!anterior || faseCompleta(anterior, avance)) return true;
  return fase.retos.some((r) => resueltos(avance, fase.clave).includes(r.clave));
}

/** Los retos resueltos se pueden volver a ver; de los demás, solo el primero está activo. */
export function estadosDeRetos(fase: Fase, avance: Avance): Record<string, EstadoReto> {
  const hechos = resueltos(avance, fase.clave);
  const activo = fase.retos.find((r) => !hechos.includes(r.clave));
  return Object.fromEntries(
    fase.retos.map((r) => [r.clave, hechos.includes(r.clave) ? 'resuelto' : r === activo ? 'activo' : 'bloqueado']),
  );
}

/** Marca un reto como resuelto. `xpGanado` incluye el bono si completa la fase, y es 0 si ya estaba resuelto. */
export function registrarReto(
  certificacion: Certificacion,
  avance: Avance,
  claveFase: string,
  claveReto: string,
): { avance: Avance; xpGanado: number } {
  const fase = certificacion.fases.find((f) => f.clave === claveFase);
  if (!fase?.retos.some((r) => r.clave === claveReto)) {
    throw new RangeError(`El reto «${claveFase}/${claveReto}» no existe en «${certificacion.clave}»`);
  }
  const antes = depurarAvance(certificacion, avance);
  const despues = unirAvances(certificacion, antes, { [claveFase]: [claveReto] });
  const totales = totalesPorFase(certificacion);
  return { avance: despues, xpGanado: resumirAvance(totales, despues).xp - resumirAvance(totales, antes).xp };
}

/**
 * Nivel alcanzado. `xpExtra` son los XP de las rondas relámpago. El último nivel
 * exige completar todas las fases, no solo juntar XP.
 */
export function nivelActual(certificacion: Certificacion, avance: Avance, xpExtra = 0): Nivel {
  const { niveles, fases } = certificacion;
  const limpio = depurarAvance(certificacion, avance);
  const xp = resumirAvance(totalesPorFase(certificacion), limpio).xp + xpExtra;
  const todas = fases.every((f) => faseCompleta(f, limpio));
  const nivel = niveles.filter((n, i) => xp >= n.xpMinimo && (i < niveles.length - 1 || todas)).at(-1);
  if (!nivel) throw new RangeError(`«${certificacion.clave}» no tiene un nivel que empiece en 0 XP`);
  return nivel;
}
