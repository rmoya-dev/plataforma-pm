import type { PaqueteCertificacion } from '../tipos.ts';
import { contenido } from './contenido.ts';
import { apoyos } from './apoyos.ts';
import { balanza, depreciacion, factura, honorarios, margen, porcentaje, terreno } from './laboratorios.ts';
import { respuestas } from './respuestas.ts';

export const paquete: PaqueteCertificacion = {
  contenido,
  respuestas,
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
      parrafos: ['Plantear es escribir el problema con símbolos. La letra $x$ guarda el lugar de lo que buscas.'],
      puntos: [
        'Escribe qué significa $x$ y su unidad.',
        'Un monto fijo más un pago por hora se escribe $500+60x$.',
        'Aumentar $20\\,\\%$ es multiplicar por $1.20$; descontar $20\\,\\%$, por $0.80$.',
        'El signo igual une dos formas de decir lo mismo.',
      ],
      idea: 'Si no sabes por dónde empezar, prueba con un número y observa qué operaciones haces.',
    },
    resuelve: {
      titulo: 'La ecuación es una balanza',
      parrafos: [
        'Resolver es hallar el valor de $x$ que hace verdadera la igualdad. Lo que haces en un lado, hazlo también en el otro.',
      ],
      puntos: [
        'Junta los términos con $x$ en un lado y los números en el otro.',
        'Lo que suma pasa restando; lo que resta pasa sumando.',
        'Al final, divide entre el número que acompaña a la incógnita.',
        'Comprueba reemplazando en la ecuación original.',
      ],
      idea: 'Si hay paréntesis, elimínalos primero: el número de afuera multiplica a todo lo de adentro.',
    },
    aplica: {
      titulo: 'Aplicaciones frecuentes',
      parrafos: [
        'Muchos problemas de dinero se resuelven con una ecuación lineal. Lo importante es saber sobre qué se calcula el porcentaje.',
      ],
      puntos: [
        'Si un total ya incluye $18\\,\\%$ de impuesto: $1.18x=\\text{total}$.',
        'Ganar sobre el costo y ganar sobre el precio de venta no son lo mismo.',
        'Depreciación lineal: $F=P\\left(1-\\dfrac{t}{U}\\right)$, con precio inicial $P$, vida útil $U$ y tiempo $t$.',
      ],
      idea: 'Para quitar un impuesto de $18\\,\\%$ se divide entre $1.18$; no se resta el $18\\,\\%$ del total.',
    },
  },
};
