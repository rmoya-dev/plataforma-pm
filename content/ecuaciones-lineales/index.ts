import type { PaqueteCertificacion } from '../tipos.ts';
import { contenido } from './contenido.ts';
import { apoyos } from './apoyos.ts';
import { balanza, depreciacion, factura, honorarios, margen, porcentaje, terreno } from './laboratorios.ts';
import { curiosidad, glosario } from './ampliacion.ts';
import { practica } from './practica.ts';
import { respuestas } from './respuestas.ts';

export const paquete: PaqueteCertificacion = {
  contenido,
  respuestas,
  curiosidad,
  glosario,
  practica,
  laboratorios: { plantea: honorarios, resuelve: balanza, aplica: depreciacion },
  apoyos,
  laboratoriosReto: { porcentajes: porcentaje, terreno, factura, margen },
  // Mismo tipo de ecuación que el reto, con otros números.
  despejes: {
    ancho: [
      { a: 2, b: 80, c: 0, d: 300 },
      { a: 3, b: 45, c: 0, d: 195 },
    ],
    signo: [
      { a: 4, b: -3, c: 2, d: 9 },
      { a: 7, b: -4, c: 3, d: 8 },
    ],
    horas: [
      { a: 40, b: 300, c: 0, d: 780 },
      { a: 50, b: 200, c: 0, d: 600 },
    ],
  },
  graficas: {
    horas: {
      trazos: [{ funcion: { tipo: 'recta', m: 60, b: 500 } }],
      guias: [{ y: 1400 }],
      puntos: [[0, 500]],
      x: [-2.5, 24],
      y: [-180, 1900],
      ejes: { x: 'horas', y: 'soles (la línea punteada marca 1 400)' },
    },
  },
  teoria: {
    plantea: {
      titulo: 'Una letra para lo que no sabes',
      parrafos: [
        'Plantear es escribir el problema con símbolos. La letra $x$ guarda el lugar de lo que buscas: es la [[incógnita]].',
        'Muchos cobros tienen dos partes: un [[monto fijo]], que se paga una sola vez, y otra que depende de cuánto trabajas.',
      ],
      formulas: [
        { tex: '\\text{total}=\\text{fijo}+\\text{pago por hora}\\cdot x', lectura: 'Lo fijo más lo que se repite.' },
        { tex: '1.20x\\qquad 0.80x', lectura: 'Subir $20\\,\\%$ y bajar $20\\,\\%$ una cantidad $x$.' },
      ],
      puntos: [
        'Escribe qué significa $x$ y su unidad: horas, soles, metros.',
        'Lo que se repite se multiplica por $x$; lo que se paga una vez, no.',
        'El signo igual une dos formas de decir lo mismo. Así se arma una [[ecuación]].',
      ],
      idea: 'Si no sabes por dónde empezar, prueba con un número y observa qué operaciones haces.',
      ampliar: [
        {
          titulo: '¿Por qué subir 20 % es multiplicar por 1.20?',
          parrafos: [
            'La cantidad completa es el $100\\,\\%$, es decir, $1x$. Subir $20\\,\\%$ agrega $0.20x$, y quedan $1x+0.20x=1.20x$.',
            'Al bajar $20\\,\\%$ se quita esa parte: $1x-0.20x=0.80x$. Con una sola multiplicación obtienes el resultado.',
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
          tex: 'ax+b=c\\;\\Rightarrow\\;x=\\dfrac{c-b}{a}',
          lectura: 'Quita primero lo que suma y divide al final entre el [[coeficiente]] $a$, que no puede ser cero.',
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
      ],
    },
    aplica: {
      titulo: 'Aplicaciones frecuentes',
      parrafos: [
        'Muchos problemas de dinero se resuelven con una ecuación lineal. Lo importante es saber sobre qué cantidad se calcula el porcentaje.',
        'En una liquidación también se estima cuánto vale un bien usado. La forma más simple es la [[depreciación lineal]].',
      ],
      formulas: [
        {
          tex: '1.18x=\\text{total}',
          lectura: 'Un total que ya incluye $18\\,\\%$ de impuesto. $x$ es el [[valor sin impuesto]].',
        },
        {
          tex: 'F=P\\left(1-\\dfrac{t}{U}\\right)',
          lectura: 'Valor $F$ de un bien que costó $P$, después de $t$ años y con [[vida útil]] $U$.',
        },
      ],
      puntos: [
        'Ganar sobre el costo y ganar sobre el precio de venta no son lo mismo.',
        'Antes de calcular un porcentaje, pregunta: ¿porcentaje de qué?',
      ],
      idea: 'Para quitar un impuesto de $18\\,\\%$ se divide entre $1.18$; no se resta el $18\\,\\%$ del total.',
      ampliar: [
        {
          titulo: '¿De dónde sale la fórmula de la depreciación?',
          parrafos: [
            'Si un bien cuesta $P$ y dura $U$ años, cada año pierde $\\dfrac{P}{U}$. En $t$ años pierde $\\dfrac{P}{U}\\cdot t$.',
            'Lo que queda es $P-\\dfrac{P}{U}\\cdot t$. Al sacar $P$ como factor común resulta $P\\left(1-\\dfrac{t}{U}\\right)$.',
          ],
        },
      ],
    },
  },
};
