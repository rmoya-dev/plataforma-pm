import type { PaqueteCertificacion } from '../tipos.ts';
import { contenido } from './contenido.ts';
import { cafe, refrigerio } from './laboratorios.ts';
import { respuestas } from './respuestas.ts';

export const paquete: PaqueteCertificacion = {
  contenido,
  respuestas,
  laboratorios: { plantea: cafe, aplica: refrigerio },
  graficas: {},
  teoria: {
    plantea: {
      titulo: 'Tres incógnitas, tres condiciones',
      parrafos: [
        'Con tres cantidades desconocidas ($x$, $y$, $z$) necesitas tres condiciones distintas para llegar a una única respuesta.',
      ],
      puntos: [
        'Define cada incógnita con su unidad.',
        'Busca una condición por cada dato: un total, un costo, una comparación.',
        'Una comparación también es una ecuación: «el doble de $x$» es $2x$.',
        'Si falta una condición, suele haber muchas respuestas posibles.',
      ],
      idea: 'Cuenta: tres incógnitas, tres ecuaciones. Si te falta una, vuelve al texto.',
    },
    resuelve: {
      titulo: 'Forma escalonada',
      parrafos: [
        'La idea es ir quitando incógnitas hasta que una ecuación tenga una sola. Después se regresa reemplazando.',
      ],
      puntos: [
        'Usa la primera ecuación para eliminar $x$ de las otras dos.',
        'Usa la segunda para eliminar $y$ de la tercera.',
        'Halla $z$ y reemplaza hacia arriba: primero $y$, después $x$.',
        'Si una condición es una comparación simple, conviene sustituir directamente.',
      ],
      idea: 'Cuando multipliques una ecuación, multiplica también el número que está solo.',
    },
    aplica: {
      titulo: 'Comprobar en contexto',
      parrafos: [
        'Una terna es solución solo si cumple las tres condiciones. Comprobar es más rápido que volver a resolver.',
      ],
      puntos: [
        'Reemplaza la terna en cada ecuación.',
        'Si falla una sola, no es solución.',
        'Si al eliminar queda $0=0$, hay infinitas soluciones; si queda algo falso, no hay ninguna.',
        'Escribe la conclusión con cada cantidad y su unidad.',
      ],
      idea: 'En una auditoría importa tanto el número como la condición que no se cumple.',
    },
  },
};
