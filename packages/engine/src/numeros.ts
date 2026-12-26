/**
 * Lee un número escrito por el estudiante. Acepta punto o coma decimal, espacios
 * de miles, «S/» y «%». Devuelve `null` si no es un número.
 * Misma regla que `parseNum` del motor antiguo.
 */
export function leerNumero(texto: string): number | null {
  let t = texto
    .replace(/[−–]/g, '-')
    .replace(/\s/g, '')
    .replace(/^([+-]?)S\/\.?/i, '$1')
    .replace(/%$/, '');
  if (t.includes(',') && t.includes('.')) t = t.replaceAll(',', '');
  else if (t.split(',').length === 2) t = t.replace(',', '.');
  return /^[+-]?(\d+\.?\d*|\.\d+)$/.test(t) ? Number(t) : null;
}

/** Pone o quita el signo menos de lo que ya está escrito; con «S/» delante, también. */
export function cambiarSigno(texto: string): string {
  const [, antes = '', signo = '', resto = ''] = /^(\s*(?:S\/\.?)?\s*)([+−–-]?)(.*)$/is.exec(texto) ?? [];
  return `${antes}${signo === '' || signo === '+' ? '-' : ''}${resto}`;
}

/** Media unidad del último decimal pedido, con un margen para el error de coma flotante. */
export function toleranciaPorDecimales(decimales: number): number {
  return 0.5 * 10 ** -decimales + 1e-9;
}
