import type { ClaveCertificacion } from '@pm/engine';

export const respuestas: ClaveCertificacion = {
  retos: {
    ecuacion: {
      pasos: {
        p1: {
          tipo: 'opciones',
          correcta: 'c',
          errores: {
            a: 'Aquí 1 200 quedó como exponente. Es la cantidad final de ratones.',
            b: 'Intercambiaste la cantidad inicial y la final.',
            d: 'El exponente es solo del 2: no se puede juntar con 12.',
          },
          pista: '1 200 es la cantidad final. ¿Qué letra representa el tiempo?',
          explicacion:
            'Se iguala $N(x)$ a 1 200 y la incógnita queda en el exponente. No se puede juntar $12\\cdot2$, porque el exponente solo afecta al 2.',
        },
      },
    },
    aisla: {
      pasos: {
        p1: {
          tipo: 'numero',
          valor: 100,
          errores: [
            { valor: 1188, mensaje: 'El 12 multiplica a la potencia: divide, no restes.' },
            { valor: 600, mensaje: 'Dividiste entre la base. Divide entre 12, la cantidad inicial.' },
            { valor: 14400, mensaje: 'Multiplicaste. Para quitar el 12, divide.' },
          ],
          pista: 'El 12 está multiplicando a la potencia.',
          guia: ['Divide $1\\,200$ entre 12.'],
          explicacion: '$2^{x}=\\dfrac{1\\,200}{12}=100$.',
        },
        p2: {
          tipo: 'numero',
          valor: Math.log(100) / Math.log(2),
          tolerancia: 0.015,
          errores: [
            { valor: 50, mensaje: 'Un exponente no se baja dividiendo entre 2. Usa logaritmos.' },
            { valor: Math.log(1200) / Math.log(2), mensaje: 'Falta dividir antes entre 12.' },
            { valor: Math.log(100), mensaje: 'Falta dividir entre $\\ln(2)$.' },
            { valor: Math.log(50), mensaje: 'Son dos logaritmos que se dividen, no el logaritmo de una división.' },
          ],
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
          errores: {
            a: 'En la hora 4 hay $15\\cdot2^{4}=240$. Todavía falta mucho.',
            c: 'En la hora 13 ya hay más de 100 000. Prueba con horas anteriores.',
            d: '$2\\,000\\div15\\approx133$ es cuántas veces crece, no las horas.',
          },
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
          errores: [
            { valor: -11.05, mensaje: 'Divide la cantidad final entre la inicial, no al revés.' },
            { valor: 9.52, mensaje: 'Restaste siempre 84 personas. Cada año se pierde 3 % de las que quedan.' },
            { valor: Math.log(2000 / 2800) / Math.log(0.03), mensaje: 'El factor es lo que queda: $0.97$.' },
            {
              valor: Math.log(2800 / 2000) / Math.log(1.03),
              mensaje: 'Perder 3 % es multiplicar por $0.97$, no dividir entre $1.03$.',
            },
          ],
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
          errores: {
            a: 'La población baja: el factor $0.97$ está bien.',
            c: 'Dividir los logaritmos es correcto. Mira qué hay dentro del de arriba.',
            d: 'Un tiempo negativo habla del pasado, y la población hoy es 2 800.',
          },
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
          errores: [
            { valor: Math.log(2), mensaje: 'Falta dividir entre $0.045$.' },
            { valor: 2 / 0.045, mensaje: 'Falta aplicar $\\ln$ antes de dividir.' },
            { valor: Math.log(1000) / 0.045, mensaje: 'Falta dividir antes entre 500.' },
            { valor: Math.log10(2) / 0.045, mensaje: 'Con base $e$ se usa $\\ln$, no $\\log$.' },
          ],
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
          errores: {
            a: 'Con $x=100$ el modelo da unas 7 100 aves. Y mira el número de arriba.',
            c: 'Aunque pasen miles de años, no supera el número de arriba de la fracción.',
            d: 'Más tiempo no basta: la curva se frena cerca de un número.',
          },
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
          errores: {
            cuantos: {
              logaritmo: 'Ya conoces el tiempo: 8 años. Falta la cantidad.',
            },
            cuando: {
              potencia: 'Conoces la cantidad. Falta el tiempo, que está en el exponente.',
            },
            duplica: {
              potencia: 'Duplicarse es llegar a $2N_0$. Falta el tiempo.',
            },
          },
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
          errores: [
            { valor: 0.8, mensaje: 'Está al revés: 10 000 se divide entre 8 000.' },
            { valor: 2000, mensaje: 'Es una división, no una resta.' },
            { valor: 0.25, mensaje: 'Eso queda después de restar 1. Aquí te piden el denominador completo.' },
          ],
          pista: '$10\\,000$ entre el denominador da $8\\,000$.',
          guia: ['$1+4e^{-0.7x}=\\dfrac{10\\,000}{8\\,000}$.'],
          explicacion: '$\\dfrac{10\\,000}{8\\,000}=1.25$.',
        },
        p2: {
          tipo: 'numero',
          valor: 0.0625,
          errores: [
            { valor: 0.25, mensaje: 'Falta dividir entre 4.' },
            { valor: 0.3125, mensaje: 'Resta 1 antes de dividir entre 4.' },
            { valor: 1, mensaje: 'Resta 1 y después divide entre 4, no multipliques.' },
          ],
          pista: 'Resta 1 y divide entre 4.',
          guia: ['$4e^{-0.7x}=0.25$.'],
          explicacion: '$e^{-0.7x}=\\dfrac{0.25}{4}=0.0625$.',
        },
        p3: {
          tipo: 'numero',
          valor: Math.log(0.0625) / -0.7,
          errores: [
            { valor: -3.96, mensaje: 'Menos entre menos da más: el tiempo es positivo.' },
            { valor: -Math.log(0.0625), mensaje: 'Falta dividir entre $0.7$.' },
            { valor: -Math.log10(0.0625) / 0.7, mensaje: 'Con base $e$ se usa $\\ln$, no $\\log$.' },
            { valor: Math.log(4) / 0.7, mensaje: 'Usaste $0.25$. Falta dividir entre 4 antes del logaritmo.' },
          ],
          pista: 'Aplica $\\ln$ y divide entre $-0.7$.',
          guia: ['$\\ln(0.0625)\\approx-2.772589$.', '$x=\\dfrac{-2.772589}{-0.7}$.'],
          explicacion: '$x\\approx3.96$ años.',
        },
        p4: {
          tipo: 'opciones',
          correcta: 'c',
          errores: {
            a: 'Calculaste $3.96$. ¿Es más o menos que 4?',
            b: 'El tope es 10 000: 8 000 sí se alcanza.',
          },
          pista: 'Compara $3.96$ con 4.',
          explicacion: '$4-3.96=0.04$ años, unas dos semanas de margen.',
        },
      },
    },
  },
};
