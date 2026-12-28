import { conSignos, numeros, revisarPractica } from '../revisarPractica.ts';
import { practicaReto } from './practica.ts';

const captura = (r: string, e: RegExp) => (e.exec(r.replaceAll('\\,', '')) ?? []).slice(1).map(Number);

revisarPractica('práctica del tema 12', practicaReto, {
  'De logaritmo a potencia': (r) => {
    const [b, n, k] = captura(r, /log_\{(\d+)\}\((\d+)\)=(\d+)/);
    return (o) => {
      const m = captura(o, /^\$(\d+)\^\{(\d+)\}=(\d+)\$$/);
      return m[0] === b && m[1] === k && m[2] === n;
    };
  },
  'Halla el exponente': (r, e) => Math.log(numeros(e)[0] ?? NaN) / Math.log(numeros(r)[0] ?? NaN),
  'El dominio de un logaritmo': (r) => {
    const h = conSignos(/x([+-]\d+)/.exec(r)?.[1]?.replace('+', '') ?? '')[0] ?? NaN;
    return (o) => o === `$x>${-h}$`;
  },
  'Deja sola la potencia': (r) => {
    const [a = NaN, , c = NaN, d = NaN] = captura(r, /\$(\d+)\((\d+)\^\{x\}-(\d+)\)=(\d+)/);
    return d / a + c;
  },
  'Baja el exponente': (r) => {
    const [b = NaN, v = NaN] = captura(r, /(\d+)\^\{x\}=(\d+)/);
    return Math.log10(v) / Math.log10(b);
  },
  'La incógnita dentro': (r) => {
    const m = /x([+-]\d+)\)=(\d)/.exec(r);
    return 10 ** Number(m?.[2]) - Number(m?.[1]);
  },
  'Despeja el exponente': (r) => {
    const [b, m] = captura(r, /\$([\d.]+)\^\{t\}=([\d.]+)\$/);
    return (o) => {
      const [x, y] = captura(o, /\\dfrac\{\\ln\(([\d.]+)\)\}\{\\ln\(([\d.]+)\)\}/);
      return x === m && y === b;
    };
  },
  'Evalúa el modelo': (r, e) => {
    const [a = NaN, b = NaN] = captura(r, /=(\d+)-(\d+)\\log/);
    return a - b * Math.log10(1 + (numeros(e)[0] ?? NaN));
  },
  'Cuándo queda esa cantidad': (r, e) => {
    const [c = NaN, k = NaN] = captura(r, /=(\d+)e\^\{-([\d.]+)x\}/);
    return -Math.log((numeros(e)[0] ?? NaN) / c) / k;
  },
  'En qué momento': (r, e) => {
    const [a = NaN, b = NaN, h = NaN] = captura(r, /=(\d+)-(\d+)\\log\(t\+(\d+)\)/);
    return 10 ** ((a - (numeros(e)[0] ?? NaN)) / b) - h;
  },
});
