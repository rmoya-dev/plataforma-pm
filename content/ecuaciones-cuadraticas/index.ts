import type { PaqueteCertificacion } from '../tipos.ts';
import { base, cierre, curiosidad, glosario } from './ampliacion.ts';
import { apoyos } from './apoyos.ts';
import { contenido } from './contenido.ts';
import { charla, discriminante, factores } from './laboratorios.ts';
import { practicaReto } from './practica.ts';
import { respuestas } from './respuestas.ts';

export const paquete: PaqueteCertificacion = {
  contenido,
  respuestas,
  guiado: true,
  base,
  cierre,
  curiosidad,
  glosario,
  practicaReto,
  apoyos,
  laboratorios: { reconoce: discriminante, resuelve: factores, aplica: charla },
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
      titulo: 'Una ecuación que dibuja una curva',
      parrafos: [
        'En una [[ecuación cuadrática]], la incógnita aparece al cuadrado. Su gráfica no es una recta: es una [[parábola]].',
        'Resolverla es hallar los valores de $x$ que la hacen verdadera. Puede haber dos, uno o ninguno.',
      ],
      formulas: [
        {
          tex: 'ax^{2}+bx+c=0',
          lectura: 'Forma ordenada: $a$, $b$ y $c$ son números que conoces, y $a$ no es cero.',
        },
      ],
      puntos: [
        'Las soluciones son los puntos donde la curva corta al eje $x$.',
        'Antes de resolver, pasa todo a un lado para que el otro sea cero.',
        'Cada número lleva su signo.',
      ],
      idea: 'Primero mira la gráfica: te dice cuántas soluciones esperar.',
      ampliar: [
        {
          titulo: '¿Por qué puede haber dos soluciones?',
          parrafos: [
            'Hay dos números que al cuadrado dan 9: el 3 y el $-3$. Por eso $x^{2}=9$ tiene dos soluciones.',
            'En cambio, ningún número real al cuadrado da $-9$. Por eso $x^{2}=-9$ no tiene solución real.',
          ],
        },
      ],
    },
    resuelve: {
      titulo: 'Dos caminos seguros',
      parrafos: ['Si encuentras los factores, es rápido. Si no aparecen, la fórmula general siempre funciona.'],
      formulas: [
        {
          tex: 'x=\\dfrac{-b\\pm\\sqrt{b^{2}-4ac}}{2a}',
          lectura: 'Fórmula general. Con el signo más obtienes una solución y con el menos, la otra.',
        },
      ],
      puntos: [
        'Para factorizar $x^{2}+bx+c$, busca dos números que multiplicados den $c$ y sumados den $b$.',
        'Si un producto es cero, alguno de los factores es cero.',
        'Usa paréntesis cuando $b$ o $c$ sean negativos.',
        'Comprueba cada solución en la ecuación original.',
      ],
      idea: 'Nunca dividas entre $x$: podría valer cero.',
      ampliar: [
        {
          titulo: '¿Cuándo conviene cada camino?',
          parrafos: [
            'Prueba primero a factorizar si los números son pequeños y delante de $x^{2}$ no hay ningún número.',
            'Si en un minuto no encuentras los factores, usa la fórmula. No significa que hayas hecho algo mal: a veces no son números enteros.',
          ],
        },
      ],
    },
    aplica: {
      titulo: 'La ecuación propone, el contexto decide',
      parrafos: ['Una ecuación cuadrática puede dar dos números. El problema dice cuál tiene sentido.'],
      puntos: [
        'Escribe qué representa $x$ y en qué unidad.',
        'Una longitud, un precio o una cantidad de personas no puede ser negativa.',
        'A veces las dos soluciones son positivas: usa otra condición del texto.',
        'Responde con unidades y explica por qué descartas la otra.',
      ],
      idea: 'Descartar una solución sin explicar el motivo deja la respuesta incompleta.',
    },
  },
};
