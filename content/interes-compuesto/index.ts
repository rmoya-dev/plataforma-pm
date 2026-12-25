import type { PaqueteCertificacion } from '../tipos.ts';
import { contenido } from './contenido.ts';
import { simpleCompuesto, capitalizaciones } from './laboratorios.ts';
import { respuestas } from './respuestas.ts';

export const paquete: PaqueteCertificacion = {
  contenido,
  respuestas,
  laboratorios: { descubre: simpleCompuesto, calcula: capitalizaciones },
  graficas: {},
  teoria: {
    descubre: {
      titulo: 'Simple o compuesto',
      parrafos: [
        'El interés es lo que se paga por usar un dinero durante un tiempo. La diferencia está en sobre qué monto se calcula.',
      ],
      puntos: [
        'Interés simple: siempre se calcula sobre el capital inicial. $M=C\\,(1+r\\,t)$.',
        'Interés compuesto: se calcula sobre el capital más los intereses ya ganados. $M=C\\,(1+r)^{t}$ si capitaliza una vez al año.',
        'Capitalizar es sumar los intereses al capital.',
        'En la gráfica, el simple es una recta y el compuesto es una curva que se eleva.',
      ],
      idea: 'El interés compuesto ayuda a quien ahorra y perjudica a quien debe.',
    },
    calcula: {
      titulo: 'La fórmula del monto',
      parrafos: ['Si el banco capitaliza $n$ veces al año: $M=C\\left(1+\\dfrac{r}{n}\\right)^{n\\,t}$.'],
      puntos: [
        '$C$ es el capital; $M$, el monto final; $r$, la tasa anual en decimal; $t$, los años.',
        '$n$ vale 1 si es anual, 2 si es semestral, 4 si es trimestral, 6 si es bimestral y 12 si es mensual.',
        'El interés ganado es $I=M-C$.',
        'Para saber cuánto depositar hoy, divide: $C=\\dfrac{M}{\\left(1+\\frac{r}{n}\\right)^{n\\,t}}$.',
      ],
      idea: 'No redondees $\\dfrac{r}{n}$: guarda todos los decimales en la calculadora.',
    },
    aplica: {
      titulo: 'Cómo comparar ofertas',
      parrafos: [
        'La tasa más alta no siempre gana, y la que capitaliza más veces tampoco. Lo que decide es el monto final.',
      ],
      puntos: [
        'Usa el mismo capital y el mismo plazo en todas las ofertas.',
        'Calcula el monto final de cada una.',
        'Resta para saber cuánto más rinde la mejor.',
        'Escribe la recomendación con cifras y con su razón.',
      ],
      idea: 'Pregunta siempre dos cosas: cuál es la tasa y cada cuánto capitaliza.',
    },
  },
};
