import { numeros, revisarPractica } from '../revisarPractica.ts';
import { practicaReto } from './practica.ts';

const final = (c: number, p: number, t: number) => c * Math.exp((p * t) / 100);
/** El número que vale una expresión como `$3\,000\,e^{-0.15}$`. */
const expresion = (o: string) => {
  const m = /^\$(-?)([\d\\,]+?)(?:\\,)?(-?)e\^\{(-?[\d.]+)\}\$$/.exec(o);
  const c = numeros(m?.[2] ?? '')[0] ?? NaN;
  const e = Math.exp(Number(m?.[4]));
  return m?.[3] ? c - e : (m?.[1] ? -1 : 1) * c * e;
};
/** Capital, tasa y años, en el orden en que salgan. */
const datos = (r: string) => ({
  c: numeros(/S\/\u00a0([\d\u00a0]+)/.exec(r)?.[1] ?? '')[0] ?? NaN,
  p: Number(/([\d.]+)\u00a0%/.exec(r)?.[1]),
  t: Number(/(\d+) años/.exec(r)?.[1]),
});

revisarPractica('práctica del tema 11', practicaReto, {
  'Entre el día y el techo': (r) => {
    const [, , , , dia = NaN, techo = NaN] = numeros(r);
    return (o) => (numeros(o)[0] ?? 0) > dia && (numeros(o)[0] ?? 0) < techo;
  },
  'El monto máximo': (r) => {
    const { c, p, t } = datos(r);
    return final(c, p, t);
  },
  'El interés ganado': (r) => {
    const { c, p, t } = datos(r);
    return final(c, p, t) - c;
  },
  'Por cuánto se multiplica': (r) => {
    const { p, t } = datos(r);
    return (o) => Math.abs(Number(/\{([\d.]+)\}/.exec(o)?.[1]) - (p * t) / 100) < 1e-9;
  },
  'Cuánto depositar hoy': (r) => {
    const { c, p, t } = datos(r);
    return final(c, -p, t);
  },
  'Avanzar o retroceder': (r) => {
    const { c, p, t } = datos(r);
    return (o) => Math.abs(expresion(o) - final(c, -p, t)) < 0.01;
  },
  'Revisa la promesa': (r) => {
    const [p = NaN, c = NaN, promesa = NaN, t = NaN] = numeros(r);
    return (o) => o.startsWith(promesa <= final(c, p, t) ? 'Es posible: no pasa' : 'Es exagerada');
  },
  'Tasa efectiva': (r) => 100 * Math.exp(datos(r).p / 100) - 100,
  'Continuo contra anual': (r) => {
    const [c = NaN, t = NaN, p = NaN, q = NaN] = numeros(r);
    const dif = final(c, p, t) - c * (1 + q / 100) ** t;
    return (o) => Math.abs(dif) > 0.01 && o === (dif > 0 ? 'El Banco Continuo' : 'El Banco Anual');
  },
});
