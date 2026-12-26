import { describe, expect, it } from 'vitest';
import { ANTERIOR, calcular, operacionEnTex, valorEscrito } from './calculadora.ts';

/** Separa el texto en teclas, como las toca el estudiante. */
const teclas = (t: string) => t.match(/\^\(|(?:sqrt|exp|ln|log)\(|Resp|./g) ?? [];
const valor = (t: string, anterior?: number) => {
  const r = calcular(teclas(t), anterior);
  return r.estado === 'ok' ? r.valor : r.estado === 'error' ? r.mensaje : null;
};

describe('calcular', () => {
  it.each([
    ['2+3*4', 14],
    ['(2+3)*4', 20],
    ['10-4-3', 3],
    ['24/4/2', 3],
    ['-2^(2)', -4],
    ['(-2)^(2)', 4],
    ['2^(3)^(2)', 512],
    ['2^(-1)', 0.5],
    ['5*-2', -10],
    ['2(3)', 6],
    ['.5*4', 2],
    ['5.+1', 6],
    ['sqrt(16)', 4],
    ['log(1000)', 3],
    ['exp(0)', 1],
    ['ln(exp(2))', 2],
    ['0.3-0.1-0.2', 0],
    ['(2+3', 5],
  ])('%s = %d', (t, esperado) => expect(valor(t)).toBeCloseTo(esperado, 12));

  it('resuelve lo que piden los temas de exponenciales y logaritmos', () => {
    expect(valor('ln(1.5)/ln(1.05)')).toBeCloseTo(8.3104, 4);
    expect(valor('80-17log(4+1)')).toBeCloseTo(68.1175, 4);
    expect(valor('10000/(1+4exp(-0.7*5))')).toBeCloseTo(8922.33, 1);
  });

  it('usa el resultado anterior con toda su precisión', () => {
    expect(valor(`${ANTERIOR}*3`, 1 / 3)).toBe(1);
    expect(valor(`${ANTERIOR}^(2)`, -3)).toBe(9);
  });

  it('vacía no es un error', () => expect(valor('')).toBeNull());

  it.each([
    ['2+', 'incompleta'],
    ['ln(', 'incompleta'],
    ['*2', 'fuera de lugar'],
    ['2+3)', 'de más'],
    ['1.2.3', 'dos puntos'],
    ['.', 'punto decimal'],
    ['5/0', 'dividir entre cero'],
    ['0^(-1)', 'dividir entre cero'],
    ['ln(0)', 'mayor que cero'],
    ['log(-5)', 'mayor que cero'],
    ['sqrt(-4)', 'raíz cuadrada'],
    ['(-8)^(0.5)', 'número real'],
    ['10^(400)', 'demasiado grande'],
  ])('%s explica el error', (t, mensaje) => expect(valor(t)).toContain(mensaje));
});

it.each([
  ['1.02^(3)*2', '1.02^{3}\\times 2'],
  ['2^(', '2^{\\square}'],
  ['sqrt()', '\\sqrt{\\square}'],
  ['ln(1.5)/2', '\\ln\\left(1.5\\right)\\div 2'],
  ['2(3', '2\\left(3\\right)'],
  ['exp(-1)', 'e^{-1}'],
  ['2)', '2)'],
])('escribe «%s» en LaTeX', (t, tex) => expect(operacionEnTex(teclas(t))).toBe(tex));

it.each([
  [8.310386222520567, '8.31038622'],
  [0.1 + 0.2, '0.3'],
  [23594.331234567, '23594.33123'],
  [-50000, '-50000'],
  [0, '0'],
  [1e-12, null],
  [1e30, null],
])('%d se escribe %s', (v, t) => expect(valorEscrito(v)).toBe(t));
