import type { PaqueteCertificacion } from '../tipos.ts';
import { contenido } from './contenido.ts';
import { techo, anualContinuo } from './laboratorios.ts';
import { respuestas } from './respuestas.ts';

export const paquete: PaqueteCertificacion = {
  contenido,
  respuestas,
  laboratorios: { descubre: techo, calcula: anualContinuo },
  graficas: {},
  teoria: {
    descubre: {
      titulo: '¿Y si capitaliza a cada instante?',
      parrafos: [
        'Con la misma tasa, capitalizar más seguido da más dinero, pero cada vez se gana menos por hacerlo. El monto se acerca a un techo.',
      ],
      puntos: [
        'Ese techo es el interés compuesto continuo: $M=C\\,e^{r\\,t}$.',
        '$e\\approx2.71828$ es un número fijo. En la calculadora está en la tecla $e^{x}$.',
        'Ya no aparece $n$, porque no se cuentan las capitalizaciones.',
        'En la práctica los bancos capitalizan por día o por mes. El continuo sirve para comparar y para detectar promesas imposibles.',
      ],
      idea: 'Continuo no significa infinito: significa el máximo posible con esa tasa y ese plazo.',
    },
    calcula: {
      titulo: 'Monto y valor presente',
      parrafos: [
        'Con $M=C\\,e^{r\\,t}$ se avanza en el tiempo. Para retroceder se divide: $C=\\dfrac{M}{e^{r\\,t}}=M\\,e^{-r\\,t}$.',
      ],
      puntos: [
        'Multiplica primero $r\\cdot t$, con la tasa en decimal y el tiempo en años.',
        'Usa la tecla $e^{x}$ con el exponente completo.',
        'El interés es $I=M-C$.',
        'Un valor presente siempre es menor que la meta. Si te sale mayor, multiplicaste en vez de dividir.',
      ],
      idea: 'La palabra «continuamente» en el enunciado te dice qué fórmula usar.',
    },
    aplica: {
      titulo: 'Comparar con justicia',
      parrafos: ['Dos porcentajes no se comparan directamente si capitalizan distinto. Hay dos caminos seguros.'],
      puntos: [
        'Calcular el monto final de cada oferta con el mismo capital y plazo.',
        'Convertir a tasa efectiva anual: $\\text{TEA}=e^{r}-1$ para una tasa continua.',
        'Para revisar una promesa, calcula el techo $C\\,e^{r\\,t}$: nadie puede ofrecer más con esa tasa.',
      ],
      idea: 'Una tasa mayor puede ganarle a la capitalización continua.',
    },
  },
};
