import type { PaqueteCertificacion } from '../tipos.ts';
import { contenido } from './contenido.ts';
import { base, cierre, curiosidad, glosario } from './ampliacion.ts';
import { apoyos } from './apoyos.ts';
import { cuentas, dosRectas, probador } from './laboratorios.ts';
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
  laboratorios: { comprende: dosRectas, resuelve: probador, aplica: cuentas },
  graficas: {
    cruce: {
      trazos: [
        { nombre: 'x + y = 5', funcion: { tipo: 'recta', m: -1, b: 5 } },
        { nombre: 'x − y = −1', funcion: { tipo: 'recta', m: 1, b: 1 } },
      ],
      puntos: [[2, 3]],
      x: [-2, 7],
      y: [-1.5, 7],
    },
  },
  teoria: {
    comprende: {
      titulo: 'Dos condiciones a la vez',
      parrafos: [
        'A veces una sola ecuación no alcanza: hay dos cantidades desconocidas y dos datos. Las dos ecuaciones juntas forman un [[sistema]].',
        'Resolverlo es hallar el [[par]] $(x,y)$ que cumple las dos al mismo tiempo.',
      ],
      formulas: [
        {
          tex: '\\begin{cases}x+y=7\\\\3x-y=1\\end{cases}',
          lectura:
            'La llave indica que las dos se cumplen juntas. Aquí la solución es $(2,5)$: $2+5=7$ y $3\\cdot2-5=1$.',
        },
      ],
      puntos: [
        'Cada ecuación se dibuja como una recta.',
        'Si las rectas se cruzan, hay una solución: el punto de cruce.',
        'Si son [[paralelas]], no hay solución.',
        'Si son la misma recta, hay infinitas soluciones.',
      ],
      idea: 'Para comprobar una respuesta, escríbela en las dos ecuaciones, no solo en una.',
    },
    resuelve: {
      titulo: 'Quedarse con una sola letra',
      parrafos: [
        'Con dos letras no se puede despejar un número. Por eso todos los métodos buscan lo mismo: que quede una sola.',
        'Los dos principales son [[sustitución]] y [[reducción]]. Elige el que deje menos cuentas.',
      ],
      puntos: [
        'Sustitución: despeja una letra y escribe esa expresión en la otra ecuación.',
        'Reducción: multiplica si hace falta y suma para que una letra desaparezca.',
        'Con la letra que hallaste, vuelve y calcula la otra.',
        'Comprueba el par en las dos ecuaciones.',
      ],
      idea: 'Sustitución conviene si una letra ya está casi sola; reducción, si hay números [[opuestos]].',
      ampliar: [
        {
          titulo: '¿Y la igualación?',
          parrafos: [
            'Es un tercer método: despejas la misma letra en las dos ecuaciones e igualas los resultados.',
            'En el fondo es una sustitución. Úsalo cuando las dos ecuaciones ya vienen despejadas.',
          ],
        },
        {
          titulo: '¿Por qué se pueden sumar dos ecuaciones?',
          parrafos: [
            'En una igualdad, los dos lados valen lo mismo. Si a la primera le sumas la segunda, agregas la misma cantidad a cada lado y la igualdad se mantiene.',
          ],
        },
      ],
    },
    aplica: {
      titulo: 'Errores frecuentes',
      parrafos: ['La mayoría de errores aparece en los signos y en los paréntesis. Comprobar toma pocos segundos.'],
      puntos: [
        'Al multiplicar una ecuación, multiplica todos sus términos, también el que está solo.',
        'Al sustituir, pon paréntesis.',
        'Al sumar o restar ecuaciones, haz lo mismo en las tres columnas.',
        'Si queda $0=0$, hay infinitas soluciones; si queda algo falso, no hay ninguna.',
      ],
      idea: 'Una respuesta comprobada en las dos ecuaciones es una respuesta segura.',
    },
  },
};
