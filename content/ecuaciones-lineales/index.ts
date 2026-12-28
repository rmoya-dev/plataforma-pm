import type { PaqueteCertificacion } from '../tipos.ts';
import { contenido } from './contenido.ts';
import { apoyos } from './apoyos.ts';
import {
  balanza,
  depreciacion,
  factura,
  honorarios,
  horasExtra,
  margen,
  otroAncho,
  porcentaje,
  terreno,
} from './laboratorios.ts';
import { base, cierre, curiosidad, glosario } from './ampliacion.ts';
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
  laboratorios: { plantea: honorarios, resuelve: balanza, aplica: depreciacion },
  apoyos,
  laboratoriosReto: { terreno, porcentajes: porcentaje, horas: horasExtra, ancho: otroAncho, factura, margen },
  // Mismo tipo de ecuación que el reto, con otros números.
  despejes: {
    horas: [
      { a: 40, b: 300, c: 0, d: 780 },
      { a: 50, b: 200, c: 0, d: 600 },
      { a: 30, b: 150, c: 0, d: 510 },
      { a: 70, b: 120, c: 0, d: 820 },
    ],
    ancho: [
      { a: 2, b: 80, c: 0, d: 300 },
      { a: 3, b: 45, c: 0, d: 195 },
      { a: 4, b: 60, c: 0, d: 240 },
      { a: 5, b: 35, c: 0, d: 185 },
    ],
    signo: [
      { a: 4, b: -3, c: 2, d: 9 },
      { a: 7, b: -4, c: 3, d: 8 },
      { a: 6, b: -5, c: 2, d: 19 },
      { a: 8, b: -9, c: 3, d: 11 },
    ],
  },
  graficas: {
    horas: {
      trazos: [{ funcion: { tipo: 'recta', m: 60, b: 500 } }],
      guias: [{ y: 1400 }],
      puntos: [[0, 500]],
      x: [0, 24],
      y: [-180, 1900],
      nombreGuia: 'Total recibido: S/ 1 400',
      desdeCero: true,
      ejes: { x: 'Horas', y: 'Soles' },
    },
  },
  teoria: {
    plantea: {
      titulo: 'Una letra para lo que no sabes',
      parrafos: [
        'Plantear es escribir un problema con símbolos. La letra $x$ guarda el lugar de lo que buscas: es la [[incógnita]].',
        'Cuando dos expresiones valen lo mismo, las une un signo igual y tienes una [[ecuación]]. En este tema trabajas con la [[ecuación lineal]].',
      ],
      formulas: [
        {
          tex: 'ax+b=c',
          lectura: 'Forma general: $x$ es lo que buscas; $a$, $b$ y $c$ son números que conoces, y $a$ no es cero.',
        },
      ],
      puntos: [
        'Busca qué te preguntan. Llámalo $x$ y anota su unidad: metros, años, horas, soles.',
        'Traduce por partes: «el doble» es $2x$; «5 más que», $x+5$; «la mitad», $x/2$.',
        'Busca qué dos cantidades son iguales. Ahí va el signo igual.',
      ],
      idea: 'Si no sabes por dónde empezar, prueba con un número y observa qué operaciones haces.',
      ampliar: [
        {
          titulo: 'Problemas distintos, una misma forma',
          parrafos: [
            'Edades: «dentro de 8 años tendré 30» se escribe $x+8=30$.',
            'Números: «el doble de un número, menos 3, es 11» se escribe $2x-3=11$.',
            'Medidas: un jardín con tres lados iguales necesita 36 m de cerco. Cada lado cumple $3x=36$.',
            'Pagos: una evaluación cuesta S/ 80 y cada sesión, S/ 50. Si en total se pagó S/ 330, entonces $50x+80=330$.',
          ],
        },
      ],
    },
    resuelve: {
      titulo: 'La ecuación es una balanza',
      parrafos: [
        'Resolver una [[ecuación]] es hallar el valor de $x$ que la hace verdadera. Piensa en una balanza equilibrada: si quitas algo de un lado, quita lo mismo del otro.',
      ],
      formulas: [
        {
          tex: 'x=\\dfrac{c-b}{a}',
          lectura:
            'Solución de $ax+b=c$: quita primero lo que suma y divide al final entre el [[coeficiente]] $a$, que no puede ser cero.',
        },
      ],
      puntos: [
        'Junta los [[términos|término]] con $x$ en un lado y los números en el otro.',
        'Lo que suma pasa restando; lo que resta pasa sumando.',
        'Al final, divide entre el número que acompaña a la incógnita.',
        'Comprueba reemplazando en la ecuación original.',
      ],
      idea: 'Si hay paréntesis, elimínalos primero: el número de afuera multiplica a todo lo de adentro.',
      ampliar: [
        {
          titulo: '¿Por qué «pasa restando»?',
          parrafos: [
            'En realidad nada pasa de un lado a otro: haces la misma operación en los dos. En $x+5=12$ restas 5 en ambos lados y queda $x=12-5$.',
            'Decir «pasa restando» es un atajo. Si dudas del signo, vuelve a la balanza y escribe la operación en los dos lados.',
          ],
        },
        {
          titulo: '¿Y si hay una fracción?',
          parrafos: [
            'Multiplica todos los términos de los dos lados por el denominador. En $\\dfrac{x}{2}+3=8$, al multiplicar por 2 queda $x+6=16$.',
            'Ya sin fracción, sigue como siempre: $x=16-6=10$.',
          ],
        },
      ],
    },
    aplica: {
      titulo: 'Del problema a la respuesta',
      parrafos: [
        'Los problemas cambian de tema, pero el camino es el mismo: nombra la [[incógnita]], plantea, resuelve y comprueba.',
        'Lo propio de cada caso, como un impuesto o una fórmula, está en la ayuda de su reto.',
      ],
      puntos: [
        'Si te dan una fórmula, reemplaza lo que conoces. Queda una ecuación con una sola letra.',
        'Si la incógnita aparece en los dos lados, júntala en uno antes de dividir.',
        'Si hay porcentajes, pregunta primero: ¿porcentaje de qué?',
        'Revisa si el resultado tiene sentido: una medida no puede ser negativa.',
      ],
      idea: 'Resolver da un número. Responder es decir qué significa ese número en el caso.',
    },
  },
};
