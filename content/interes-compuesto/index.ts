import type { PaqueteCertificacion } from '../tipos.ts';
import { contenido } from './contenido.ts';
import { base, cierre, curiosidad, glosario } from './ampliacion.ts';
import { apoyos } from './apoyos.ts';
import { capitalizaciones, ofertas, simpleCompuesto } from './laboratorios.ts';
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
  laboratorios: { descubre: simpleCompuesto, calcula: capitalizaciones, aplica: ofertas },
  graficas: {},
  teoria: {
    descubre: {
      titulo: 'Intereses que ganan intereses',
      parrafos: [
        'El [[interés]] es lo que se paga por usar un dinero. Lo que se pone al inicio es el [[capital]]; lo que hay al final, el [[monto]].',
        'En el interés simple, cada año se calcula sobre el capital inicial. En el compuesto, los intereses se suman y también ganan: a eso se le llama [[capitalizar]].',
      ],
      formulas: [
        { tex: 'M=C\\,(1+r\\,t)', lectura: 'Simple: cada año se suma lo mismo. Su gráfica es una recta.' },
        {
          tex: 'M=C\\,(1+r)^{t}',
          lectura:
            'Compuesto, una vez al año: cada año se multiplica por $1+r$. Es el modelo de crecimiento del tema anterior.',
        },
      ],
      puntos: [
        '$r$ es la tasa anual en decimal: 6 % es $0.06$. $t$ son los años.',
        'El primer año los dos dan igual. Desde el segundo, el compuesto se adelanta.',
        'Ayuda a quien ahorra y perjudica a quien debe.',
      ],
      idea: 'Pregunta siempre: ¿sobre qué cantidad se calcula el interés?',
      ampliar: [
        {
          titulo: '¿De dónde sale la fórmula?',
          parrafos: [
            'Con S/ 1 000 al 6 %, al final del año 1 hay $1\\,000\\cdot1.06$.',
            'El año 2 multiplica otra vez: $1\\,000\\cdot1.06\\cdot1.06=1\\,000\\cdot1.06^{2}$.',
            'Cada año agrega un factor $1.06$. Por eso los años van en el exponente.',
          ],
        },
      ],
    },
    calcula: {
      titulo: 'Capitalizar varias veces al año',
      parrafos: [
        'Un banco puede capitalizar cada mes o cada trimestre. La [[tasa anual]] es para todo el año, así que en cada periodo paga solo una parte.',
        'La letra $n$ dice cuántas veces al año ocurre.',
      ],
      formulas: [
        {
          tex: 'M=C\\left(1+\\dfrac{r}{n}\\right)^{n\\,t}',
          lectura: 'La tasa se reparte entre $n$ y el exponente cuenta todas las capitalizaciones.',
        },
        {
          tex: 'C=\\dfrac{M}{\\left(1+\\frac{r}{n}\\right)^{n\\,t}}',
          lectura: 'Para saber cuánto depositar hoy, divide.',
        },
      ],
      puntos: [
        '$n$ vale 1 si es anual, 2 si es semestral, 4 si es trimestral, 6 si es bimestral y 12 si es mensual.',
        'El interés ganado es $I=M-C$.',
        'No redondees $\\dfrac{r}{n}$: usa todos los decimales.',
      ],
      idea: 'Siempre van juntas: divide la tasa entre $n$ y multiplica los años por $n$.',
      ampliar: [
        {
          titulo: 'Un ejemplo completo',
          parrafos: [
            'S/ 1 000 al 12 % anual, capitalizado cada mes, durante 1 año: $n=12$.',
            'Cada mes paga $0.12\\div12=0.01$, es decir, 1 %.',
            '$M=1\\,000\\,(1.01)^{12}\\approx1\\,126.83$. Con una sola capitalización serían 1 120.',
          ],
        },
      ],
    },
    aplica: {
      titulo: 'Comparar ofertas',
      parrafos: [
        'La tasa más alta no siempre gana, y capitalizar más veces tampoco. Lo que decide es el [[monto]] final.',
        'Para que la comparación sea justa, usa el mismo capital y el mismo plazo.',
      ],
      puntos: [
        'Anota de cada oferta la tasa y cada cuánto capitaliza.',
        'Calcula el monto final de cada una.',
        'Resta para saber cuánto más rinde la mejor.',
        'Escribe la recomendación con cifras y con su razón.',
      ],
      idea: 'En un contrato, una tasa sin su frecuencia es información incompleta.',
    },
  },
};
