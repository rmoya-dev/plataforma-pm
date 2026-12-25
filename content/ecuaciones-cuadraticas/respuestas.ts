import type { ClaveCertificacion } from '@pm/engine';

export const respuestas: ClaveCertificacion = {
  retos: {
    coeficientes: {
      pasos: {
        p1: {
          tipo: 'opciones',
          correcta: 'c',
          pista: 'El 3 debe pasar al otro lado del igual. ¿Con qué signo?',
          explicacion: '$2x^{2}-5x-3=0$. Los signos son parte de los coeficientes.',
        },
      },
    },
    cuantas: {
      pasos: {
        p1: {
          tipo: 'clasificar',
          correctas: { a: 'dos', b: 'una', c: 'ninguna' },
          pista: 'Para la primera: $(-6)^{2}-4\\cdot1\\cdot5$. ¿Es positivo, cero o negativo?',
          explicacion: '$\\Delta=36-20=16$: dos. $\\Delta=36-36=0$: una. $\\Delta=1-20=-19$: ninguna.',
        },
      },
    },
    cortes: {
      pasos: {
        p1: {
          tipo: 'opciones',
          correcta: 'b',
          pista: 'Busca los puntos donde la curva corta al eje $x$.',
          explicacion: 'En $x=-1$ y en $x=3$ la función vale 0. Comprobación: $9-6-3=0$ y $1+2-3=0$.',
        },
      },
    },
    factoriza: {
      pasos: {
        p1: {
          tipo: 'opciones',
          correcta: 'c',
          pista: 'Dos números que multiplicados dan $10$ y sumados dan $-7$.',
          explicacion: '$(-2)\\cdot(-5)=10$ y $-2-5=-7$. Las soluciones son $x=2$ y $x=5$.',
        },
      },
    },
    formula: {
      pasos: {
        p1: {
          tipo: 'numero',
          valor: 49,
          pista: '$a=2$, $b=-5$, $c=-3$. Usa paréntesis.',
          guia: ['$\\Delta=(-5)^{2}-4\\cdot2\\cdot(-3)$.', '$\\Delta=25+24$.'],
          explicacion: '$\\Delta=25+24=49$.',
        },
        p2: {
          tipo: 'numero',
          valor: 3,
          pista: 'Usa el signo $+$ de la fórmula y $\\sqrt{49}=7$.',
          guia: ['$x=\\dfrac{5+7}{2\\cdot2}$.'],
          explicacion: '$x=\\dfrac{5+7}{4}=3$.',
        },
        p3: {
          tipo: 'numero',
          valor: -0.5,
          pista: 'Usa el signo $-$ de la fórmula.',
          guia: ['$x=\\dfrac{5-7}{4}$.'],
          explicacion: '$x=\\dfrac{5-7}{4}=-0.5$.',
        },
      },
    },
    perdida: {
      pasos: {
        p1: {
          tipo: 'opciones',
          correcta: 'a',
          pista: 'Pasa todo a un lado: $x^{2}-5x=0$. Saca factor común.',
          explicacion: '$x(x-5)=0$ tiene dos soluciones: $x=0$ y $x=5$.',
        },
      },
    },
    mural: {
      pasos: {
        p1: {
          tipo: 'numero',
          valor: 6,
          pista: 'Dos números que multiplicados dan $-48$ y sumados dan $2$.',
          guia: ['$(x+8)(x-6)=0$.', '$x=-8$ o $x=6$.'],
          explicacion: '$x=6$ m. El largo es 8 m y $6\\cdot8=48$ m².',
        },
        p2: {
          tipo: 'opciones',
          correcta: 'd',
          pista: 'Comprueba si $-8$ cumple la ecuación. Después piensa en qué representa $x$.',
          explicacion: '$64-16-48=0$: sí cumple la ecuación, pero un alto de $-8$ m no existe.',
        },
      },
    },
    aforo: {
      pasos: {
        p1: {
          tipo: 'opciones',
          correcta: 'a',
          pista: 'Las dos cumplen la ecuación. ¿Qué otra condición da el texto?',
          explicacion: 'Con 50 asistentes: $1\\,500-250=1\\,250$ soles, dentro del aforo.',
        },
      },
    },
    alquiler: {
      dictamen:
        'La ecuación da dos rentas posibles: S/ 440 con 46 oficinas y S/ 460 con 44. La segunda supera el tope de S/ 450. Se recomienda cobrar S/ 440: se alquilan 46 oficinas e ingresan S/ 20 240.',
      pasos: {
        p1: {
          tipo: 'opciones',
          correcta: 'c',
          pista: 'Ingreso es renta por número de oficinas alquiladas.',
          explicacion: 'La renta sube 20 por cada aumento y las oficinas bajan 2.',
        },
        p2: {
          tipo: 'opciones',
          correcta: 'c',
          pista: 'Multiplica: $20\\,000+200x-40x^{2}=20\\,240$. Pasa todo a un lado y divide entre 40.',
          explicacion: '$40x^{2}-200x+240=0$ y, al dividir entre 40, $x^{2}-5x+6=0$.',
        },
        p3: {
          tipo: 'numero',
          valor: 2,
          pista: 'Dos números que multiplicados dan 6 y sumados dan $-5$.',
          guia: ['$(x-2)(x-3)=0$.'],
          explicacion: '$x=2$ y $x=3$. La menor es 2.',
        },
        p4: {
          tipo: 'numero',
          valor: 440,
          pista: 'Son 2 aumentos de 20 soles.',
          guia: ['$400+20\\cdot2$.'],
          explicacion: '$400+40=440$ soles, con $50-4=46$ oficinas.',
        },
        p5: {
          tipo: 'opciones',
          correcta: 'c',
          pista: 'Con $x=3$, la renta sería 460. ¿Lo permite el contrato?',
          explicacion:
            '$440\\cdot46=20\\,240$ y $460\\cdot44=20\\,240$: ingresan lo mismo, pero solo 440 respeta el tope.',
        },
      },
    },
  },
};
