import type { ClaveCertificacion } from '@pm/engine';

export const respuestas: ClaveCertificacion = {
  retos: {
    'segundo-anio': {
      pasos: {
        p1: {
          tipo: 'opciones',
          correcta: 'a',
          errores: {
            b: 'Eso sería interés simple. Aquí los intereses se capitalizan cada año.',
            c: 'Los S/ 20 se juntan con el capital: todo el dinero gana interés.',
          },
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
          errores: {
            a: 'La tasa está bien. Pero los aumentos son 60, $63.60$ y $67.42$: no son iguales.',
            b: 'Un 60 % daría 1 600 en el primer año. Aumentó 60 soles, no 60 %.',
            c: '$1.06$ es el factor, no la tasa. Y los aumentos no son iguales.',
          },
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
          errores: [
            { valor: 1790.85, mensaje: 'Ese es el monto compuesto. Falta restar los S/ 1 600 del simple.' },
            { valor: 790.85, mensaje: 'Eso es todo el interés compuesto. Te piden cuánto más que el simple.' },
            { valor: 600, mensaje: 'Ese es el interés simple. Calcula primero el monto compuesto.' },
            { valor: 190, mensaje: 'Falta precisión: usa todos los decimales de $1.06^{10}$.' },
          ],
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
          errores: {
            mes: {
              dos: 'Un año tiene 12 meses, no 2.',
              cuatro: '4 veces es cada trimestre.',
            },
            trimestre: {
              dos: '2 veces es cada semestre.',
              doce: '12 veces es cada mes.',
            },
            semestre: {
              cuatro: 'Un semestre dura 6 meses. ¿Cuántos caben en un año?',
              doce: '12 veces es cada mes.',
            },
            'tres-meses': {
              dos: 'Divide 12 meses entre 3.',
              doce: 'Capitaliza cada 3 meses, no cada mes.',
            },
          },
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
          errores: [
            { valor: 3, mensaje: 'Esos son los años. Cada año tiene varios trimestres.' },
            { valor: 4, mensaje: 'Eso es en un solo año.' },
            { valor: 9, mensaje: 'Un trimestre dura 3 meses, pero en un año hay 4 trimestres.' },
            { valor: 36, mensaje: 'Esos son los meses. Capitaliza cada 3.' },
          ],
          pista: 'Un año tiene 4 trimestres.',
          guia: ['Trimestral: $n=4$.', 'Multiplica por los 3 años.'],
          explicacion: '$n\\cdot t=4\\cdot3=12$ trimestres.',
        },
        p2: {
          tipo: 'numero',
          valor: 25000 * (1 + 0.055 / 4) ** 12,
          tolerancia: 0.02,
          errores: [
            { valor: 25000 * 1.055 ** 12, mensaje: 'La tasa es para todo el año. Divídela entre 4.' },
            {
              valor: 25000 * (1 + 0.055 / 4) ** 3,
              mensaje: 'El exponente cuenta trimestres: ya calculaste cuántos son.',
            },
            { valor: 25000 * 1.055 ** 3, mensaje: 'Así capitaliza una vez al año. Aquí es cada trimestre.' },
            { valor: 29125, mensaje: 'Eso es interés simple.' },
          ],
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
          errores: [
            {
              valor: 25000 * (1 + 0.055 / 4) ** 12,
              mensaje: 'Ese es el monto. El interés es lo que se ganó: resta el capital.',
            },
            { valor: 4125, mensaje: 'Eso es interés simple: $25\\,000\\cdot0.055\\cdot3$.' },
          ],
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
          errores: [
            { valor: 45000 * 1.006 ** 60, mensaje: 'Sale más que la meta. Para volver al presente se divide.' },
            { valor: 45000 / 1.072 ** 5, mensaje: 'Así capitaliza una vez al año. Aquí es cada mes.' },
            { valor: 45000 / 1.006 ** 5, mensaje: 'El exponente cuenta meses: 5 años son 60.' },
            {
              valor: 45000 / 1.006 ** 60 - 45000,
              mensaje: 'El signo está al revés: te piden el depósito, no la diferencia.',
            },
          ],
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
          errores: {
            a: 'En 10 años hay 20 semestres: el exponente está bien.',
            c: '$1.12$ sería pagar 12 % en cada semestre: el doble de la tasa.',
            d: 'Aplica 6 % cada semestre, pero 6 % es para todo el año.',
          },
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
          errores: [
            { valor: 40000 * 1.03 ** 20, mensaje: 'Ese es el Banco B. El A capitaliza una vez al año.' },
            { valor: 64000, mensaje: 'Eso es interés simple.' },
            { valor: 40000 * 1.06 ** 10 - 40000, mensaje: 'Ese es el interés. El monto incluye el capital.' },
            { valor: 424000, mensaje: 'El 10 es un exponente, no un factor.' },
          ],
          pista: 'Capitaliza una vez al año: la base lleva la tasa completa.',
          guia: ['$M=40\\,000\\,(1.06)^{10}$.', '$1.06^{10}\\approx1.790848$.'],
          explicacion: '$M_A=40\\,000\\,(1.06)^{10}\\approx71\\,633.91$ soles.',
        },
        p2: {
          tipo: 'opciones',
          correcta: 'a',
          errores: {
            b: 'La tasa es la misma, pero los montos finales no.',
            c: 'Capitalizar menos veces no da seguridad: da menos dinero.',
          },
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
          errores: [
            { valor: 150000 * 1.045 ** 8, mensaje: 'Así capitaliza una vez al año. Este capitaliza cada día.' },
            { valor: 150000 * (1 + 0.045 / 360) ** 8, mensaje: 'El exponente cuenta días: $360\\cdot8$.' },
            { valor: 150000 * (1 + 0.045 / 360) ** 360, mensaje: 'Eso es un solo año. Son 8.' },
            { valor: 204000, mensaje: 'Eso es interés simple.' },
          ],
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
          errores: [
            { valor: 150000 * 1.045 ** 8, mensaje: 'Esa es la tasa del Banco Diario. Mira la fila del Banco Anual.' },
            { valor: 205200, mensaje: 'Eso es interés simple.' },
            { valor: 150000 * 1.046, mensaje: 'Eso es un solo año. Son 8.' },
          ],
          pista: 'Capitaliza una vez al año durante 8 años.',
          guia: ['$M=150\\,000\\,(1.046)^{8}$.'],
          explicacion: '$150\\,000\\,(1.046)^{8}\\approx214\\,953.61$ soles.',
        },
        p3: {
          tipo: 'numero',
          valor: 150000 * (1 + 0.0455 / 4) ** 32,
          tolerancia: 0.05,
          errores: [
            { valor: 150000 * 1.0455 ** 8, mensaje: 'Así capitaliza una vez al año. Este capitaliza cada trimestre.' },
            { valor: 150000 * (1 + 0.0455 / 4) ** 8, mensaje: 'El exponente cuenta trimestres: son $4\\cdot8$.' },
            { valor: 150000 * (1 + 0.0455 / 3) ** 24, mensaje: 'Un trimestre dura 3 meses, pero en un año hay 4.' },
          ],
          pista: 'Son $4\\cdot8=32$ trimestres.',
          guia: ['Base: $1+\\dfrac{0.0455}{4}=1.011375$.', 'Exponente: $4\\cdot8=32$.'],
          explicacion: '$150\\,000\\,(1.011375)^{32}\\approx215\\,418.06$ soles.',
        },
        p4: {
          tipo: 'opciones',
          correcta: 'a',
          errores: {
            b: 'Capitaliza más seguido, pero su tasa es la menor. Compara los montos.',
            c: 'Su tasa es la más alta, pero capitaliza una sola vez al año. Compara los montos.',
          },
          pista: 'Ordena los tres montos que calculaste.',
          explicacion: 'Se decide con montos finales, no solo con la tasa ni solo con la frecuencia.',
        },
      },
    },
  },
};
