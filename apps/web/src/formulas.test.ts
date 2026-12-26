import { expect, it } from 'vitest';
import { formulasConError } from './formulas.ts';

it('señala solo las fórmulas que no se pueden dibujar', () => {
  expect(formulasConError([String.raw`Halla $\frac{1}{2}$ y $x^2$`, 'sin fórmulas'])).toEqual([]);
  expect(formulasConError([String.raw`$\frac{1}{2$ y $x$`])).toEqual([String.raw`\frac{1}{2`]);
});
