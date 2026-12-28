import type { ClaveCertificacion } from '@pm/engine';

export const respuestas: ClaveCertificacion = {
  retos: {
    definicion: {
      pasos: {
        p1: {
          tipo: 'opciones',
          correcta: 'a',
          errores: {
            b: 'La base es 2, el número pequeño de abajo. Además, $5^{2}=25$.',
            c: '$2\\cdot5=10$. Un logaritmo es un exponente, no un factor.',
            d: '32 es el resultado de la potencia, no la base.',
          },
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
          errores: [
            { valor: 32, mensaje: 'Dividiste 64 entre 2. Busca a qué exponente elevar 2.' },
            { valor: 5, mensaje: '$2^{5}=32$: falta una ronda.' },
            { valor: 7, mensaje: '$2^{7}=128$: te pasaste una ronda.' },
            { valor: 8, mensaje: '$8^{2}=64$, pero la base aquí es 2.' },
          ],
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
          errores: {
            a: 'En $x=3$ quedaría $\\log(0)$, que no existe.',
            b: 'Prueba con $x=0$: quedaría $\\log(-3)$.',
            c: 'Prueba con $x=0$: quedaría $\\log(-3)$, que no existe.',
          },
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
          errores: [
            { valor: 2, mensaje: 'Falta sumar 6 a los dos lados.' },
            { valor: -4, mensaje: 'El 6 está restando: pasa sumando.' },
            { valor: 16, mensaje: 'Primero divide entre 5, que multiplica a todo el paréntesis.' },
            { valor: 3.2, mensaje: 'Primero divide entre 5 y después suma 6.' },
          ],
          pista: 'Deshaz primero el 5 que multiplica y después el 6 que resta.',
          guia: ['Divide entre 5: $3^{x}-6=2$.', 'Suma 6 a ambos lados.'],
          explicacion: '$3^{x}-6=2$, entonces $3^{x}=8$.',
        },
        p2: {
          tipo: 'numero',
          valor: Math.log(8) / Math.log(3),
          errores: [
            { valor: 8 / 3, mensaje: 'Dividir no baja un exponente. Usa logaritmos.' },
            { valor: Math.log(8 / 3), mensaje: 'Son dos logaritmos que se dividen, no el logaritmo de una división.' },
            { valor: Math.log(8), mensaje: 'Falta dividir entre $\\ln(3)$.' },
            { valor: Math.log(3) / Math.log(8), mensaje: 'Está al revés: el logaritmo de la base va abajo.' },
          ],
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
          errores: [
            { valor: 100, mensaje: 'Eso vale $x+1$. Falta restar 1.' },
            { valor: 101, mensaje: 'El 1 suma: pasa restando.' },
            { valor: 1, mensaje: 'Pasa a potencia de base 10: $x+1=10^{2}$.' },
            { valor: 19, mensaje: '$10^{2}$ es $10\\cdot10$, no $10\\cdot2$.' },
          ],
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
          errores: {
            b: 'Restar deshace una suma. Comprueba: $1.05^{0.45}\\approx1.02$.',
            c: 'Ese es el logaritmo de una división. Se dividen los dos logaritmos.',
            d: 'Comprueba: $1.05^{1.43}\\approx1.07$, no $1.5$.',
          },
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
          errores: {
            a: 'Restaste 17 completo. Pero $\\log(1)$ no es 1.',
            b: 'El modelo resta, y además $\\log(1)$ no es 1.',
            c: '$t=0$ es el tiempo, no el puntaje.',
          },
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
          errores: [
            { valor: Math.log(7.5), mensaje: 'Falta dividir entre $0.3$.' },
            { valor: 25, mensaje: 'Falta aplicar $\\ln$ antes de dividir.' },
            { valor: -Math.log(7.5) / 0.3, mensaje: 'El tiempo sale positivo: divide 10 entre 75, no al revés.' },
            { valor: Math.log(65) / 0.3, mensaje: 'El 75 multiplica a la potencia: divide, no restes.' },
            { valor: Math.log10(7.5) / 0.3, mensaje: 'Con base $e$ se usa $\\ln$, no $\\log$.' },
          ],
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
          errores: [
            { valor: 80 - 17 * Math.log10(12), mensaje: 'Dentro va $12+1=13$.' },
            { valor: 80 - 17 * Math.log(13), mensaje: 'Usa la tecla $\\log$, de base 10, no $\\ln$.' },
            { valor: 63 * Math.log10(13), mensaje: 'Primero multiplica 17 por el logaritmo y después resta de 80.' },
            { valor: 80, mensaje: 'Ese es el puntaje al inicio.' },
          ],
          pista: 'Reemplaza $t=12$: primero $\\log(13)$.',
          guia: ['$\\log(13)\\approx1.1139$.', 'Multiplica por 17 y resta de 80.'],
          explicacion: '$f(12)=80-17\\cdot1.1139\\approx61.1$ puntos.',
        },
        p2: {
          tipo: 'numero',
          valor: 1,
          errores: [
            { valor: -1, mensaje: 'Menos entre menos da más: $\\dfrac{-17}{-17}$.' },
            { valor: 17, mensaje: 'Falta dividir entre $-17$.' },
            { valor: -17, mensaje: 'Eso vale $-17\\log(t+1)$. Falta dividir.' },
            { valor: 0, mensaje: '$-17$ entre $-17$ no es 0.' },
          ],
          pista: 'Resta 80 y divide entre $-17$.',
          guia: ['$-17\\log(t+1)=63-80=-17$.'],
          explicacion: '$\\log(t+1)=\\dfrac{-17}{-17}=1$.',
        },
        p3: {
          tipo: 'numero',
          valor: 9,
          errores: [
            { valor: 10, mensaje: 'Eso vale $t+1$. Falta restar 1.' },
            { valor: 0, mensaje: '$\\log(t+1)=1$ se escribe $t+1=10^{1}$.' },
            { valor: 11, mensaje: 'El 1 suma: pasa restando.' },
            { valor: 12, mensaje: 'Ese es el mes de la declaración. Busca cuándo el promedio fue 63.' },
          ],
          pista: 'Escribe $\\log(t+1)=1$ como potencia de base 10.',
          guia: ['$t+1=10^{1}$.'],
          explicacion: '$t=10-1=9$ meses.',
        },
        p4: {
          tipo: 'opciones',
          correcta: 'a',
          errores: {
            b: 'El modelo habla del promedio de un grupo. No prueba nada sobre una persona.',
            c: 'Que hayan pasado más meses significa menos recuerdo, no más.',
            d: 'El modelo vale hasta los 12 meses: ese mes todavía entra.',
          },
          pista: 'Compara el mes 12 con el mes 9 y recuerda que el modelo habla de un promedio.',
          explicacion: 'Un promedio orienta la revisión, pero no decide sobre una persona.',
        },
      },
    },
  },
};
