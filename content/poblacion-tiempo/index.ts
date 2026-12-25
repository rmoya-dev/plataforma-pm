import type { PaqueteCertificacion } from '../tipos.ts';
import { contenido } from './contenido.ts';
import { llegada, declive } from './laboratorios.ts';
import { respuestas } from './respuestas.ts';

export const paquete: PaqueteCertificacion = {
  contenido,
  respuestas,
  laboratorios: { plantea: llegada, calcula: declive },
  graficas: {
    entre: {
      trazos: [{ funcion: { tipo: 'exponencial', c: 15, b: 2, k: 0 } }],
      guias: [{ y: 2000 }],
      puntos: [[0, 15]],
      x: [-1, 9],
      y: [-300, 3500],
      ejes: { x: 'horas', y: 'bacterias (la línea punteada marca 2 000)' },
    },
    comunidad: {
      trazos: [{ funcion: { tipo: 'exponencial', c: 2800, b: 0.97, k: 0 } }],
      guias: [{ y: 2000 }],
      puntos: [[0, 2800]],
      x: [-3, 50],
      y: [-300, 3100],
      ejes: { x: 'años', y: 'pobladores (la línea punteada marca 2 000)' },
    },
    imposible: {
      trazos: [{ funcion: { tipo: 'logistica', tope: 11200, a: 55, k: 0.0456 } }],
      guias: [{ y: 11200 }],
      puntos: [[0, 200]],
      x: [-12, 220],
      y: [-1200, 16500],
      ejes: { x: 'años', y: 'aves (la línea punteada es el tope)' },
    },
    represa: {
      trazos: [{ funcion: { tipo: 'logistica', tope: 10000, a: 4, k: 0.7 } }],
      guias: [{ y: 8000 }],
      puntos: [[0, 2000]],
      x: [-1, 12],
      y: [-800, 11500],
      ejes: { x: 'años', y: 'peces (la línea punteada marca 8 000)' },
    },
  },
  teoria: {
    plantea: {
      titulo: '¿Cuándo llegará a esa cantidad?',
      parrafos: [
        'Antes calculabas cuántos habrá. Ahora conoces la cantidad final y buscas el tiempo: en $N_0\\cdot b^{x}=N$ la incógnita es $x$.',
      ],
      puntos: [
        'Divide entre la población inicial: $b^{x}=\\dfrac{N}{N_0}$.',
        'Aplica logaritmo: $x=\\dfrac{\\ln(N/N_0)}{\\ln(b)}$.',
        'Si la base es $e$, con $N_0\\,e^{k\\,x}=N$, queda $x=\\dfrac{\\ln(N/N_0)}{k}$.',
        'La respuesta sale en la unidad del modelo: horas, días o años.',
      ],
      idea: 'En la gráfica, el tiempo se lee donde la curva cruza la línea horizontal de la cantidad buscada.',
    },
    calcula: {
      titulo: 'Decrecimiento y base e',
      parrafos: [
        'Si la población baja, $\\dfrac{N}{N_0}<1$ y $b<1$. Los dos logaritmos son negativos y el tiempo sale positivo.',
      ],
      puntos: [
        'Si el tiempo te sale negativo, revisa si invertiste $\\dfrac{N}{N_0}$.',
        'Con base $e$ no hace falta dividir entre $\\ln(e)$, porque $\\ln(e)=1$.',
        'No redondees los logaritmos antes de dividir.',
        'El modelo es una estimación: el tiempo es aproximado.',
      ],
      idea: 'Un tiempo negativo significa «hace tantos años», no «dentro de tantos años».',
    },
    aplica: {
      titulo: 'El tiempo en un modelo con tope',
      parrafos: [
        'En $P(x)=\\dfrac{K}{1+a\\,e^{-k\\,x}}$ el despeje tiene más pasos, pero la idea es la misma: dejar sola la potencia de $e$.',
      ],
      puntos: [
        'Pasa el denominador: $1+a\\,e^{-k\\,x}=\\dfrac{K}{N}$.',
        'Resta 1 y divide entre $a$: $e^{-k\\,x}=\\dfrac{K/N-1}{a}$.',
        'Aplica $\\ln$ y divide entre $-k$.',
        'Si la cantidad buscada es mayor que el tope $K$, no hay solución: nunca se alcanza.',
      ],
      idea: 'Antes de despejar, compara la cantidad buscada con el tope.',
    },
  },
};
