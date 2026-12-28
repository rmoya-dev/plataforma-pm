import type { PaqueteCertificacion } from '../tipos.ts';
import { contenido } from './contenido.ts';
import { base, cierre, curiosidad, glosario } from './ampliacion.ts';
import { apoyos } from './apoyos.ts';
import { entradas, mezclas, porciones } from './laboratorios.ts';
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
  laboratorios: { plantea: entradas, resuelve: porciones, aplica: mezclas },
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
      titulo: 'Del texto a las ecuaciones',
      parrafos: [
        'El [[planteo]] es lo más importante: si las ecuaciones están bien, el resto son cuentas.',
        'Con dos cantidades desconocidas necesitas dos [[condiciones|condición]]. Cada una se convierte en una ecuación.',
      ],
      puntos: [
        'Escribe qué significa $x$ y qué significa $y$, con su unidad.',
        'Subraya los datos. «En total son 20» es una suma: $x+y=20$.',
        '«$x$ es el triple de $y$» es $x=3y$.',
        'Si hay precios, multiplica cada cantidad por su precio y suma.',
        'Prueba tus ecuaciones con números fáciles.',
      ],
      idea: 'Una tabla con «cantidad», «valor de cada uno» y «total» ordena casi cualquier problema.',
      ampliar: [
        {
          titulo: 'Un ejemplo de la tabla',
          parrafos: [
            'Una librería vende $x$ códigos a S/ 40 e $y$ manuales a S/ 25. Son 30 libros y S/ 930.',
            'Códigos: cantidad $x$, valor 40, total $40x$. Manuales: cantidad $y$, valor 25, total $25y$.',
            'La columna de cantidades da $x+y=30$. La columna de totales da $40x+25y=930$.',
          ],
        },
      ],
    },
    resuelve: {
      titulo: 'Resolver y dar sentido',
      parrafos: ['El número solo no es la respuesta: hay que decir qué significa.'],
      puntos: [
        'Resuelve con el método que prefieras.',
        'Comprueba en las dos [[condiciones|condición]] del texto.',
        'Pregúntate si tiene sentido: no existen media persona ni horas negativas.',
        'Responde con una frase y con unidades.',
      ],
      idea: 'Si la respuesta no tiene sentido, revisa primero las ecuaciones y después las cuentas.',
    },
    aplica: {
      titulo: 'Dos casos que confunden',
      parrafos: ['Las mezclas y las edades siguen un patrón que conviene reconocer.'],
      puntos: [
        'Mezclas: suma las cantidades puras, no los porcentajes. La [[concentración]] multiplica a los litros.',
        'Edades: los años pasan para las dos personas.',
        'Precios: cantidad por precio, sumado, es igual al total.',
      ],
      idea: 'La misma tabla sirve: en una mezcla, el «valor de cada uno» es la concentración.',
    },
  },
};
