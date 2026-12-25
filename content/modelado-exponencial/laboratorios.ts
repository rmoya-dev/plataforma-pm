import { curvaExponencial, type Laboratorio, type Valores } from '../tipos.ts';

const BASE = { clave: 'a', nombre: 'Base', simbolo: 'a', minimo: 0.2, maximo: 3, paso: 0.05, inicial: 2, decimales: 2 };

function lectura({ a = 2, k = 0 }: Valores, conK: boolean): string {
  const suma = k === 0 ? '' : k > 0 ? `+${k}` : `${k}`;
  if (a === 1) return `$f(x)=1^{x}${suma}$: queda una recta horizontal. Ya no es una exponencial.`;
  const rango = conK ? `, rango $(${k},+\\infty)$` : '';
  return `$f(x)=${a.toFixed(2)}^{x}${suma}$ ${a > 1 ? 'crece' : 'decrece'}. Asíntota $y=${k}$${rango}.`;
}

export const base: Laboratorio = {
  titulo: 'mueve la base',
  parametros: [BASE],
  dibujo: ({ a = 2 }) => curvaExponencial({ c: 1, b: a, k: 0, x: [-4, 4], y: [-1, 9] }),
  lectura: (v) => lectura(v, false),
};

export const desplazamiento: Laboratorio = {
  titulo: 'sube y baja la curva',
  parametros: [
    BASE,
    { clave: 'k', nombre: 'Desplazamiento', simbolo: 'k', minimo: -4, maximo: 6, paso: 1, inicial: 0 },
  ],
  dibujo: ({ a = 2, k = 0 }) => curvaExponencial({ c: 1, b: a, k, x: [-4, 4], y: [-6, 10] }),
  lectura: (v) => lectura(v, true),
};
