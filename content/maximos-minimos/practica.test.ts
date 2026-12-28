import { conSignos, numeros, revisarPractica } from '../revisarPractica.ts';
import { practicaReto } from './practica.ts';

/** Coeficientes de `f(x)=ax^{2}+bx+c`, leídos del texto. */
const leer = (r: string): [number, number, number] => {
  const m = /\(x\)=(-?\d*)x\^\{2\}([+-]\d+)x([+-]\d+)/.exec(r.replace(/\\,/g, ''));
  const a = m?.[1] === '-' ? -1 : m?.[1] === '' ? 1 : Number(m?.[1]);
  return [a, Number(m?.[2]), Number(m?.[3])];
};
const donde = (r: string) => {
  const [a, b] = leer(r);
  return -b / (2 * a);
};
const en = (r: string, x: number) => {
  const [a, b, c] = leer(r);
  return a * x * x + b * x + c;
};

revisarPractica('práctica del tema 4', practicaReto, {
  'Halla el vértice en los valores': (r) => {
    const n = numeros(r.replace(/,/g, ' '));
    const [xs, ys] = [n.slice(0, 5), n.slice(5, 10)];
    const i = ys.findIndex((_, j) => ys[j - 1] === ys[j + 1] && ys[j - 2] === ys[j + 2] && j === 2);
    return (o) => JSON.stringify(numeros(o)) === JSON.stringify([xs[i], ys[i]]);
  },
  '¿Máximo o mínimo?': (r) => {
    const [a] = leer(r);
    return (o) => o.startsWith(a < 0 ? 'Un máximo, ' : 'Un mínimo, ');
  },
  'Léelo en la fórmula': (r) => {
    const [dentro = 0, fuera = 0] = conSignos(r.replace(/\+/g, ' '));
    return (o) => JSON.stringify(conSignos(o)) === JSON.stringify([-dentro, fuera]);
  },
  'Halla dónde ocurre el máximo': donde,
  'Halla el costo mínimo': (r) => en(r, donde(r)),
  'Corrige el vértice': (r) => {
    const h = donde(r);
    return (o) => JSON.stringify(conSignos(o)) === JSON.stringify([h, en(r, h)]);
  },
  'Di qué significa el vértice': (r) => {
    const [h, k] = numeros(r);
    return (o) => o.includes('máximo') && JSON.stringify(numeros(o)) === JSON.stringify([h, k]);
  },
  'Después del máximo': (r, e) => en(r, numeros(e)[0] ?? NaN),
  'El precio que más ingresa': (r) => {
    const [precio = 0, van = 0, sube = 0, faltan = 0] = numeros(r);
    let mejor = [0, 0];
    for (let x = 0; x <= van / faltan; x++) {
      const ingreso = (precio + sube * x) * (van - faltan * x);
      if (Math.abs(ingreso - en(r, x)) > 1e-6) return NaN;
      if (ingreso > (mejor[1] ?? 0)) mejor = [precio + sube * x, ingreso];
    }
    return mejor[0] ?? NaN;
  },
});
