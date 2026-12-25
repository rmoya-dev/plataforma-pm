import type { PaqueteCertificacion } from '../tipos.ts';
import { contenido } from './contenido.ts';
import { dosRectas, probador } from './laboratorios.ts';
import { respuestas } from './respuestas.ts';

export const paquete: PaqueteCertificacion = {
  contenido,
  respuestas,
  laboratorios: { comprende: dosRectas, resuelve: probador },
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
      titulo: 'Un sistema son dos condiciones a la vez',
      parrafos: ['Resolver un sistema de dos ecuaciones es hallar el par $(x,y)$ que cumple las dos al mismo tiempo.'],
      puntos: [
        'Cada ecuación lineal se dibuja como una recta.',
        'Si las rectas se cruzan, hay una solución: el punto de cruce.',
        'Si son paralelas, no hay solución.',
        'Si son la misma recta, hay infinitas soluciones.',
      ],
      idea: 'Para comprobar una respuesta, reemplázala en las dos ecuaciones, no solo en una.',
    },
    resuelve: {
      titulo: 'Sustitución, igualación y reducción',
      parrafos: ['Los tres métodos llegan a la misma respuesta. Elige el que deje menos cuentas.'],
      puntos: [
        'Sustitución: despeja una incógnita y reemplázala en la otra ecuación.',
        'Igualación: despeja la misma incógnita en las dos y une los resultados.',
        'Reducción: multiplica si hace falta y suma o resta para eliminar una incógnita.',
        'Al final, reemplaza para hallar la otra incógnita y comprueba.',
      ],
      idea: 'Sustitución conviene si una incógnita ya está casi sola; reducción, si los coeficientes son opuestos.',
    },
    aplica: {
      titulo: 'Errores frecuentes',
      parrafos: ['La mayoría de errores aparece en los signos y en los paréntesis. Comprobar toma pocos segundos.'],
      puntos: [
        'Al multiplicar una ecuación, multiplica todos sus términos, también el que está solo.',
        'Al sustituir, pon paréntesis.',
        'Al restar ecuaciones, cambia el signo de todos los términos.',
        'Si queda $0=0$, hay infinitas soluciones; si queda algo falso como $0=5$, no hay ninguna.',
      ],
      idea: 'Una respuesta comprobada en las dos ecuaciones es una respuesta segura.',
    },
  },
};
