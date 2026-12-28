import { conSignos, numeros, revisarPractica } from '../revisarPractica.ts';
import { practicaReto } from './practica.ts';

const veces = (t: string) => (t.includes('doble') ? 2 : t.includes('triple') ? 3 : 4);
/** Los coeficientes de `ax+by+cz=d`. */
const plano = (t: string) => {
  const [izq = '', der = ''] = t.replace(/\\,|\\;/g, '').split('=');
  const c = (letra: string) => {
    const m = new RegExp(`([+-]?\\d*)${letra}`).exec(izq);
    return !m ? 0 : m[1] === '' || m[1] === '+' ? 1 : m[1] === '-' ? -1 : Number(m[1]);
  };
  return [c('x'), c('y'), c('z'), Number(der)] as const;
};
const formulas = (t: string) => [...t.matchAll(/\$([^$]*=[^$]*)\$/g)].map((m) => plano(m[1] ?? ''));

revisarPractica('práctica del tema 7', practicaReto, {
  'Escribe la comparación en orden': (r) => {
    const d = numeros(r)[0] ?? NaN;
    // Con z = 7 debe haber 7 + d de lo otro.
    return (o) => {
      const [a, b, c, e] = plano(o.replaceAll('$', ''));
      const enOrden = !/=\d+z/.test(o);
      return enOrden && a === 0 && b * (7 + d) + c * 7 === e;
    };
  },
  'Reconoce el presupuesto': (r) => {
    const [p, q, s, , t] = numeros(r);
    return (o) => JSON.stringify(plano(o.replaceAll('$', ''))) === JSON.stringify([p, q, s, t]);
  },
  '¿Alcanzan los datos?': (r) => {
    const n = numeros(r);
    const tipo = r.includes('de penales que') ? (n.length === 1 ? 'No: falta' : 'Sí: hay tres') : 'No: los datos';
    if (tipo === 'No: los datos' && (n[1] ?? 0) + (n[2] ?? 0) + (n[3] ?? 0) === n[0]) return () => false;
    return (o) => o.startsWith(tipo);
  },
  'Sube la escalera': (r) => {
    const [u, d, t] = formulas(r);
    if (!u || !d || !t) return NaN;
    const z = t[3] / t[2];
    const y = d[3] - d[2] * z;
    return u[3] - u[1] * y - u[2] * z;
  },
  'Elimina la x': (r) => {
    const [u, d] = formulas(r);
    const k = -(conSignos(/por \$(-\d+)\$/.exec(r)?.[1] ?? '')[0] ?? NaN);
    const queda = u && d ? d.map((v, i) => v - k * (u[i] ?? NaN)) : [];
    return (o) => queda[0] === 0 && JSON.stringify(plano(o.replaceAll('$', ''))) === JSON.stringify(queda);
  },
  'Dos cantidades iguales': (r) => {
    const [n = 0, p = 0, q = 0, s = 0, t = 0] = numeros(r);
    return (t - p * n) / (q + s - 2 * p);
  },
  'Revisa la propuesta': (r) => {
    const v = conSignos(/\((\d+,\d+,\d+)\)/.exec(r)?.[1] ?? '');
    const falla = formulas(r).findIndex((e) => e[0] * (v[0] ?? 0) + e[1] * (v[1] ?? 0) + e[2] * (v[2] ?? 0) !== e[3]);
    return (o) =>
      o ===
      (['Sí: cumple las tres', 'No: falla en la primera', 'No: falla en la segunda', 'No: falla en la tercera'][
        falla + 1
      ] ?? '');
  },
  'Lee la última ecuación': (r) => {
    const [, , c, d] = formulas(r)[0] ?? [0, 0, NaN, NaN];
    return (o) => o.startsWith(c !== 0 ? 'Una' : d === 0 ? 'Infinitas' : 'Ninguna');
  },
  'Reemplaza la suma completa': (r) => {
    const [n = 0, m = 0] = numeros(r);
    return (veces(r) * n) / (veces(r) + m);
  },
});
