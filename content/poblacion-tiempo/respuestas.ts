import type { ClaveCertificacion } from '@pm/engine';

export const respuestas: ClaveCertificacion = {
  retos: {
    ecuacion: {
      pasos: {
        p1: {
          tipo: 'opciones',
          correcta: 'c',
          pista: '1 200 es la cantidad final. ¿Qué letra representa el tiempo?',
          explicacion:
            'Se iguala $N(x)$ a 1 200 y la incógnita queda en el exponente. No se puede juntar $12\\cdot2$, porque el exponente solo afecta al 2.',
        },
      },
    },
    aisla: {
      pasos: {
        p1: {
          tipo: 'numero',
          valor: 100,
          pista: 'El 12 está multiplicando a la potencia.',
          guia: ['Divide $1\\,200$ entre 12.'],
          explicacion: '$2^{x}=\\dfrac{1\\,200}{12}=100$.',
        },
        p2: {
          tipo: 'numero',
          valor: Math.log(100) / Math.log(2),
          tolerancia: 0.015,
          pista: 'Aplica logaritmo a $2^{x}=100$.',
          guia: ['$x=\\dfrac{\\ln(100)}{\\ln(2)}=\\dfrac{4.6052}{0.6931}$.'],
          explicacion: '$x\\approx6.64$ años. Tiene sentido: $2^{6}=64$ y $2^{7}=128$.',
        },
      },
    },
    entre: {
      pasos: {
        p1: {
          tipo: 'opciones',
          correcta: 'b',
          pista: 'Calcula $15\\cdot2^{7}$ y $15\\cdot2^{8}$.',
          explicacion:
            '$15\\cdot2^{7}=1\\,920$ y $15\\cdot2^{8}=3\\,840$: los 2 000 están entre ambos. El valor exacto es $x\\approx7.06$ horas.',
        },
      },
    },
    comunidad: {
      pasos: {
        p1: {
          tipo: 'numero',
          valor: Math.log(2000 / 2800) / Math.log(0.97),
          tolerancia: 0.015,
          pista: 'Plantea $(0.97)^{x}=\\dfrac{2\\,000}{2\\,800}$.',
          guia: [
            '$\\dfrac{2\\,000}{2\\,800}\\approx0.714286$.',
            '$\\ln(0.714286)\\approx-0.336472$ y $\\ln(0.97)\\approx-0.030459$.',
            'Divide el primero entre el segundo.',
          ],
          explicacion: '$x=\\dfrac{-0.336472}{-0.030459}\\approx11.05$ años.',
        },
      },
    },
    signo: {
      pasos: {
        p1: {
          tipo: 'opciones',
          correcta: 'b',
          pista: 'En $2\\,800\\cdot0.97^{x}=2\\,000$, ¿qué número pasa a dividir?',
          explicacion: 'Lo correcto es $\\dfrac{2\\,000}{2\\,800}$. Al invertirla, el logaritmo cambia de signo.',
        },
      },
    },
    'base-e': {
      pasos: {
        p1: {
          tipo: 'numero',
          valor: Math.log(2) / 0.045,
          tolerancia: 0.015,
          pista: 'Divide entre 500 y aplica $\\ln$.',
          guia: ['$e^{0.045x}=\\dfrac{1\\,000}{500}=2$.', '$0.045x=\\ln(2)\\approx0.693147$.', 'Divide entre $0.045$.'],
          explicacion: '$x=\\dfrac{0.693147}{0.045}\\approx15.40$ semanas.',
        },
      },
    },
    imposible: {
      pasos: {
        p1: {
          tipo: 'opciones',
          correcta: 'b',
          pista: 'Cuando $x$ es muy grande, $e^{-0.0456x}$ se acerca a 0. ¿A qué número se acerca $A(x)$?',
          explicacion:
            'La población se acerca a $11\\,200$ aves y no lo supera. La promesa es incompatible con el modelo.',
        },
      },
    },
    orden: {
      pasos: {
        p1: {
          tipo: 'clasificar',
          correctas: { cuantos: 'potencia', cuando: 'logaritmo', duplica: 'logaritmo' },
          pista: 'Mira qué se desconoce en $N=N_0\\cdot b^{x}$: ¿la cantidad o el exponente?',
          explicacion:
            'Si se pregunta por la cantidad, se calcula la potencia. Si se pregunta por el tiempo, la incógnita está en el exponente y hace falta el logaritmo.',
        },
      },
    },
    represa: {
      dictamen:
        'Según el modelo, la represa llega a $8\\,000$ peces a los $3.96$ años, es decir, unas dos semanas antes de que termine el cuarto año. La empresa cumple, pero con un margen muy pequeño: conviene confirmarlo con un conteo de peces.',
      pasos: {
        p1: {
          tipo: 'numero',
          valor: 1.25,
          pista: '$10\\,000$ entre el denominador da $8\\,000$.',
          guia: ['$1+4e^{-0.7x}=\\dfrac{10\\,000}{8\\,000}$.'],
          explicacion: '$\\dfrac{10\\,000}{8\\,000}=1.25$.',
        },
        p2: {
          tipo: 'numero',
          valor: 0.0625,
          pista: 'Resta 1 y divide entre 4.',
          guia: ['$4e^{-0.7x}=0.25$.'],
          explicacion: '$e^{-0.7x}=\\dfrac{0.25}{4}=0.0625$.',
        },
        p3: {
          tipo: 'numero',
          valor: Math.log(0.0625) / -0.7,
          pista: 'Aplica $\\ln$ y divide entre $-0.7$.',
          guia: ['$\\ln(0.0625)\\approx-2.772589$.', '$x=\\dfrac{-2.772589}{-0.7}$.'],
          explicacion: '$x\\approx3.96$ años.',
        },
        p4: {
          tipo: 'opciones',
          correcta: 'c',
          pista: 'Compara $3.96$ con 4.',
          explicacion: '$4-3.96=0.04$ años, unas dos semanas de margen.',
        },
      },
    },
  },
};
