import { conSignos, numeros, revisarPractica } from '../revisarPractica.ts';
import { practicaReto } from './practica.ts';

const sinEspacios = (t: string) => t.replace(/\\,|\s/g, '');

revisarPractica('práctica del tema 8', practicaReto, {
  '¿Cuál crece?': () => (o) => (numeros(o)[0] ?? 0) > 1,
  'Queda una parte': (r) => {
    const p = numeros(r)[0] ?? NaN;
    return (p * p) / 100;
  },
  'La altura en cero': (r) => 1 + (numeros(r)[1] ?? NaN),
  'Rango y asíntota': (r) => {
    const k = conSignos(/\^\{x\}([+-]\d+)/.exec(r)?.[1] ?? '')[0] ?? NaN;
    return (o) => sinEspacios(o).includes(`(${k},+\\infty)`) && o.includes(`y=${k}$`);
  },
  'Dominio y rango': (r) => {
    const k = /\+(\d+)\$/.exec(r)?.[1] ?? '';
    return (o) => o.startsWith('Dominio $\\mathbb{R}$') && o.includes(`Rango $(${k},+`);
  },
  'Hacia dónde tiende': (r) => Number(/=(\d+)\+/.exec(r)?.[1]),
  'Evalúa el modelo': (r) => {
    const m = /=(\d+)\\cdot(\d+)\^/.exec(r);
    return Number(m?.[1]) * Number(m?.[2]) ** 2;
  },
  'Reemplaza en el exponente': (r, p) => {
    const m = /=(\d+)e\^\{-(0\.\d)t\}/.exec(r);
    const t = Number(/R\((\d+)\)/.exec(p)?.[1]);
    const e = (Number(m?.[2]) * t).toFixed(1);
    return (o) => o === `$${m?.[1] ?? ''}e^{-${e}}$`;
  },
  'Cuánto queda': (r, p) => {
    const m = /=(\d+)e\^\{-(0\.\d)t\}/.exec(r);
    return Number(m?.[1]) * Math.exp(-Number(m?.[2]) * Number(/las (\d+) horas/.exec(p)?.[1]));
  },
});
