import type { PaqueteCertificacion } from '../tipos.ts';
import { contenido } from './contenido.ts';
import { entradas, porciones } from './laboratorios.ts';
import { respuestas } from './respuestas.ts';

export const paquete: PaqueteCertificacion = {
  contenido,
  respuestas,
  laboratorios: { plantea: entradas, resuelve: porciones },
  graficas: {
    feria: {
      trazos: [
        { nombre: 'Entradas', funcion: { tipo: 'recta', m: -1, b: 100 } },
        { nombre: 'Dinero', funcion: { tipo: 'recta', m: -0.5333333333333333, b: 72 } },
      ],
      puntos: [[60, 40]],
      x: [-10, 130],
      y: [-12, 112],
      ejes: { x: 'entradas generales', y: 'entradas preferentes' },
    },
  },
  teoria: {
    plantea: {
      titulo: 'Cómo traducir un problema',
      parrafos: ['Un problema con dos incógnitas necesita dos condiciones. Cada condición es una ecuación.'],
      puntos: [
        'Escribe qué significa $x$ y qué significa $y$, con su unidad.',
        '«En total hay 20» es una suma: $x+y=20$.',
        '«$x$ es el triple de $y$» es $x=3y$.',
        'Si hay precios, multiplica cada cantidad por su precio y suma.',
      ],
      idea: 'Pregúntate siempre: ¿qué dato todavía no usé?',
    },
    resuelve: {
      titulo: 'Resolver y dar sentido',
      parrafos: ['El número solo no es la respuesta: hay que decir qué significa.'],
      puntos: [
        'Resuelve con el método que prefieras.',
        'Comprueba en las dos condiciones del texto.',
        'Pregúntate si tiene sentido: no existen media persona ni horas negativas.',
        'Responde con una frase y con unidades.',
      ],
      idea: 'Si la respuesta no tiene sentido, revisa primero el planteo y después las cuentas.',
    },
    aplica: {
      titulo: 'Dos planteos que confunden',
      parrafos: ['Las mezclas y las edades siguen un patrón que conviene reconocer.'],
      puntos: [
        'Mezclas: el $30\\,\\%$ de 12 litros es $0.30\\cdot12$. Se suman las cantidades puras, no los porcentajes.',
        'Edades: si pasan 16 años, pasan para las dos personas.',
        'Precios: cantidad por precio, sumado, es igual al total.',
      ],
      idea: 'Una tabla con «cantidad», «valor de cada uno» y «total» ordena casi cualquier planteo.',
    },
  },
};
