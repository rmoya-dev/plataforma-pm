import type { PaqueteCertificacion } from '../tipos.ts';
import { contenido } from './contenido.ts';
import { base, cierre, curiosidad, glosario } from './ampliacion.ts';
import { apoyos } from './apoyos.ts';
import { anualContinuo, compite, techo } from './laboratorios.ts';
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
  laboratorios: { descubre: techo, calcula: anualContinuo, aplica: compite },
  graficas: {},
  teoria: {
    descubre: {
      titulo: '¿Y si capitaliza a cada instante?',
      parrafos: [
        'Ya viste que [[capitalizar]] más seguido da más dinero, pero cada vez se gana menos por hacerlo. El monto se acerca a un [[techo]].',
        'Ese techo se llama [[interés continuo]]. Se calcula con el [[número e]], un número fijo como $\\pi$.',
      ],
      formulas: [
        {
          tex: 'M=C\\,e^{r\\,t}',
          lectura: '$C$ es el capital; $r$, la tasa anual en decimal; $t$, los años; $e\\approx2.71828$.',
        },
      ],
      puntos: [
        'Ya no aparece $n$: no se cuentan las capitalizaciones.',
        'En la calculadora, busca la tecla $e^{x}$.',
        'Los bancos reales capitalizan por día o por mes. El continuo sirve para comparar y para detectar promesas imposibles.',
      ],
      idea: 'Continuo no significa infinito: significa el máximo posible con esa tasa y ese plazo.',
      ampliar: [
        {
          titulo: '¿Por qué aparece el número e?',
          parrafos: [
            'Con S/ 1 al 100 % anual, capitalizar $n$ veces da $\\left(1+\\dfrac{1}{n}\\right)^{n}$.',
            'Con $n=1$ da 2; con $n=12$, $2.61$; con $n=365$, $2.71$; con millones, $2.71828\\ldots$',
            'Ese número al que se acerca es $e$. Con otra tasa y otro plazo se acerca a $e^{r\\,t}$.',
          ],
        },
      ],
    },
    calcula: {
      titulo: 'Avanzar y retroceder',
      parrafos: [
        'Con la misma fórmula se avanza y se retrocede en el tiempo. Para saber cuánto depositar hoy, el [[valor presente]], se divide.',
        'Dividir entre $e^{r\\,t}$ es lo mismo que multiplicar por $e^{-r\\,t}$. Es solo una forma más corta de escribirlo.',
      ],
      formulas: [
        {
          tex: 'C=\\dfrac{M}{e^{r\\,t}}=M\\,e^{-r\\,t}',
          lectura: 'De la meta al depósito de hoy. El signo menos indica que se vuelve atrás.',
        },
      ],
      puntos: [
        'Calcula primero $r\\cdot t$, con la tasa en decimal y el tiempo en años.',
        'Usa la tecla $e^{x}$ con el exponente completo.',
        'El interés es $I=M-C$.',
      ],
      idea: 'El depósito de hoy siempre es menor que la meta. Si te sale mayor, avanzaste en vez de retroceder.',
      ampliar: [
        {
          titulo: '¿Cuándo uso esta fórmula y cuándo la anterior?',
          parrafos: [
            'Busca la palabra «continuamente» o «continua»: esa es la señal para usar $e$.',
            'Si dice cada mes, cada trimestre o cada año, usa la fórmula con $n$.',
          ],
        },
      ],
    },
    aplica: {
      titulo: 'Comparar con justicia',
      parrafos: [
        'Dos porcentajes que capitalizan distinto no se comparan directamente. Un camino es calcular los dos montos con el mismo capital y plazo.',
        'El otro es convertirlos en [[tasa efectiva anual]]: cuánto se gana de verdad en un año.',
      ],
      formulas: [
        { tex: '\\text{TEA}=e^{r}-1', lectura: 'Para una tasa continua. Multiplica por 100 para verla en porcentaje.' },
      ],
      puntos: [
        'Si un banco capitaliza una vez al año, su tasa ya es la efectiva.',
        'Para revisar una promesa, calcula el techo: nadie puede ofrecer más con esa tasa.',
        'Concluye con cifras: cuál gana y por cuánto.',
      ],
      idea: 'Una tasa mayor puede ganarle a la capitalización continua.',
    },
  },
};
