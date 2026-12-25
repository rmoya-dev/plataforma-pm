import type { ClaveCertificacion } from '@pm/engine';

export const respuestas: ClaveCertificacion = {
  retos: {
    definicion: {
      pasos: {
        p1: {
          tipo: 'opciones',
          correcta: 'a',
          pista: 'La base del logaritmo es también la base de la potencia.',
          explicacion: '$\\log_2(32)=5$ porque $2$ elevado a $5$ da $32$. El resultado del logaritmo es el exponente.',
        },
      },
    },
    cadena: {
      pasos: {
        p1: {
          tipo: 'numero',
          valor: 6,
          pista: '¿Cuántas veces multiplicas 2 por sí mismo para llegar a 64?',
          guia: ['Busca el exponente: $2^{x}=64$.', '$2,\\;4,\\;8,\\;16,\\;32,\\;64$: cuenta los pasos.'],
          explicacion: '$2^{6}=64$, así que $\\log_2(64)=6$ rondas.',
        },
      },
    },
    dominio: {
      pasos: {
        p1: {
          tipo: 'opciones',
          correcta: 'd',
          pista: 'Lo que está dentro del logaritmo debe ser mayor que 0.',
          explicacion:
            'Se necesita $x-3>0$, es decir, $x>3$. En $x=3$ hay una asíntota vertical: la curva se acerca, pero no la toca.',
        },
      },
    },
    'potencia-sola': {
      pasos: {
        p1: {
          tipo: 'numero',
          valor: 8,
          pista: 'Deshaz primero el 5 que multiplica y después el 6 que resta.',
          guia: ['Divide entre 5: $3^{x}-6=2$.', 'Suma 6 a ambos lados.'],
          explicacion: '$3^{x}-6=2$, entonces $3^{x}=8$.',
        },
        p2: {
          tipo: 'numero',
          valor: Math.log(8) / Math.log(3),
          pista: 'Aplica logaritmo natural a ambos lados.',
          guia: ['$x\\cdot\\ln(3)=\\ln(8)$.', '$x=\\dfrac{\\ln(8)}{\\ln(3)}=\\dfrac{2.0794}{1.0986}$.'],
          explicacion: '$x=\\dfrac{\\ln(8)}{\\ln(3)}\\approx1.89$. Comprobación: $3^{1.89}\\approx8$.',
        },
      },
    },
    dentro: {
      pasos: {
        p1: {
          tipo: 'numero',
          valor: 99,
          pista: 'Sin base escrita, la base es 10. Escribe la igualdad como potencia.',
          guia: ['$\\log(x+1)=2$ equivale a $x+1=10^{2}$.', 'Resta 1.'],
          explicacion: '$x+1=100$, entonces $x=99$. Se comprueba que $x+1$ es positivo.',
        },
      },
    },
    error: {
      pasos: {
        p1: {
          tipo: 'opciones',
          correcta: 'a',
          pista: 'La incógnita está en el exponente. Comprueba: ¿$1.05^{1.43}$ da $1.5$?',
          explicacion:
            'Una división no baja el exponente. $1.05^{8.31}\\approx1.5$, mientras que $1.05^{1.43}\\approx1.07$.',
        },
      },
    },
    'puntaje-inicial': {
      pasos: {
        p1: {
          tipo: 'opciones',
          correcta: 'd',
          pista: 'Reemplaza $t=0$. ¿Cuánto vale $\\log(1)$?',
          explicacion: '$f(0)=80-17\\log(1)=80-17\\cdot0=80$ puntos.',
        },
      },
    },
    dosis: {
      pasos: {
        p1: {
          tipo: 'numero',
          valor: Math.log(75 / 10) / 0.3,
          tolerancia: 0.015,
          pista: 'Iguala $C(x)$ a 10, deja sola la potencia y aplica $\\ln$.',
          guia: [
            '$e^{-0.3x}=\\dfrac{10}{75}$.',
            '$-0.3x=\\ln\\left(\\dfrac{10}{75}\\right)\\approx-2.0149$.',
            'Divide entre $-0.3$.',
          ],
          explicacion: '$x=\\dfrac{-2.0149}{-0.3}\\approx6.72$ horas, unas 6 horas y 43 minutos.',
        },
      },
    },
    testimonio: {
      dictamen:
        'Según el modelo, el promedio llega a 63 puntos a los 9 meses y a los 12 meses es de unos $61.1$. La declaración se tomó 3 meses después del límite del equipo: corresponde una revisión con cuidado especial. El modelo describe un promedio, así que no prueba que este testigo haya olvidado.',
      pasos: {
        p1: {
          tipo: 'numero',
          valor: 80 - 17 * Math.log10(13),
          pista: 'Reemplaza $t=12$: primero $\\log(13)$.',
          guia: ['$\\log(13)\\approx1.1139$.', 'Multiplica por 17 y resta de 80.'],
          explicacion: '$f(12)=80-17\\cdot1.1139\\approx61.1$ puntos.',
        },
        p2: {
          tipo: 'numero',
          valor: 1,
          pista: 'Resta 80 y divide entre $-17$.',
          guia: ['$-17\\log(t+1)=63-80=-17$.'],
          explicacion: '$\\log(t+1)=\\dfrac{-17}{-17}=1$.',
        },
        p3: {
          tipo: 'numero',
          valor: 9,
          pista: 'Escribe $\\log(t+1)=1$ como potencia de base 10.',
          guia: ['$t+1=10^{1}$.'],
          explicacion: '$t=10-1=9$ meses.',
        },
        p4: {
          tipo: 'opciones',
          correcta: 'a',
          pista: 'Compara el mes 12 con el mes 9 y recuerda que el modelo habla de un promedio.',
          explicacion: 'Un promedio orienta la revisión, pero no decide sobre una persona.',
        },
      },
    },
  },
};
