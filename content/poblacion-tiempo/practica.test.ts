import { numeros, revisarPractica } from '../revisarPractica.ts';
import { practicaReto } from './practica.ts';

const captura = (r: string, e: RegExp) => (e.exec(r.replaceAll('\\,', '')) ?? []).slice(1).map(Number);
const tope = (r: string) => captura(r, /\{(\d+)\}\{1\+(\d+)e\^\{-([\d.]+)x\}/);

revisarPractica('práctica del tema 14', practicaReto, {
  'De la pregunta a la ecuación': (r) => {
    const [c = NaN, b = NaN, n = NaN] = numeros(r);
    return (o) => JSON.stringify(captura(o, /^\$(\d+)\\cdot(\d+)\^\{x\}=(\d+)\$$/)) === JSON.stringify([c, b, n]);
  },
  'Deja sola la potencia': (r) => {
    const [c = NaN, , n = NaN] = numeros(r);
    return n / c;
  },
  'Cuándo llega': (r) => {
    const [c = NaN, b = NaN, n = NaN] = numeros(r);
    return Math.log10(n / c) / Math.log10(b);
  },
  'Estima sin despejar': (r) => {
    const [c = NaN, b = NaN, n = NaN] = numeros(r);
    const x = Math.floor(Math.log10(n / c) / Math.log10(b));
    return (o) => o === `Entre ${x} y ${x + 1}`;
  },
  'Cuándo baja a esa cantidad': (r) => {
    const [c = NaN, p = NaN, n = NaN] = numeros(r);
    return Math.log10(n / c) / Math.log10(1 - p / 100);
  },
  'La división en su lugar': (r) => {
    const [c = NaN, n = NaN, , b = NaN] = numeros(r);
    return (o) => {
      const [x = NaN, y = NaN, z = NaN] = captura(o, /\\ln\(([\d.]+)\/([\d.]+)\)\}\{\\ln\(([\d.]+)\)/);
      return x === n && y === c && z === b;
    };
  },
  'El tiempo con base e': (r, e) => {
    const [c = NaN, k = NaN] = captura(r, /=(\d+)e\^\{([\d.]+)x\}/);
    return Math.log((numeros(e)[0] ?? NaN) / c) / k;
  },
  '¿Es alcanzable?': (r, e) => {
    const llega = (numeros(e)[0] ?? NaN) < (tope(r)[0] ?? NaN);
    return (o) => o === (llega ? 'Sí, en algún momento' : 'No: supera el tope');
  },
  'Qué operación pide': (r) => (o) =>
    o === (/«¿(Cuándo|En cuánto tiempo|Después de cuántos)/.test(r) ? 'Usar un logaritmo' : 'Calcular una potencia'),
  'El tiempo en un modelo con tope': (r, e) => {
    const [K = NaN, a = NaN, k = NaN] = tope(r);
    return -Math.log((K / (numeros(e)[0] ?? NaN) - 1) / a) / k;
  },
});
