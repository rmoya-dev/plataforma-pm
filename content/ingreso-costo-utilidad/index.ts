import type { PaqueteCertificacion } from '../tipos.ts';
import { contenido } from './contenido.ts';
import { equilibrio, utilidad } from './laboratorios.ts';
import { respuestas } from './respuestas.ts';

export const paquete: PaqueteCertificacion = {
  contenido,
  respuestas,
  laboratorios: { arma: equilibrio, calcula: utilidad },
  graficas: {
    grafica: {
      trazos: [
        { nombre: 'Ingreso', funcion: { tipo: 'recta', m: 0.45, b: 0 } },
        { nombre: 'Costo', funcion: { tipo: 'recta', m: 0.38, b: 3.5 } },
      ],
      puntos: [[50, 22.5]],
      x: [-10, 110],
      y: [-5, 50],
      ejes: { x: 'niños', y: 'miles de soles' },
    },
    contratos: {
      trazos: [
        { nombre: 'Plan A', funcion: { tipo: 'recta', m: 60, b: 500 } },
        { nombre: 'Plan B', funcion: { tipo: 'recta', m: 100, b: 0 } },
      ],
      puntos: [[12.5, 1250]],
      x: [-3, 30],
      y: [-300, 3000],
      ejes: { x: 'horas', y: 'soles' },
    },
  },
  teoria: {
    arma: {
      titulo: 'Tres funciones, una historia',
      parrafos: ['Todo servicio que se cobra tiene lo que entra, lo que sale y lo que queda.'],
      puntos: [
        'Ingreso: $I=p\\cdot x$, el precio por la cantidad.',
        'Costo: $C=v\\cdot x+F$, el costo por unidad más el costo fijo $F$.',
        'Utilidad: $U=I-C$, lo que queda.',
        'El costo fijo se paga aunque no se atienda a nadie.',
      ],
      idea: 'Si la utilidad es negativa, hay pérdida.',
    },
    calcula: {
      titulo: 'El punto de equilibrio',
      parrafos: ['Es la cantidad con la que no se gana ni se pierde: el ingreso es igual al costo.'],
      puntos: [
        'Equilibrio: resuelve $I=C$, que es lo mismo que $U=0$.',
        'Camino corto: $x=\\dfrac{F}{p-v}$, el costo fijo entre lo que deja cada unidad.',
        'Para una ganancia $G$: $x=\\dfrac{F+G}{p-v}$.',
        'Si el resultado no es entero, redondea hacia arriba: con menos no alcanza.',
      ],
      idea: 'Al calcular $U=I-C$, el signo menos afecta a todo el costo.',
    },
    aplica: {
      titulo: 'Decidir con funciones',
      parrafos: ['El punto de cruce también sirve para comparar dos contratos: antes conviene uno y después el otro.'],
      puntos: [
        'Iguala las dos funciones para hallar el cruce.',
        'Prueba con una cantidad a cada lado para saber cuál conviene.',
        'Compara la meta con lo que realmente se puede vender o atender.',
      ],
      idea: 'Un número correcto no basta: hay que decir qué decisión recomienda.',
    },
  },
};
