/** Miles separados con espacio, como en el resto del curso. */
function agrupar(x: number, decimales: number, espacio: string): string {
  const [entero = '', decimal] = Math.abs(x).toFixed(decimales).split('.');
  const miles = entero.replace(/\B(?=(\d{3})+$)/g, espacio);
  const negativo = x < 0 && Number(x.toFixed(decimales)) !== 0;
  return `${negativo ? '-' : ''}${miles}${decimal ? `.${decimal}` : ''}`;
}

/** Para escribir dentro de `$…$`. */
export const num = (x: number, decimales = 0): string => agrupar(x, decimales, '\\,');

/** Número en texto corriente, con los miles separados. */
export const numero = (x: number, decimales = 0): string => agrupar(x, decimales, '\u00a0');

/** Soles en texto corriente. El espacio no permite cortar la línea. */
export const soles = (x: number, decimales = 2): string => `S/\u00a0${agrupar(x, decimales, '\u00a0')}`;

/** Término con signo, para armar expresiones: `+3`, `-3` o nada si es cero. */
export const conSigno = (x: number, resto = '', decimales = 0): string => {
  if (Number(x.toFixed(decimales)) === 0) return '';
  const n = num(Math.abs(x), decimales);
  return `${x < 0 ? '-' : '+'}${resto && Number(n) === 1 ? '' : n}${resto}`;
};

/** Soles sin céntimos si son exactos. */
export const dinero = (x: number): string => soles(x, Number.isInteger(Number(x.toFixed(2))) ? 0 : 2);

/** Primer término de una expresión: `3x`, `x` o `-x`. */
export const termino = (n: number, letra: string): string => `${n === 1 ? '' : n === -1 ? '-' : num(n)}${letra}`;
