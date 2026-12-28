import { numeros, revisarPractica, type Resolver } from '../revisarPractica.ts';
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
const factor = (p: number, n: number, t: number) => (1 + p / (100 * n)) ** (n * t);

const compara: Resolver = (r) => {
  const t = numeros(r)[1] ?? NaN;
  const [a = '', b = ''] = r.slice(r.indexOf('El Banco A')).split('El Banco B');
  const rinde = (x: string) => factor(numeros(x)[0] ?? NaN, veces(x), t);
  const mejor = rinde(a) > rinde(b) ? 'El Banco A' : 'El Banco B';
  return (o) => o === mejor && Math.abs(rinde(a) - rinde(b)) > 1e-7;
};

revisarPractica('práctica del tema 10', practicaReto, {
  'El interés del segundo año': (r) => {
    const [c = NaN, p = NaN] = numeros(r);
    return (c * (1 + p / 100) * p) / 100;
  },
  'Lee los montos': (r) => {
    const [, , , a = NaN, b = NaN, c = NaN] = numeros(r);
    const p = Math.round((b / a - 1) * 100);
    return (o) => o === `${Math.abs(c - b - (b - a)) < 0.5 ? 'Simple' : 'Compuesto'}, al ${p}\u00a0%`;
  },
  'Compuesto menos simple': (r) => {
    const [c = NaN, p = NaN, t = NaN] = numeros(r);
    return c * factor(p, 1, t) - c * (1 + (p * t) / 100);
  },
  'Cuenta las capitalizaciones': (r, e) => ((numeros(e)[0] ?? NaN) * 12) / (numeros(r)[0] ?? 1),
  'Calcula el monto': (r) => {
    const [c = NaN, p = NaN, t = NaN] = numeros(r);
    return c * factor(p, veces(r), t);
  },
  'Cuánto depositar hoy': (r) => {
    const [m = NaN, t = NaN, p = NaN] = numeros(r);
    return m / factor(p, veces(r), t);
  },
  'La fórmula correcta': (r) => {
    const [c = NaN, p = NaN, t = NaN] = numeros(r);
    return (o) => {
      const x = numeros(o);
      const base = o.includes('dfrac') ? 1 + (x[2] ?? NaN) / (x[3] ?? NaN) : 1 + (x[2] ?? NaN);
      return Math.abs((x[0] ?? NaN) * base ** (x.at(-1) ?? NaN) - c * factor(p, veces(r), t)) < 0.01;
    };
  },
  'Misma tasa, distinta frecuencia': compara,
  'Tasa contra frecuencia': compara,
});
