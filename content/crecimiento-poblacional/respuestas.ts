import type { ClaveCertificacion } from '@pm/engine';

export const respuestas: ClaveCertificacion = {
  retos: {
    ciudad: {
      pasos: {
        p1: {
          tipo: 'opciones',
          correcta: 'a',
          pista: 'Crecer $2\\,\\%$ es conservar el $100\\,\\%$ y agregar $2\\,\\%$. ¿Por qué número se multiplica?',
          explicacion:
            'Crecer $2\\,\\%$ es multiplicar por $1+0.02=1.02$ cada año. Por eso la base es $1.02$ y no $2$ ni $0.02$.',
        },
      },
    },
    comunidad: {
      pasos: {
        p1: {
          tipo: 'opciones',
          correcta: 'a',
          pista: 'Si se va el $3\\,\\%$, ¿qué porcentaje se queda?',
          explicacion:
            'Perder $3\\,\\%$ es quedarse con el $97\\,\\%$: $b=1-0.03=0.97$. Como está entre 0 y 1, la población decrece.',
        },
      },
    },
    cultivo: {
      pasos: {
        p1: {
          tipo: 'opciones',
          correcta: 'a',
          pista:
            'Compara dos cosas: cuánto se suma y por cuánto se multiplica. Calcula $784\\div500$ y $1\\,230\\div784$.',
          explicacion:
            '$784\\div500\\approx1.57$, $1\\,230\\div784\\approx1.57$ y $1\\,929\\div1\\,230\\approx1.57$: el factor se repite. Los aumentos, en cambio, son distintos: 284, 446 y 699.',
        },
      },
    },
    'tres-anios': {
      pasos: {
        p1: {
          tipo: 'numero',
          valor: 10000 * 1.02 ** 3,
          pista: 'Primero la potencia y después la multiplicación.',
          guia: [
            'Reemplaza: $P(3)=10\\,000\\,(1.02)^{3}$.',
            'Calcula la potencia: $1.02^{3}=1.061208$.',
            'Multiplica por $10\\,000$ y redondea a personas enteras.',
          ],
          explicacion:
            '$P(3)=10\\,000\\cdot1.061208\\approx10\\,612$ habitantes. Sumar $2\\,\\%$ tres veces daría $10\\,600$: se perderían 12 personas por tratar el crecimiento como si fuera una recta.',
        },
      },
    },
    app: {
      pasos: {
        p1: {
          tipo: 'numero',
          valor: 1200 / 1.25 ** 10,
          pista:
            'La app creció, así que al inicio había menos usuarios que hoy. ¿Qué operación deshace una multiplicación?',
          guia: [
            'Despeja: $N_0=\\dfrac{1\\,200}{1.25^{10}}$.',
            'Calcula $1.25^{10}\\approx9.3132$.',
            'Divide $1\\,200$ entre ese número.',
          ],
          explicacion:
            '$N_0=\\dfrac{1\\,200}{1.25^{10}}\\approx129$ usuarios. Si multiplicas en vez de dividir obtienes $11\\,176$, que sería la cifra dentro de otros 10 años.',
        },
      },
    },
    trimestres: {
      pasos: {
        p1: {
          tipo: 'opciones',
          correcta: 'a',
          pista: 'La tasa es por trimestre. ¿Qué debe contar el exponente?',
          explicacion:
            'Son 8 trimestres: $1\\,200\\cdot1.25^{8}\\approx7\\,153$ usuarios. La unidad del exponente debe ser la misma que la de la tasa.',
        },
      },
    },
    patrones: {
      pasos: {
        p1: {
          tipo: 'clasificar',
          correctas: { ratones: 'crece', peces: 'tope', pacientes: 'decae', usuarios: 'crece' },
          pista:
            'Mira si los números suben o bajan. Si suben, fíjate si los aumentos son cada vez mayores o cada vez menores.',
          explicacion:
            'Los ratones se duplican y los usuarios tienen base $1.25>1$: crecen sin tope. Los pacientes se multiplican por $0.9$: decaen. Los peces aumentan cada vez menos: se acercan a un tope.',
        },
      },
    },
    'treinta-y-tres': {
      pasos: {
        p1: {
          tipo: 'opciones',
          correcta: 'a',
          pista: '¿El 3 % del segundo año se calcula sobre 2 800 personas o sobre las que quedaron?',
          explicacion:
            '$N(33)=2\\,800\\,(0.97)^{33}\\approx1\\,025$ pobladores: todavía más de un tercio. Perder un porcentaje de lo que queda nunca lleva exactamente a cero.',
        },
      },
    },
    represa: {
      dictamen:
        'Según el modelo, en el quinto año hay unos $8\\,922$ peces: faltan 78 para los $9\\,000$ exigidos, menos del $1\\,\\%$ de la meta. Hay incumplimiento por escaso margen. Como el modelo es una estimación, el informe debe señalar su margen de error antes de recomendar una penalidad.',
      pasos: {
        p1: {
          tipo: 'opciones',
          correcta: 'b',
          pista: 'Observa qué le pasa a la curva a partir del año 8.',
          explicacion:
            'Es una curva logística: cuando $x$ crece, $e^{-0.7x}$ se acerca a 0 y la población se acerca a $10\\,000$.',
        },
        p2: {
          tipo: 'numero',
          valor: 10000 / (1 + 4 * Math.exp(-3.5)),
          pista: 'Calcula primero el denominador completo, con todos sus decimales.',
          guia: [
            'Exponente: $-0.7\\cdot5=-3.5$.',
            'Potencia: $e^{-3.5}\\approx0.030197$.',
            'Denominador: $1+4\\cdot0.030197\\approx1.120790$.',
            'Divide $10\\,000$ entre el denominador.',
          ],
          explicacion: '$P(5)=\\dfrac{10\\,000}{1.120790}\\approx8\\,922$ peces.',
        },
        p3: {
          tipo: 'opciones',
          correcta: 'a',
          pista: 'Compara $8\\,922$ con $9\\,000$.',
          explicacion: '$9\\,000-8\\,922=78$ peces de diferencia.',
        },
        p4: {
          tipo: 'numero',
          valor: 10000,
          pista: 'Cuando $x$ es muy grande, $e^{-0.7x}$ se acerca a 0. ¿Qué queda en la fracción?',
          guia: ['Con $x$ muy grande, $4e^{-0.7x}$ se acerca a 0.', 'Queda $\\dfrac{10\\,000}{1+0}$.'],
          explicacion: 'Se acerca a $10\\,000$, la capacidad de carga, sin superarla.',
        },
      },
    },
  },
};
