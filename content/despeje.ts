import { conSigno, num } from './formato.ts';
import type { EcuacionLineal } from './tipos.ts';

/** Lo que se hace a los dos lados de la ecuación. */
export type Operacion =
  { hacer: 'sumar' | 'restar'; numero: number; conX: boolean } | { hacer: 'dividir'; numero: number };

const limpio = (x: number) => Number(x.toFixed(6));

/** Aplica la operación en ambos lados. Devuelve `null` si no se puede (dividir entre cero). */
export function operar({ a, b, c, d }: EcuacionLineal, o: Operacion): EcuacionLineal | null {
  if (o.hacer === 'dividir')
    return o.numero === 0
      ? null
      : { a: limpio(a / o.numero), b: limpio(b / o.numero), c: limpio(c / o.numero), d: limpio(d / o.numero) };
  const n = o.hacer === 'sumar' ? o.numero : -o.numero;
  return o.conX ? { a: limpio(a + n), b, c: limpio(c + n), d } : { a, b: limpio(b + n), c, d: limpio(d + n) };
}

/** La incógnita quedó sola: `x = número` o `número = x`. */
export function resuelta({ a, b, c, d }: EcuacionLineal): boolean {
  return (a === 1 && b === 0 && c === 0) || (c === 1 && d === 0 && a === 0);
}

/** Lo que falta para que la incógnita quede sola, en el lado que esté más cerca. */
const falta = ({ a, b, c, d }: EcuacionLineal): number =>
  Math.min(Number(c !== 0) + Number(b !== 0) + Number(a !== 1), Number(a !== 0) + Number(d !== 0) + Number(c !== 1));

/** El paso es válido y además deja la incógnita más sola. */
export const acerca = (antes: EcuacionLineal, despues: EcuacionLineal): boolean => falta(despues) < falta(antes);

/** Valor de la incógnita en una ecuación ya resuelta. */
export const solucion = ({ a, b, c, d }: EcuacionLineal): number => limpio((d - b) / (a - c));

/** Con dos decimales a lo más; si hace falta redondear, el estudiante puede deshacer. */
const escribir = (x: number) => (Number.isInteger(x) ? 0 : Math.abs(x * 10 - Math.round(x * 10)) < 1e-6 ? 1 : 2);

function lado(m: number, n: number): string {
  if (m === 0) return num(n, escribir(n));
  const conX = `${m < 0 ? '-' : ''}${Math.abs(m) === 1 ? '' : num(Math.abs(m), escribir(m))}x`;
  return conX + conSigno(n, '', escribir(n));
}

/** La ecuación en LaTeX, sin los `$`. */
export const enTex = ({ a, b, c, d }: EcuacionLineal): string => `${lado(a, b)}=${lado(c, d)}`;

export function describir(o: Operacion): string {
  const n = num(o.numero, escribir(o.numero));
  if (o.hacer === 'dividir') return `Dividir entre $${n}$`;
  const termino = o.conX ? `${o.numero === 1 ? '' : o.numero === -1 ? '-' : n}x` : n;
  return `${o.hacer === 'sumar' ? 'Sumar' : 'Restar'} $${termino}$`;
}
