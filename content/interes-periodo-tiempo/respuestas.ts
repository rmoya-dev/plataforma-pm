import type { ClaveCertificacion } from '@pm/engine';

export const respuestas: ClaveCertificacion = {
  retos: {
    aurelio: {
      pasos: {
        p1: {
          tipo: 'opciones',
          correcta: 'c',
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
          pista: '$\\dfrac{M}{C}=\\dfrac{90\\,000}{60\\,000}=1.5$ y capitaliza cada año.',
          guia: ['$t=\\dfrac{\\ln(1.5)}{\\ln(1.054)}$.'],
          explicacion: '$t\\approx7.71$ años.',
        },
        p2: {
          tipo: 'numero',
          valor: Math.log(1.5) / Math.log(1 + 0.0535 / 12) / 12,
          tolerancia: 0.012,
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
          pista: 'Calcula primero los semestres y después divide entre 2.',
          guia: ['Semestres: $\\dfrac{\\ln(1.5)}{\\ln(1.0265)}\\approx15.50$.', 'Divide los semestres entre 2.'],
          explicacion: '$15.50\\div2\\approx7.75$ años.',
        },
        p4: {
          tipo: 'opciones',
          correcta: 'b',
          pista: 'La mejor oferta es la de menor tiempo.',
          explicacion: 'La tasa más alta no siempre llega primero: también cuenta cada cuánto capitaliza.',
        },
      },
    },
  },
};
