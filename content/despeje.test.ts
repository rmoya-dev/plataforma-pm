import { expect, it } from 'vitest';
import { acerca, describir, enTex, operar, resuelta, solucion } from './despeje.ts';

const inicio = { a: 4, b: -3, c: 2, d: 9 };

it('despeja paso a paso y reconoce el final', () => {
  const uno = operar(inicio, { hacer: 'restar', numero: 2, conX: true });
  expect(uno && enTex(uno)).toBe('2x-3=9');
  const dos = uno && operar(uno, { hacer: 'sumar', numero: 3, conX: false });
  expect(dos && enTex(dos)).toBe('2x=12');
  expect(dos && resuelta(dos)).toBe(false);
  const tres = dos && operar(dos, { hacer: 'dividir', numero: 2 });
  expect(tres && enTex(tres)).toBe('x=6');
  expect(tres && resuelta(tres)).toBe(true);
});

it('se puede dividir entre un número negativo', () => {
  const x = operar({ a: -2, b: 0, c: 0, d: 6 }, { hacer: 'dividir', numero: -2 });
  expect(x && enTex(x)).toBe('x=-3');
  expect(x && resuelta(x)).toBe(true);
});

it('también vale dejar la incógnita a la derecha', () => {
  expect(resuelta({ a: 0, b: 6, c: 1, d: 0 })).toBe(true);
  expect(resuelta({ a: 1, b: 0, c: 1, d: 0 })).toBe(false);
});

it('escribe negativos, decimales y ceros, y no divide entre cero', () => {
  expect(operar(inicio, { hacer: 'dividir', numero: 0 })).toBeNull();
  const tercio = operar(inicio, { hacer: 'dividir', numero: 3 });
  expect(tercio && enTex(tercio)).toBe('1.33x-1=0.67x+3');
  expect(enTex({ a: -1, b: 0, c: 0, d: -2.5 })).toBe('-x=-2.5');
  expect(describir({ hacer: 'restar', numero: 1, conX: true })).toBe('Restar $x$');
  expect(describir({ hacer: 'sumar', numero: -1, conX: true })).toBe('Sumar $-x$');
  expect(describir({ hacer: 'dividir', numero: 40 })).toBe('Dividir entre $40$');
});

it('distingue el paso que ayuda del que solo mantiene la igualdad', () => {
  const e = { a: 5, b: -8, c: 2, d: 7 };
  const tras = (o: Parameters<typeof operar>[1], de = e) => operar(de, o) ?? de;
  expect(acerca(e, tras({ hacer: 'sumar', numero: 7, conX: false }))).toBe(false);
  expect(acerca(e, tras({ hacer: 'sumar', numero: 2, conX: true }))).toBe(false);
  expect(acerca(e, tras({ hacer: 'sumar', numero: 8, conX: false }))).toBe(true);
  expect(acerca(e, tras({ hacer: 'restar', numero: 2, conX: true }))).toBe(true);
  expect(solucion(e)).toBe(5);
});
