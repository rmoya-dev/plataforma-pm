import { numeros, revisarPractica } from '../revisarPractica.ts';
import { practicaReto } from './practica.ts';

const veces = (t: string) => (t.includes('doble') ? 2 : t.includes('triple') ? 3 : 4);
const dosPrecios = (r: string) => {
  const [n = 0, p = 0, q = 0, t = 0] = numeros(r);
  return (t - p * n) / (q - p);
};

revisarPractica('práctica del tema 6', practicaReto, {
  'Escribe la comparación': (r) => {
    // «el doble de A que de B»: con B = 1, A vale k. La ecuación correcta se cumple con ese par y no es la del total.
    const k = veces(r);
    return (o) => o === `$x=${k}y$`;
  },
  'Elige el sistema': (r) => {
    const [n = 0, p = 0, q = 0, t = 0] = numeros(r);
    const y = (t - p * n) / (q - p);
    const x = n - y;
    return (o) => {
      const m = /x\+y=(\d+)\$.*?\$\\;(\d+)x\+(\d+)y=(\d+)/.exec(o.replace(/\\,/g, ''));
      return !!m && x + y === Number(m[1]) && Number(m[2]) * x + Number(m[3]) * y === Number(m[4]);
    };
  },
  'Traduce la frase': (r) => {
    const [d = 0] = numeros(r);
    const ayer = 50;
    const hoy = veces(r) * ayer + (r.includes('más') ? d : -d);
    return (o) => {
      const directa = /^\$x=(\d)y([+-])(\d+)\$$/.exec(o);
      return !!directa && Number(directa[1]) * ayer + (directa[2] === '+' ? 1 : -1) * Number(directa[3]) === hoy;
    };
  },
  'Reparte el tiempo': (r) => (numeros(r)[0] ?? NaN) / (veces(r) + 1),
  'Cuenta por tipo de entrada': dosPrecios,
  'Cuenta por tipo de servicio': dosPrecios,
  'Di qué significa el par': (r) => {
    const m = /\$x\$ son las (.+?) (?:de la semana |del día )?e \$y\$, las (.+?)\. .*\((\d+),(\d+)\)/.exec(r);
    return (o) => o === `${m?.[3] ?? ''} ${m?.[1] ?? ''} y ${m?.[4] ?? ''} ${m?.[2] ?? ''}`;
  },
  'Halla la parte pura': (r) => {
    const [n = 0, p = 0] = numeros(r);
    return (n * p) / 100;
  },
  'Prepara la mezcla': (r) => {
    const [a = 0, b = 0, m = 0, c = 0] = numeros(r);
    return (m * (c - a)) / (b - a);
  },
  'Halla la edad': (r) => {
    const [suma = 0, t = 0] = numeros(r);
    return (suma - t) / 3;
  },
});
