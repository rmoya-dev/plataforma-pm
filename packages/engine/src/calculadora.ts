/**
 * Calculadora científica: lee la operación tecla por tecla y la resuelve sin `eval`,
 * que la política de seguridad del sitio no permite. Migrada de `calcEval` (legacy).
 */

export type Tecla = string;

/** Resultado anterior: se usa con toda su precisión, no con lo que se ve en pantalla. */
export const ANTERIOR = 'Resp';

export type Calculo = { estado: 'vacio' } | { estado: 'ok'; valor: number } | { estado: 'error'; mensaje: string };

const PIEZA = /\d+\.?\d*|\.\d+|Resp|sqrt|exp|log|ln|[()+\-*/^]/g;
const esNumero = (p: string | undefined): p is string => p !== undefined && /^[\d.]/.test(p);

/** Un paréntesis sin cerrar al final se cierra solo, como en una calculadora de mano. */
export function calcular(teclas: readonly Tecla[], anterior = 0): Calculo {
  const texto = teclas.join('');
  if (texto === '') return { estado: 'vacio' };
  const piezas = texto.match(PIEZA) ?? [];
  if (piezas.join('') !== texto) return { estado: 'error', mensaje: 'Revisa el punto decimal.' };
  let i = 0;

  const falla = (mensaje: string): never => {
    throw new SyntaxError(mensaje);
  };
  function cerrar(): void {
    if (i < piezas.length && piezas[i++] !== ')') falla('Falta cerrar un paréntesis.');
  }
  function atomo(): number {
    const p = piezas[i++];
    if (p === undefined) return falla('La operación está incompleta.');
    if (esNumero(p)) {
      if (esNumero(piezas[i])) falla('Hay un número con dos puntos decimales.');
      return Number(p);
    }
    if (p === ANTERIOR) return anterior;
    if (p === '(') {
      const v = suma();
      cerrar();
      return v;
    }
    if (p === 'sqrt' || p === 'exp' || p === 'ln' || p === 'log') {
      if (piezas[i++] !== '(') falla('Después de esa función va un paréntesis.');
      const v = suma();
      cerrar();
      if (p === 'exp') return Math.exp(v);
      if (p === 'sqrt') return v < 0 ? falla('No hay raíz cuadrada real de un número negativo.') : Math.sqrt(v);
      if (v <= 0) return falla('El logaritmo necesita un número mayor que cero.');
      return p === 'ln' ? Math.log(v) : Math.log10(v);
    }
    return falla('Revisa la operación: hay un signo fuera de lugar.');
  }
  /** El signo se aplica después de la potencia: −2² es −4. */
  function conSigno(): number {
    if (piezas[i] === '-') {
      i++;
      return -conSigno();
    }
    const base = atomo();
    if (piezas[i] !== '^') return base;
    i++;
    const exponente = conSigno();
    if (base === 0 && exponente < 0) falla('No se puede dividir entre cero.');
    return base ** exponente;
  }
  function producto(): number {
    let v = conSigno();
    for (;;) {
      const p = piezas[i];
      if (p === '*') {
        i++;
        v *= conSigno();
      } else if (p === '/') {
        i++;
        const d = conSigno();
        if (d === 0) falla('No se puede dividir entre cero.');
        v /= d;
      } else if (p !== undefined && !'+-)^'.includes(p)) {
        // Sin signo entre dos valores, se multiplican: 2(3) o 5ln(2).
        v *= conSigno();
      } else return v;
    }
  }
  function suma(): number {
    let v = producto();
    while (piezas[i] === '+' || piezas[i] === '-') {
      const signo = piezas[i++] === '+' ? 1 : -1;
      const otro = signo * producto();
      const r = v + otro;
      // 0.3 − 0.1 − 0.2 es cero, aunque la coma flotante deje un residuo.
      v = Math.abs(r) < 1e-14 * Math.max(Math.abs(v), Math.abs(otro)) ? 0 : r;
    }
    return v;
  }

  try {
    const valor = suma();
    if (i < piezas.length) falla('Hay un paréntesis de cierre de más.');
    if (Number.isNaN(valor)) falla('Esa operación no da un número real.');
    if (!Number.isFinite(valor)) falla('El resultado es demasiado grande.');
    return { estado: 'ok', valor };
  } catch (e) {
    if (e instanceof SyntaxError) return { estado: 'error', mensaje: e.message };
    throw e;
  }
}

/** La operación en LaTeX, sin los `$`. Lo que falta escribir en una potencia o una raíz se ve como un cuadro. */
export function operacionEnTex(teclas: readonly Tecla[]): string {
  const cierres: string[] = [];
  let tex = '';
  let vacio = false;
  const abrir = (inicio: string, cierre: string) => {
    tex += inicio;
    cierres.push(cierre);
  };
  for (const t of teclas) {
    const esCierre = t === ')';
    if (vacio && esCierre && cierres.at(-1) === '}') tex += '\\square';
    if (esCierre) tex += cierres.pop() ?? ')';
    else if (t === '^(') abrir('^{', '}');
    else if (t === 'exp(') abrir('e^{', '}');
    else if (t === 'sqrt(') abrir('\\sqrt{', '}');
    else if (t === 'ln(' || t === 'log(') abrir(`\\${t.slice(0, -1)}\\left(`, '\\right)');
    else if (t === '(') abrir('\\left(', '\\right)');
    else if (t === '*') tex += '\\times ';
    else if (t === '/') tex += '\\div ';
    else if (t === ANTERIOR) tex += '\\text{Resp}';
    else tex += t;
    vacio = t.endsWith('(');
  }
  if (vacio && cierres.at(-1) === '}') tex += '\\square';
  return tex + cierres.reverse().join('');
}

/**
 * El valor con diez cifras y hasta ocho decimales, listo para pasarlo a una respuesta.
 * `null` si es tan grande o tan pequeño que no se puede escribir así.
 */
export function valorEscrito(valor: number): string | null {
  const t = String(Number(Number(valor.toPrecision(10)).toFixed(8)));
  return t.includes('e') || (t === '0' && valor !== 0) ? null : t;
}
