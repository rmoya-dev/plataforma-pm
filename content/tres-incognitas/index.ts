import type { PaqueteCertificacion } from '../tipos.ts';
import { contenido } from './contenido.ts';
import { base, cierre, curiosidad, glosario } from './ampliacion.ts';
import { apoyos } from './apoyos.ts';
import { eliminar, horas, refrigerio } from './laboratorios.ts';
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
  laboratorios: { plantea: horas, resuelve: eliminar, aplica: refrigerio },
  graficas: {},
  teoria: {
    plantea: {
      titulo: 'Tres incógnitas, tres condiciones',
      parrafos: [
        'Es lo mismo que hiciste con dos incógnitas, con una más. Con tres cantidades desconocidas necesitas tres [[condiciones|condición]] distintas.',
        'La respuesta es una [[terna]] $(x,y,z)$ que cumple las tres a la vez.',
      ],
      puntos: [
        'Escribe qué significa cada letra, con su unidad.',
        'Busca una ecuación por cada dato: un total, un costo, una comparación.',
        'Una comparación también es una ecuación: «el doble de $x$» es $2x$.',
        'Si falta una condición, suele haber muchas respuestas posibles.',
      ],
      idea: 'Cuenta: tres incógnitas, tres ecuaciones. Si te falta una, vuelve al texto.',
    },
    resuelve: {
      titulo: 'Bajar de tres letras a una',
      parrafos: [
        'La idea es [[eliminar]] letras hasta que una ecuación tenga una sola. Así se llega a la [[forma escalonada]].',
        'Después se regresa: con la letra hallada se calcula la siguiente.',
      ],
      formulas: [
        {
          tex: '\\begin{cases}x+y+z=6\\\\y+2z=8\\\\3z=9\\end{cases}',
          lectura: 'Forma escalonada: se empieza por abajo. $z=3$, después $y=2$ y al final $x=1$.',
        },
      ],
      puntos: [
        'Usa la primera ecuación para quitar $x$ de las otras dos.',
        'Usa la segunda para quitar $y$ de la tercera.',
        'Halla $z$ y sube: primero $y$, después $x$.',
        'Si una condición es una comparación simple, conviene sustituir directamente.',
      ],
      idea: 'Cuando multipliques una ecuación, multiplica también el número que está solo.',
      ampliar: [
        {
          titulo: 'Un ejemplo completo',
          parrafos: [
            'Sea $x+y+z=6$, $x+2y+3z=14$, $2x+y+z=7$.',
            'Resta la primera de la segunda: $y+2z=8$. Resta el doble de la primera a la tercera: $-y-z=-5$.',
            'Suma esas dos: $z=3$. Entonces $y=8-6=2$ y $x=6-2-3=1$.',
            'Comprueba en la tercera: $2+2+3=7$.',
          ],
        },
      ],
    },
    aplica: {
      titulo: 'Comprobar en contexto',
      parrafos: [
        'Una [[terna]] es solución solo si cumple las tres condiciones. Comprobar es más rápido que volver a resolver el [[sistema]].',
      ],
      puntos: [
        'Reemplaza los tres números en cada ecuación.',
        'Si falla una sola, no es solución.',
        'Si al eliminar queda $0=0$, hay infinitas soluciones; si queda algo falso, no hay ninguna.',
        'Escribe la conclusión con cada cantidad y su unidad.',
      ],
      idea: 'En una auditoría importa tanto el número como la condición que no se cumple.',
    },
  },
};
