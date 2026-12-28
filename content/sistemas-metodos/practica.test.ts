import { conSignos, numeros, revisarPractica } from '../revisarPractica.ts';
import { practicaReto } from './practica.ts';

const coef = (t = '') => (t === '' || t === '+' ? 1 : t === '-' ? -1 : Number(t));
/** Las ecuaciones `ax+by=c` del texto. */
const leer = (t: string) =>
  [...t.replace(/\\,/g, '').matchAll(/(-?\d*)x([+-]\d*)y=(-?\d+)/g)].map((m) => [coef(m[1]), coef(m[2]), Number(m[3])]);
const resolver = ([[a = 0, b = 0, c = 0] = [], [d = 0, e = 0, f = 0] = []]: number[][]) => {
  const det = a * e - b * d;
  return [(c * e - b * f) / det, (a * f - c * d) / det] as const;
};
const cumple = ([a = 0, b = 0, c = 0]: number[] = [], [x = 0, y = 0]: readonly number[]) => a * x + b * y === c;

revisarPractica('práctica del tema 5', practicaReto, {
  'Elige la solución': (r) => {
    const s = leer(r);
    return (o) => s.every((e) => cumple(e, conSignos(o)));
  },
  'Comprueba un par': (r) => {
    const s = leer(r);
    const [u, d] = s.map((e) => cumple(e, conSignos(r).slice(0, 2)));
    return (o) =>
      o ===
      (u && d
        ? 'Sí: cumple las dos'
        : u
          ? 'No: solo cumple la primera'
          : d
            ? 'No: solo cumple la segunda'
            : 'No: no cumple ninguna');
  },
  'Cuenta sin resolver': (r) => {
    const [[a = 0, b = 0, c = 0] = [], [d = 0, e = 0, f = 0] = []] = leer(r);
    const tipo = a * e !== b * d ? 'Una' : a * f === c * d ? 'Infinitas' : 'Ninguna';
    return (o) => o.startsWith(tipo);
  },
  'Resuelve por sustitución': (r) => resolver(leer(r))[1],
  'Resuelve por reducción': (r) => resolver(leer(r))[0],
  'Resuelve por igualación': (r) => {
    const m = /y=(\d*)x\+(\d+)\$ y \$y=(\d*)x\+(\d+)/.exec(r);
    return (Number(m?.[4]) - Number(m?.[2])) / (coef(m?.[1]) - coef(m?.[3]));
  },
  'Suma las dos ecuaciones': (r) => resolver(leer(r))[0],
  'Lee el resultado final': (r) => {
    const [izq = '', der = ''] = (/\$(.+)\$/.exec(r)?.[1] ?? '').split('=');
    const tipo = izq.includes('x') ? 'Hay una sola' : izq === der ? 'Hay infinitas' : 'No hay';
    return (o) => o.startsWith(tipo);
  },
  'Halla el precio en dos facturas': (r) => {
    const [f1 = 0, a = 0, b = 0, f2 = 0, c = 0, d = 0] = numeros(r);
    return resolver([
      [a, b, f1],
      [c, d, f2],
    ])[0];
  },
});
