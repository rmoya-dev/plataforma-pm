import { conSignos, numeros, revisarPractica } from '../revisarPractica.ts';
import { practicaReto } from './practica.ts';

const raices = (a: number, b: number, c: number) => {
  const d = Math.sqrt(b * b - 4 * a * c);
  return [(-b - d) / (2 * a), (-b + d) / (2 * a)] as const;
};

revisarPractica('práctica del tema 2', practicaReto, {
  'Lee los cortes': (r) => {
    const cortes = conSignos(r).slice(0, 2);
    return (o) => JSON.stringify(conSignos(o)) === JSON.stringify(cortes);
  },
  'Ordena y lee los coeficientes': (r) => {
    const [a = 0, b = 0, k = 0] = conSignos(r);
    return (o) => JSON.stringify(conSignos(o)) === JSON.stringify([a, b, -k]);
  },
  'Cuenta las soluciones': (r) => {
    const [b = 0, c = 0] = conSignos(r);
    const d = b * b - 4 * c;
    return (o) => o.startsWith(d > 0 ? 'Dos' : d === 0 ? 'Una' : 'Ninguna');
  },
  'Encuentra los factores': (r) => {
    const [b = 0, c = 0] = conSignos(r);
    return (o) => {
      const [p = 0, q = 0] = conSignos(o.replace(/\+/g, ''));
      return p + q === b && p * q === c;
    };
  },
  'La solución mayor': (r) => {
    const m = /2x\^\{2\}([+-]\d*)x-(\d+)=0/.exec(r);
    const b = m?.[1] === '-' ? -1 : m?.[1] === '+' ? 1 : Number(m?.[1]);
    return raices(2, b, -Number(m?.[2]))[1];
  },
  'No pierdas ninguna solución': (r) => {
    const [a = 0, b = 0] = conSignos(r);
    return b / a;
  },
  'Halla el ancho': (r) => {
    const [area = 0, d = 0] = numeros(r);
    return raices(1, d, -area)[1];
  },
  'Elige la que se puede': (r) => {
    const [b = 0, c = 0, , tope = 0] = conSignos(r);
    const posibles = raices(1, b, c).filter((x) => x <= tope);
    return posibles.length === 1 ? (posibles[0] ?? NaN) : NaN;
  },
  'Sube la renta, baja la demanda': (r) => {
    const [n = 0, renta = 0, sube = 0, sale = 0, k = 0] = numeros(r);
    return (renta + sube * k) * (n - sale * k);
  },
});
