import type { ClaveCertificacion } from '@pm/engine';

export const respuestas: ClaveCertificacion = {
  retos: {
    'segundo-anio': {
      pasos: {
        p1: {
          tipo: 'opciones',
          correcta: 'a',
          pista: 'Capitalizar significa sumar los intereses al capital.',
          explicacion:
            'El segundo año gana $1\\,020\\cdot0.02=20.40$ soles, no 20. Los intereses también ganan intereses.',
        },
      },
    },
    tabla: {
      pasos: {
        p1: {
          tipo: 'opciones',
          correcta: 'd',
          pista:
            'Calcula cuánto aumenta cada año. ¿Es siempre lo mismo? Después divide $1\\,060\\div1\\,000$ y $1\\,123.60\\div1\\,060$.',
          explicacion:
            'Los aumentos crecen (60, 63.60 y 67.42), así que no es simple. Y el factor se repite: $\\dfrac{1\\,060}{1\\,000}=\\dfrac{1\\,123.60}{1\\,060}=1.06$.',
        },
      },
    },
    diferencia: {
      pasos: {
        p1: {
          tipo: 'numero',
          valor: 1000 * 1.06 ** 10 - 1600,
          pista: 'Calcula primero el monto con interés compuesto y luego compáralo con el simple.',
          guia: [
            'Monto compuesto: $1\\,000\\,(1.06)^{10}$.',
            'La potencia es $1.06^{10}\\approx1.790848$.',
            'Resta los $1\\,600$ soles del interés simple.',
          ],
          explicacion: '$1\\,000\\,(1.06)^{10}\\approx1\\,790.85$ y $1\\,790.85-1\\,600=190.85$ soles más.',
        },
      },
    },
    frecuencias: {
      pasos: {
        p1: {
          tipo: 'clasificar',
          correctas: { mes: 'doce', trimestre: 'cuatro', semestre: 'dos', 'tres-meses': 'cuatro' },
          pista: 'Divide los 12 meses del año entre la cantidad de meses de cada periodo.',
          explicacion:
            'Cada mes: $12\\div1=12$. Cada 3 meses (trimestral): $12\\div3=4$. Cada 6 meses (semestral): $12\\div6=2$.',
        },
      },
    },
    investigacion: {
      pasos: {
        p1: {
          tipo: 'numero',
          valor: 12,
          pista: 'Un año tiene 4 trimestres.',
          guia: ['Trimestral: $n=4$.', 'Multiplica por los 3 años.'],
          explicacion: '$n\\cdot t=4\\cdot3=12$ trimestres.',
        },
        p2: {
          tipo: 'numero',
          valor: 25000 * (1 + 0.055 / 4) ** 12,
          tolerancia: 0.02,
          pista: 'La base es $1+\\dfrac{0.055}{4}$. No la redondees.',
          guia: [
            'Tasa por trimestre: $\\dfrac{0.055}{4}=0.01375$.',
            'Potencia: $1.01375^{12}\\approx1.178068$.',
            'Multiplica por $25\\,000$.',
          ],
          explicacion: '$M=25\\,000\\,(1.01375)^{12}\\approx29\\,451.70$ soles.',
        },
        p3: {
          tipo: 'numero',
          valor: 25000 * (1 + 0.055 / 4) ** 12 - 25000,
          tolerancia: 0.02,
          pista: 'El monto incluye el capital que pusiste.',
          guia: ['Resta: $I=M-C$.'],
          explicacion: '$I=29\\,451.70-25\\,000=4\\,451.70$ soles ganados durante la espera.',
        },
      },
    },
    'valor-presente': {
      pasos: {
        p1: {
          tipo: 'numero',
          valor: 45000 / 1.006 ** 60,
          tolerancia: 0.02,
          pista: 'Conoces el monto final y buscas el capital. El depósito debe ser menor que la meta.',
          guia: [
            'Tasa mensual: $\\dfrac{0.072}{12}=0.006$.',
            'Exponente: $12\\cdot5=60$ meses.',
            'Divide: $C=\\dfrac{45\\,000}{(1.006)^{60}}$.',
          ],
          explicacion: '$C=\\dfrac{45\\,000}{(1.006)^{60}}\\approx31\\,429.22$ soles. El resto lo ponen los intereses.',
        },
      },
    },
    practicante: {
      pasos: {
        p1: {
          tipo: 'opciones',
          correcta: 'b',
          pista: 'Si hay dos capitalizaciones al año, la tasa anual también se reparte entre dos.',
          explicacion:
            'Lo correcto es $40\\,000\\,(1.03)^{20}\\approx72\\,244.45$ soles. El practicante aplicó el $6\\,\\%$ completo en cada semestre.',
        },
      },
    },
    'dos-bancos': {
      pasos: {
        p1: {
          tipo: 'numero',
          valor: 40000 * 1.06 ** 10,
          tolerancia: 0.02,
          pista: 'Capitaliza una vez al año: la base lleva la tasa completa.',
          guia: ['$M=40\\,000\\,(1.06)^{10}$.', '$1.06^{10}\\approx1.790848$.'],
          explicacion: '$M_A=40\\,000\\,(1.06)^{10}\\approx71\\,633.91$ soles.',
        },
        p2: {
          tipo: 'opciones',
          correcta: 'a',
          pista: 'Compara los dos montos finales.',
          explicacion: '$72\\,244.45-71\\,633.91=610.54$ soles. Con la misma tasa, capitalizar más seguido rinde más.',
        },
      },
    },
    defensoria: {
      dictamen:
        'Se recomienda el Banco Trimestral: a 8 años acumula S/ 215 418.06, es decir, S/ 423.49 más que el Banco Diario y S/ 464.46 más que el Banco Anual. No ganó la tasa más alta ni la capitalización más frecuente, sino la combinación con mayor monto final.',
      pasos: {
        p1: {
          tipo: 'numero',
          valor: 150000 * (1 + 0.045 / 360) ** 2880,
          tolerancia: 0.05,
          pista: 'El exponente es $360\\cdot8=2\\,880$ y la base, $1+\\dfrac{0.045}{360}$.',
          guia: [
            'Base: $1+\\dfrac{0.045}{360}=1.000125$, sin redondear.',
            'Exponente: $360\\cdot8=2\\,880$.',
            'Multiplica la potencia por $150\\,000$.',
          ],
          explicacion: '$150\\,000\\,(1.000125)^{2\\,880}\\approx214\\,994.58$ soles.',
        },
        p2: {
          tipo: 'numero',
          valor: 150000 * 1.046 ** 8,
          tolerancia: 0.05,
          pista: 'Capitaliza una vez al año durante 8 años.',
          guia: ['$M=150\\,000\\,(1.046)^{8}$.'],
          explicacion: '$150\\,000\\,(1.046)^{8}\\approx214\\,953.61$ soles.',
        },
        p3: {
          tipo: 'numero',
          valor: 150000 * (1 + 0.0455 / 4) ** 32,
          tolerancia: 0.05,
          pista: 'Son $4\\cdot8=32$ trimestres.',
          guia: ['Base: $1+\\dfrac{0.0455}{4}=1.011375$.', 'Exponente: $4\\cdot8=32$.'],
          explicacion: '$150\\,000\\,(1.011375)^{32}\\approx215\\,418.06$ soles.',
        },
        p4: {
          tipo: 'opciones',
          correcta: 'a',
          pista: 'Ordena los tres montos que calculaste.',
          explicacion: 'Se decide con montos finales, no solo con la tasa ni solo con la frecuencia.',
        },
      },
    },
  },
};
