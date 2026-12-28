import { numeros, revisarPractica } from '../revisarPractica.ts';
import { practicaReto } from './practica.ts';

const seguidos = (r: string) => numeros(r.slice(r.indexOf(':')));
const iguales = (x: readonly number[]) => x.every((v) => Math.abs(v - (x[0] ?? NaN)) < 1e-9);
const pares = (x: readonly number[], f: (a: number, b: number) => number) =>
  x.slice(1).map((b, i) => f(x[i] ?? NaN, b));

revisarPractica('práctica del tema 9', practicaReto, {
  'Elige el modelo': (r) => {
    const [n = NaN, p = NaN] = numeros(r);
    return (o) => {
      const [c = NaN, b = NaN] = numeros(o);
      return c === n && Math.abs(b - (1 + p / 100)) < 1e-9;
    };
  },
  'El factor cuando se pierde': (r) => {
    const p = numeros(r)[0] ?? NaN;
    return (o) => !o.includes('-') && Math.abs((numeros(o)[0] ?? NaN) - (1 - p / 100)) < 1e-9;
  },
  'Reconoce el patrón': (r) => {
    const x = seguidos(r);
    const suma = iguales(pares(x, (a, b) => b - a));
    const factor = iguales(pares(x, (a, b) => b / a));
    const sube = (x[1] ?? 0) > (x[0] ?? 0);
    return (o) =>
      suma
        ? o.startsWith('Aumenta la misma')
        : factor && o === `Se multiplica por el mismo factor y ${sube ? 'crece' : 'baja'}`;
  },
  'Proyecta la población': (r, e) => {
    const [n = NaN, p = NaN] = numeros(r);
    return n * (1 + p / 100) ** (numeros(e)[0] ?? NaN);
  },
  'Vuelve al inicio': (r) => {
    const [p = NaN, x = NaN, m = NaN] = numeros(r);
    return m / (1 + p / 100) ** x;
  },
  'Cuenta los periodos': (r, e) => {
    const meses = r.includes('trimestre') ? 3 : r.includes('bimestre') ? 2 : r.includes('semestre') ? 6 : 1;
    return ((numeros(e)[0] ?? NaN) * 12) / meses;
  },
  'Clasifica el comportamiento': (r) => {
    const d = pares(seguidos(r), (a, b) => b - a);
    const [primero = 0, , ultimo = 0] = d;
    return (o) => o === (primero < 0 ? 'Decae' : ultimo > primero ? 'Crece sin tope' : 'Se acerca a un tope');
  },
  'Dos años de pérdida': (r) => {
    const [n = NaN, p = NaN] = numeros(r);
    return n * (1 - p / 100) ** 2;
  },
  'El inicio de un modelo con tope': (r) => {
    const m = /\{([\d\\,]+)\}\{1\+(\d+)e/.exec(r);
    return (numeros(m?.[1] ?? '')[0] ?? NaN) / (1 + Number(m?.[2]));
  },
});
