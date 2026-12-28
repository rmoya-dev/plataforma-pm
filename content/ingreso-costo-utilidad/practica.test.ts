import { numeros, revisarPractica } from '../revisarPractica.ts';
import { practicaReto } from './practica.ts';

const igual = (esperado: string) => (o: string) => o.replace(/[$\u00a0]|\\,/g, '') === esperado;

revisarPractica('práctica del tema 3', practicaReto, {
  'Encuentra el costo variable': () => (o) => /de cada (paciente|expediente|caso)$/.test(o),
  'Escribe la función costo': (r) => {
    const [, v = 0, f = 0] = numeros(r);
    return igual(`C=${v}n+${f}`);
  },
  'Escribe la función utilidad': (r) => {
    const [i = 0, v = 0, f = 0] = numeros(r);
    return igual(`U=${i - v}n-${f}`);
  },
  '¿Gana o pierde?': (r) => {
    const [p = 0, v = 0, f = 0, n = 0] = numeros(r);
    const u = p * n - (v * n + f);
    return igual(`${u > 0 ? 'Gana' : 'Pierde'} S/${Math.abs(u)}`);
  },
  'Ni gana ni pierde': (r) => {
    const [i = 0, v = 0, f = 0] = numeros(r);
    return f / (i - v);
  },
  'Llega a una ganancia': (r) => {
    const [m = 0, f = 0, g = 0] = numeros(r);
    return (f + g) / m;
  },
  'El precio para un local pequeño': (r) => {
    const [cupo = 0, v = 0, f = 0] = numeros(r);
    return (v * cupo + f) / cupo;
  },
  'Dos contratos que cuestan lo mismo': (r) => {
    const [f = 0, a = 0, b = 0] = numeros(r);
    return f / (b - a);
  },
  'Recomienda un contrato': (r) => {
    const [f = 0, a = 0, b = 0, x = 0] = numeros(r);
    const [planA, planB] = [f + a * x, b * x];
    return (o) => planA !== planB && o === (planA < planB ? 'El Plan A' : 'El Plan B');
  },
  'Ventas para una meta': (r) => {
    const [p = 0, v = 0, f = 0, g = 0] = numeros(r);
    return (f + g) / (p - v);
  },
  'Cuánto se pierde': (r) => {
    const [p = 0, v = 0, f = 0, x = 0] = numeros(r);
    return f - (p - v) * x;
  },
});
