import { describe, expect, it } from 'vitest';
import { azarCon, crearPractica } from '../practica.ts';
import { practicaReto } from './practica.ts';

/** Vuelve a resolver cada ejercicio a partir de lo que lee el estudiante, sin usar los números con que se armó. */
let semilla = 11;
const azar = azarCon(() => (semilla = (semilla * 48271) % 2147483647) / 2147483647);
const numeros = (t: string) =>
  [...t.replace(/[\u00a0]|\\,(?=\d)/g, '').matchAll(/\d+(\.\d+)?/g)].map((m) => Number(m[0]));

const cuantas = (r: string) => {
  const [fijo = 0, hora = 0, total = 0] = numeros(r);
  return (total - fijo) / hora;
};
const { investigador = [], terreno = [], porcentajes = [], ...numericos } = practicaReto;

const resolver: Record<string, (relato: string, enunciado: string) => number> = {
  'Deja sola la incógnita': (r) => {
    const [a = 0, b = 0, c = 0] = numeros(r);
    return (c - b) / a;
  },
  'La incógnita está en los dos lados': (r) => {
    const m = /\$(\d+)x-(\d+)=(\d+)x(?:([+-])(\d+))?\$/.exec(r);
    if (!m) throw new Error(r);
    const d = Number(m[5] ?? 0) * (m[4] === '-' ? -1 : 1);
    return (d + Number(m[2])) / (Number(m[1]) - Number(m[3]));
  },
  '¿Cuántas sesiones fueron?': cuantas,
  '¿Cuántas reuniones fueron?': cuantas,
  '¿Cuántas audiencias fueron?': cuantas,
  'Quita el impuesto': (r) => (numeros(r)[0] ?? 0) / 1.18,
  'Ganancia sobre la venta': (r) => {
    const [costo = 0, g = 0] = numeros(r);
    return costo / (1 - g / 100);
  },
  'El valor de un bien usado': (r, e) => {
    const [precio = 0, vida = 0] = numeros(r);
    return precio * (1 - (numeros(e)[0] ?? 0) / vida);
  },
  'Ganancia sobre el costo': (r) => {
    const [costo = 0, g = 0] = numeros(r);
    return costo * (1 + g / 100);
  },
  '¿Cuántos eran antes?': (r) => {
    const [p = 0, ahora = 0] = numeros(r);
    return ahora / (1 - p / 100);
  },
  '¿Qué porcentaje subió?': (r) => {
    const [antes = 0, ahora = 0] = numeros(r);
    return (ahora / antes - 1) * 100;
  },
  '¿Cuánto costó cuando era nuevo?': (r) => {
    const [vida = 0, t = 0, hoy = 0] = numeros(r);
    return hoy / (1 - t / vida);
  },
};

/** Expresión en LaTeX → su valor para un `x` dado. */
function valor(tex: string, x: number): number {
  const js = tex
    .replaceAll('$', '')
    .replace(/(\d)x/g, '$1*x')
    .replace(/(\d)\(/g, '$1*(')
    .replace('\\cdot', '*');
  return Number(new Function('x', `return ${js}`)(x));
}

describe('práctica del tema 1', () => {
  it('las respuestas numéricas salen de resolver lo que dice el enunciado', () => {
    const vistos = new Set<string>();
    for (const g of Object.values(numericos).flat())
      for (let n = 0; n < 200; n++) {
        const { reto, clave } = crearPractica(g, azar);
        const c = clave.pasos.practica;
        if (c?.tipo !== 'numero') throw new Error(reto.titulo);
        vistos.add(reto.titulo);
        expect(resolver[reto.titulo]?.(reto.relato, reto.pasos[0]?.enunciado ?? ''), reto.relato).toBeCloseTo(
          c.valor,
          6,
        );
      }
    expect([...vistos].sort()).toEqual(Object.keys(resolver).sort());
  });

  it('en las alternativas, solo la correcta da el resultado esperado', () => {
    for (const [i, g] of [investigador, porcentajes, terreno].flatMap((l, i) => l.map((g) => [i, g] as const)))
      for (let n = 0; n < 200; n++) {
        const { reto } = crearPractica(g, azar);
        const paso = reto.pasos[0];
        if (paso?.tipo !== 'opciones') throw new Error(reto.titulo);
        const [a = 0, b = 0] = numeros(reto.relato);
        const x = 37;
        const cumple = paso.opciones.map(({ texto }) => {
          if (i === 0) return Math.abs(valor(texto, x) - (a + b * x)) < 1e-6;
          if (i === 1)
            return Math.abs(valor(texto, x) - x * (1 + ((reto.relato.includes('sube') ? 1 : -1) * a) / 100)) < 1e-6;
          // El lote: la ecuación se cumple con el ancho verdadero.
          const [izquierda = '', derecha = ''] = texto.replaceAll('$', '').split('=');
          return Math.abs(valor(izquierda, b / 2 - a) - Number(derecha)) < 1e-6;
        });
        expect(cumple, reto.relato).toEqual([true, false, false, false]);
      }
  });
});
