import type { PaqueteCertificacion } from '../tipos.ts';
import { contenido } from './contenido.ts';
import { discriminante, factores } from './laboratorios.ts';
import { respuestas } from './respuestas.ts';

export const paquete: PaqueteCertificacion = {
  contenido,
  respuestas,
  laboratorios: { reconoce: discriminante, resuelve: factores },
  graficas: {
    cortes: {
      trazos: [{ funcion: { tipo: 'parabola', a: 1, b: -2, c: -3 } }],
      puntos: [
        [-1, 0],
        [3, 0],
      ],
      x: [-4, 6],
      y: [-6, 9],
    },
  },
  teoria: {
    reconoce: {
      titulo: 'La forma ordenada',
      parrafos: [
        'Una ecuación cuadrática se escribe $ax^{2}+bx+c=0$, con $a\\neq0$. Antes de resolver, pasa todo a un lado para que el otro sea cero.',
      ],
      puntos: [
        'El discriminante es $\\Delta=b^{2}-4ac$.',
        'Si $\\Delta>0$, hay dos soluciones reales.',
        'Si $\\Delta=0$, hay una sola.',
        'Si $\\Delta<0$, no hay soluciones reales.',
      ],
      idea: 'En la gráfica, las soluciones son los puntos donde la parábola corta al eje $x$.',
    },
    resuelve: {
      titulo: 'Dos caminos seguros',
      parrafos: ['Si encuentras los factores, es rápido. Si no, la fórmula general siempre funciona.'],
      puntos: [
        'Factorizar $x^{2}+bx+c$: busca dos números que multiplicados den $c$ y sumados den $b$.',
        'Si un producto es cero, alguno de los factores es cero.',
        'Fórmula general: $x=\\dfrac{-b\\pm\\sqrt{b^{2}-4ac}}{2a}$.',
        'Usa paréntesis cuando $b$ o $c$ sean negativos.',
      ],
      idea: 'Nunca dividas entre $x$: puedes perder la solución $x=0$.',
    },
    aplica: {
      titulo: 'La ecuación propone, el contexto decide',
      parrafos: ['Una ecuación cuadrática puede dar dos números. El problema dice cuál tiene sentido.'],
      puntos: [
        'Una longitud, un precio o una cantidad de personas no puede ser negativa.',
        'A veces las dos soluciones son positivas: usa otra condición del texto.',
        'Responde con unidades y explica por qué descartas la otra.',
      ],
      idea: 'Descartar una solución sin explicar el motivo deja la respuesta incompleta.',
    },
  },
};
