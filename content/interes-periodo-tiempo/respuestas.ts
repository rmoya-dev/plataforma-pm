import type { ClaveCertificacion } from '@pm/engine';

export const respuestas: ClaveCertificacion = {
  retos: {
    aurelio: {
      pasos: {
        p1: {
          tipo: 'opciones',
          correcta: 'c',
          errores: {
            a: 'El capital sí se conoce: S/ 10 000. Ya se usó para obtener $1.5$.',
            b: 'Con cualquier tasa pasa lo mismo. Mira dónde está $t$.',
            d: 'Comprueba: $1.5\\div1.05\\approx1.43$ y $1.05^{1.43}\\approx1.07$, no $1.5$.',
          },
          pista: '¿En qué lugar de la ecuación está $t$?',
          explicacion: 'El logaritmo es la operación que deshace la potencia: $t\\cdot\\ln(1.05)=\\ln(1.5)$.',
        },
      },
    },
    asistente: {
      pasos: {
        p1: {
          tipo: 'opciones',
          correcta: 'd',
          errores: {
            a: '$\\ln(30\\,000)\\cdot\\ln(25\\,000)$ da más de 100. Primero divide lo de dentro.',
            b: 'Cambiar de tecla no corrige el orden de las operaciones.',
            c: '$30\\,000\\div25\\,000=1.2$ y $\\ln(1.2)$ no es $1.0180$.',
          },
          pista: 'Calcula primero $30\\,000\\div25\\,000$.',
          explicacion:
            '$\\ln\\left(\\dfrac{M}{C}\\right)=\\ln(M)-\\ln(C)\\approx10.3090-10.1266=0.1823$, aproximadamente. Es una resta, no una división de logaritmos.',
        },
      },
    },
    duplicar: {
      pasos: {
        p1: {
          tipo: 'numero',
          valor: Math.log(2) / Math.log(1.04),
          tolerancia: 0.015,
          errores: [
            { valor: 25, mensaje: 'Eso es con interés simple. Aquí los intereses también ganan.' },
            {
              valor: Math.log(2000) / Math.log(1.04),
              mensaje: 'Falta dividir la meta entre el capital antes de aplicar $\\ln$.',
            },
            { valor: 1.92, mensaje: 'Dividiste 2 entre $1.04$. Un exponente se baja con logaritmos.' },
            {
              valor: Math.log(2 / 1.04),
              mensaje: 'Son dos logaritmos que se dividen, no el logaritmo de una división.',
            },
          ],
          pista: 'La ecuación es $(1.04)^{t}=2$.',
          guia: ['$t=\\dfrac{\\ln(2)}{\\ln(1.04)}$.', '$t=\\dfrac{0.693147}{0.039221}$.'],
          explicacion: '$t\\approx17.67$ años.',
        },
      },
    },
    capital: {
      pasos: {
        p1: {
          tipo: 'opciones',
          correcta: 'b',
          errores: {
            a: 'También su meta es mayor: S/ 100 000. Divide cada meta entre su capital.',
            c: 'También su capital es menor. Divide cada meta entre su capital.',
            d: 'Con $3.25$ % anual el dinero crece cada año: en algún momento se duplica.',
          },
          pista:
            'Escribe la ecuación de cada uno: $500\\,(1.0325)^{t}=1\\,000$ y $50\\,000\\,(1.0325)^{t}=100\\,000$. Simplifica.',
          explicacion: 'En ambos casos queda $(1.0325)^{t}=2$ y $t=\\dfrac{\\ln(2)}{\\ln(1.0325)}\\approx21.67$ años.',
        },
      },
    },
    maria: {
      pasos: {
        p1: {
          tipo: 'numero',
          valor: Math.log(1.5) / Math.log(1 + 0.0635 / 4),
          tolerancia: 0.015,
          errores: [
            { valor: Math.log(1.5) / Math.log(1.0635), mensaje: 'Usaste la tasa anual completa. Divídela entre 4.' },
            {
              valor: Math.log(1.5) / Math.log(1 + 0.0635 / 4) / 4,
              mensaje: 'Esos son los años. Aquí te piden trimestres.',
            },
            {
              valor: Math.log(1.5) / Math.log(1 + 0.0635 / 3),
              mensaje: 'Un trimestre dura 3 meses, pero en un año hay 4.',
            },
          ],
          pista: 'La tasa por trimestre es $\\dfrac{0.0635}{4}$.',
          guia: [
            '$\\dfrac{M}{C}=\\dfrac{12\\,000}{8\\,000}=1.5$.',
            '$i=\\dfrac{0.0635}{4}=0.015875$.',
            '$t=\\dfrac{\\ln(1.5)}{\\ln(1.015875)}$.',
          ],
          explicacion: '$t\\approx25.74$ trimestres.',
        },
        p2: {
          tipo: 'numero',
          valor: Math.log(1.5) / Math.log(1 + 0.0635 / 4) / 4,
          tolerancia: 0.015,
          errores: [
            {
              valor: Math.log(1.5) / Math.log(1 + 0.0635 / 4),
              mensaje: 'Ese resultado está en trimestres. Divide entre 4.',
            },
            {
              valor: Math.log(1.5) / Math.log(1 + 0.0635 / 4) / 12,
              mensaje: 'Son trimestres, no meses: divide entre 4.',
            },
            {
              valor: Math.log(1.5) / Math.log(1 + 0.0635 / 4) / 3,
              mensaje: 'Un trimestre dura 3 meses, pero en un año hay 4.',
            },
            {
              valor: (Math.log(1.5) / Math.log(1 + 0.0635 / 4)) * 4,
              mensaje: 'Para pasar de trimestres a años se divide.',
            },
          ],
          pista: 'Un año tiene 4 trimestres.',
          guia: ['Divide $25.74$ entre 4.'],
          explicacion: '$25.74\\div4\\approx6.44$ años.',
        },
      },
    },
    detector: {
      pasos: {
        p1: {
          tipo: 'clasificar',
          correctas: { uno: 'posible', dos: 'exagerada', tres: 'posible' },
          errores: {
            uno: {
              exagerada: 'Calcula: $\\dfrac{\\ln(2)}{\\ln(1.06)}$. ¿Tarda más o menos de 12 años?',
            },
            dos: {
              posible: 'Triplicar usa $\\ln(3)$: $\\dfrac{\\ln(3)}{\\ln(1.08)}$. ¿Son más de 10 años?',
            },
            tres: {
              exagerada: 'Cada mes paga 2 %. Calcula los meses y divide entre 12.',
            },
          },
          pista:
            'Calcula el tiempo real con $\\dfrac{\\ln(2)}{\\ln(1+i)}$ o $\\dfrac{\\ln(3)}{\\ln(1+i)}$. Si el volante promete menos tiempo, exagera.',
          explicacion:
            'Los tiempos reales son 11.90, 14.27 y 2.92 años. La segunda promete triplicar en 10 años, menos de lo que permite su tasa.',
        },
      },
    },
    'interes-triple': {
      pasos: {
        p1: {
          tipo: 'opciones',
          correcta: 'c',
          errores: {
            a: 'Con 3, el monto es el triple. Pero el cliente habla del interés.',
            b: 'Con S/ 100 depositados, el interés sería S/ 300. ¿Cuánto hay en total?',
            d: 'Es menor que 1: tendría menos de lo que depositó.',
          },
          pista: 'El monto es capital más interés: $M=C+I$.',
          explicacion: 'Si $I=3C$, entonces $M=C+3C=4C$ y se usa $\\ln(4)$.',
        },
      },
    },
    edad: {
      pasos: {
        p1: {
          tipo: 'opciones',
          correcta: 'b',
          errores: {
            a: 'Invirtieron igual, pero no durante el mismo tiempo.',
            c: 'Su dinero creció 10 años menos.',
            d: 'El capital es el mismo para las dos: basta comparar los exponentes.',
          },
          pista: '¿Durante cuántos años creció el dinero de cada una?',
          explicacion:
            'Un exponente es 35 y el otro 25. Con la misma base mayor que 1, el exponente mayor da más, sea cual sea el capital.',
        },
      },
    },
    consignacion: {
      dictamen:
        'Se recomienda la Cooperativa Sol: alcanza la meta en 7.60 años, frente a 7.71 de la Caja Andina y 7.75 del Banco Nuevo. Su capitalización mensual compensa una tasa un poco menor.',
      pasos: {
        p1: {
          tipo: 'numero',
          valor: Math.log(1.5) / Math.log(1.054),
          tolerancia: 0.012,
          errores: [
            { valor: 9.26, mensaje: 'Eso es con interés simple.' },
            {
              valor: Math.log(1.5) / Math.log(1.0535),
              mensaje: 'Esa es la tasa de la Cooperativa Sol. Mira la fila de la Caja Andina.',
            },
            {
              valor: Math.log(90000) / Math.log(1.054),
              mensaje: 'Falta dividir la meta entre el capital antes de aplicar $\\ln$.',
            },
          ],
          pista: '$\\dfrac{M}{C}=\\dfrac{90\\,000}{60\\,000}=1.5$ y capitaliza cada año.',
          guia: ['$t=\\dfrac{\\ln(1.5)}{\\ln(1.054)}$.'],
          explicacion: '$t\\approx7.71$ años.',
        },
        p2: {
          tipo: 'numero',
          valor: Math.log(1.5) / Math.log(1 + 0.0535 / 12) / 12,
          tolerancia: 0.012,
          errores: [
            {
              valor: Math.log(1.5) / Math.log(1 + 0.0535 / 12),
              mensaje: 'Ese resultado está en meses. Divide entre 12.',
            },
            {
              valor: Math.log(1.5) / Math.log(1.0535),
              mensaje: 'Así capitaliza una vez al año. Esta capitaliza cada mes.',
            },
            { valor: Math.log(1.5) / Math.log(1 + 0.0535 / 12) / 4, mensaje: 'Son meses: divide entre 12.' },
          ],
          pista: 'Calcula primero los meses y después divide entre 12.',
          guia: [
            'Meses: $\\dfrac{\\ln(1.5)}{\\ln\\left(1+\\frac{0.0535}{12}\\right)}\\approx91.15$.',
            'Divide los meses entre 12.',
          ],
          explicacion: '$91.15\\div12\\approx7.60$ años.',
        },
        p3: {
          tipo: 'numero',
          valor: Math.log(1.5) / Math.log(1 + 0.053 / 2) / 2,
          tolerancia: 0.012,
          errores: [
            { valor: Math.log(1.5) / Math.log(1.0265), mensaje: 'Ese resultado está en semestres. Divide entre 2.' },
            {
              valor: Math.log(1.5) / Math.log(1.053),
              mensaje: 'Así capitaliza una vez al año. Este capitaliza cada semestre.',
            },
            { valor: Math.log(1.5) / Math.log(1.0265) / 6, mensaje: 'Un semestre dura 6 meses, pero en un año hay 2.' },
          ],
          pista: 'Calcula primero los semestres y después divide entre 2.',
          guia: ['Semestres: $\\dfrac{\\ln(1.5)}{\\ln(1.0265)}\\approx15.50$.', 'Divide los semestres entre 2.'],
          explicacion: '$15.50\\div2\\approx7.75$ años.',
        },
        p4: {
          tipo: 'opciones',
          correcta: 'b',
          errores: {
            a: 'Su tasa es la más alta, pero capitaliza una sola vez al año. Compara los tiempos.',
            c: 'Es la que más tarda de las tres. Compara los tiempos.',
          },
          pista: 'La mejor oferta es la de menor tiempo.',
          explicacion: 'La tasa más alta no siempre llega primero: también cuenta cada cuánto capitaliza.',
        },
      },
    },
  },
};
