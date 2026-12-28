import { numeros, revisarPractica } from '../revisarPractica.ts';
import { practicaReto } from './practica.ts';

const veces = (t: string) =>
  t.includes('semestre')
    ? 2
    : t.includes('trimestre')
      ? 4
      : t.includes('bimestre')
        ? 6
        : t.includes('cada mes')
          ? 12
          : 1;
/** Años para multiplicar el dinero por `q`. */
const anios = (q: number, p: number, n: number) => Math.log10(q) / Math.log10(1 + p / (100 * n)) / n;

revisarPractica('práctica del tema 13', practicaReto, {
  'Cómo se halla el tiempo': (r) => {
    const [c = NaN, p = NaN, m = NaN] = numeros(r);
    return (o) => {
      const e = /\\dfrac\{\\ln\(([\d.]+)\)\}\{\\ln\(([\d.]+)\)\}/.exec(o);
      return Math.abs(Number(e?.[1]) - m / c) < 1e-9 && Math.abs(Number(e?.[2]) - 1 - p / 100) < 1e-9;
    };
  },
  'El logaritmo de una división': (r) => {
    const [m = NaN, c = NaN] = numeros(r);
    return (o) => o === `$\\ln(${m / c})$`;
  },
  'Cuándo llega a la meta': (r) => {
    const [c = NaN, p = NaN, m = NaN] = numeros(r);
    return anios(m / c, p, 1);
  },
  'Otro capital, la misma tasa': (r) => anios(r.includes('triplica') ? 3 : 2, numeros(r)[0] ?? NaN, 1),
  'El tiempo en periodos': (r) => {
    const [c = NaN, m = NaN, p = NaN] = numeros(r);
    return anios(m / c, p, veces(r)) * veces(r);
  },
  'El tiempo en años': (r) => {
    const [c = NaN, m = NaN, p = NaN] = numeros(r);
    return anios(m / c, p, veces(r));
  },
  'Revisa el volante': (r) => {
    const [p = NaN, t = NaN] = numeros(r);
    return (o) => o.startsWith(anios(r.includes('triplica') ? 3 : 2, p, 1) <= t ? 'Es posible' : 'Es exagerada');
  },
  'Interés o monto': (r) => {
    const k = ['el doble', 'el triple', 'cuatro', 'cinco', 'seis'].findIndex((x) => r.includes(x)) + 2;
    return r.includes('interés') ? k + 1 : k;
  },
  'Años de ventaja': (r) => {
    const [p = NaN, a = NaN, b = NaN] = numeros(r);
    return (o) => {
      const [base = NaN, e = NaN] = numeros(o);
      return o.includes('^') && Math.abs(base - 1 - p / 100) < 1e-9 && e === b - a;
    };
  },
  'Quién llega primero': (r) => {
    const [c = NaN, m = NaN] = numeros(r);
    const [a = '', b = ''] = r.slice(r.indexOf('La Caja A')).split('La Caja B');
    const t = (x: string) => anios(m / c, numeros(x)[0] ?? NaN, veces(x));
    return (o) => Math.abs(t(a) - t(b)) > 1e-7 && o === (t(a) < t(b) ? 'La Caja A' : 'La Caja B');
  },
});
