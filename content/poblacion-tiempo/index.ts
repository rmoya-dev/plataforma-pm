import type { PaqueteCertificacion } from '../tipos.ts';
import { contenido } from './contenido.ts';
import { base, cierre, curiosidad, glosario } from './ampliacion.ts';
import { apoyos } from './apoyos.ts';
import { alcanza, declive, llegada } from './laboratorios.ts';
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
  laboratorios: { plantea: llegada, calcula: declive, aplica: alcanza },
  graficas: {
    entre: {
      trazos: [{ funcion: { tipo: 'exponencial', c: 15, b: 2, k: 0 } }],
      guias: [{ y: 2000 }],
      puntos: [[0, 15]],
      x: [-1, 9],
      y: [-300, 3500],
      ejes: { x: 'horas', y: 'bacterias (la línea punteada marca 2 000)' },
    },
    comunidad: {
      trazos: [{ funcion: { tipo: 'exponencial', c: 2800, b: 0.97, k: 0 } }],
      guias: [{ y: 2000 }],
      puntos: [[0, 2800]],
      x: [-3, 50],
      y: [-300, 3100],
      ejes: { x: 'años', y: 'pobladores (la línea punteada marca 2 000)' },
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
      ejes: { x: 'años', y: 'peces (la línea punteada marca 8 000)' },
    },
  },
  teoria: {
    plantea: {
      titulo: 'De «¿cuántos?» a «¿cuándo?»',
      parrafos: [
        'En el tema de poblaciones conocías el tiempo y calculabas la cantidad. Ahora es al revés: conoces la cantidad final y buscas el tiempo.',
        'La incógnita está en el exponente. Se despeja igual que en el interés compuesto: con el [[logaritmo]].',
      ],
      formulas: [
        {
          tex: 'N_0\\cdot b^{x}=N',
          lectura: '$N_0$ es la población inicial, $b$ el factor y $N$ la cantidad buscada.',
        },
        {
          tex: 'x=\\dfrac{\\ln(N/N_0)}{\\ln(b)}',
          lectura: 'Primero divide la final entre la inicial. Después, los logaritmos.',
        },
      ],
      puntos: [
        'Escribe la ecuación con los datos del texto.',
        'Divide entre la población inicial para dejar sola la potencia.',
        'Aplica $\\ln$ y divide entre el logaritmo de la base.',
        'La respuesta sale en la unidad del modelo: horas, días o años.',
      ],
      idea: 'En la gráfica, el tiempo se lee donde la curva cruza la línea de la cantidad buscada.',
      ampliar: [
        {
          titulo: 'Un despeje completo, línea por línea',
          parrafos: [
            '30 casos que se triplican cada mes. ¿Cuándo serán 1 000? $30\\cdot3^{x}=1\\,000$.',
            'Divide entre 30: $3^{x}\\approx33.3333$.',
            'Aplica $\\ln$: $x\\cdot\\ln(3)=\\ln(33.3333)$.',
            'Divide: $x=\\dfrac{3.506558}{1.098612}\\approx3.19$ meses.',
          ],
        },
      ],
    },
    calcula: {
      titulo: 'Poblaciones que bajan y modelos con base e',
      parrafos: [
        'Si la población baja, el [[factor]] es menor que 1 y la división también. Los dos logaritmos son negativos y el tiempo sale positivo.',
        'Si el modelo usa $e$, el [[logaritmo natural]] baja el exponente de una vez.',
      ],
      formulas: [
        { tex: 'N_0\\,e^{k\\,x}=N', lectura: 'Modelo con base $e$: $k$ es el número que acompaña al tiempo.' },
        {
          tex: 'x=\\dfrac{\\ln(N/N_0)}{k}',
          lectura: 'Se divide entre $k$, no entre un logaritmo, porque $\\ln(e)=1$.',
        },
      ],
      puntos: [
        'Perder 3 % es multiplicar por $0.97$.',
        'Si el tiempo sale negativo, revisa si invertiste la división.',
        'No redondees los logaritmos antes de dividir.',
      ],
      idea: 'Un tiempo negativo significa «hace tantos años», no «dentro de tantos años».',
      ampliar: [
        {
          titulo: '¿Por qué los dos logaritmos son negativos?',
          parrafos: [
            '$\\ln(1)=0$. Para obtener un número menor que 1, el exponente de $e$ debe ser negativo.',
            'Por eso $\\ln(0.5)\\approx-0.69$ y $\\ln(0.97)\\approx-0.03$.',
            'Al dividir dos negativos, el resultado es positivo.',
          ],
        },
      ],
    },
    aplica: {
      titulo: 'El tiempo cuando hay un tope',
      parrafos: [
        'En un modelo con [[tope]] hay más pasos, pero la idea es la misma: deshacer una operación a la vez hasta dejar sola la potencia de $e$.',
        'Se empieza por el [[denominador]], que es donde está la incógnita.',
      ],
      formulas: [
        { tex: '\\dfrac{K}{1+a\\,e^{-kx}}=N', lectura: '$K$ es el tope y $N$, la cantidad buscada.' },
        {
          tex: '1+a\\,e^{-kx}=\\dfrac{K}{N}',
          lectura: 'Primer paso: el denominador vale el tope entre la cantidad buscada.',
        },
      ],
      puntos: [
        'Compara antes: si la cantidad buscada es mayor que el tope, nunca se alcanza.',
        'Resta 1 y divide entre $a$.',
        'Aplica $\\ln$ y divide entre $-k$.',
        'Compara el tiempo con el plazo del caso y concluye.',
      ],
      idea: 'Antes de despejar, compara la cantidad buscada con el tope.',
    },
  },
};
