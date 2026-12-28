import type { ClaveCertificacion } from '@pm/engine';

export const respuestas: ClaveCertificacion = {
  retos: {
    coeficientes: {
      pasos: {
        p1: {
          tipo: 'opciones',
          correcta: 'c',
          errores: {
            a: 'Falta pasar el 3: la ecuación debe quedar igualada a cero.',
            b: 'El 5 está restando y el 3 cambia de lado. Revisa los dos signos.',
            d: '$a$ acompaña a $x^{2}$ y $b$ acompaña a $x$. Los intercambiaste.',
          },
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
          errores: {
            a: {
              una: 'Sería una solo si $\\Delta$ fuera cero. Calcula $36-20$.',
              ninguna: 'Sería ninguna si $\\Delta$ fuera negativo. Calcula $36-20$.',
            },
            b: {
              dos: '$36-36$ no es un número positivo.',
              ninguna: '$36-36$ no es un número negativo.',
            },
            c: {
              dos: 'Revisa el signo: $1-20$ es negativo.',
              una: '$1-20$ no es cero.',
            },
          },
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
          errores: {
            a: 'Los signos están al revés. Mira a qué lado del cero está cada corte.',
            c: 'Ese $-3$ es la altura donde la curva corta al eje vertical.',
            d: 'Ese es el punto más bajo de la curva, no un corte con el eje $x$.',
          },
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
          errores: {
            a: 'Multiplicados dan 10, pero sumados dan 7. Necesitas $-7$.',
            b: 'Multiplicados dan 10, pero sumados dan $-11$.',
            d: 'Multiplicados dan $-10$. Necesitas 10.',
          },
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
          errores: [
            { valor: 1, mensaje: 'El producto $-4\\cdot2\\cdot(-3)$ es positivo: se suma, no se resta.' },
            { valor: -1, mensaje: '$(-5)^{2}$ es 25, positivo.' },
            { valor: 31, mensaje: 'Falta un factor: es $4\\cdot a\\cdot c$.' },
          ],
          pista: '$a=2$, $b=-5$, $c=-3$. Usa paréntesis.',
          guia: ['$\\Delta=(-5)^{2}-4\\cdot2\\cdot(-3)$.', '$\\Delta=25+24$.'],
          explicacion: '$\\Delta=25+24=49$.',
        },
        p2: {
          tipo: 'numero',
          valor: 3,
          errores: [
            { valor: 6, mensaje: 'Dividiste entre 2. El denominador es $2a=4$.' },
            { valor: 0.5, mensaje: 'Como $b=-5$, $-b$ es 5, positivo.' },
            { valor: 12, mensaje: 'Falta dividir entre $2a$.' },
            { valor: 13.5, mensaje: 'Usaste 49. Primero saca su raíz.' },
          ],
          pista: 'Usa el signo $+$ de la fórmula y $\\sqrt{49}=7$.',
          guia: ['$x=\\dfrac{5+7}{2\\cdot2}$.'],
          explicacion: '$x=\\dfrac{5+7}{4}=3$.',
        },
        p3: {
          tipo: 'numero',
          valor: -0.5,
          errores: [
            { valor: -1, mensaje: 'Dividiste entre 2. El denominador es $2a=4$.' },
            { valor: -3, mensaje: 'Como $b=-5$, $-b$ es 5, positivo.' },
            { valor: 0.5, mensaje: 'Revisa el signo: $5-7$ es negativo.' },
            { valor: -2, mensaje: 'Falta dividir entre $2a$.' },
          ],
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
          errores: {
            b: 'Compruébala: $(-5)^{2}=25$, pero $5\\cdot(-5)=-25$.',
            c: 'Compruébalo: $25^{2}=625$, pero $5\\cdot25=125$.',
            d: 'Hay otro número que también cumple $x^{2}=5x$. Búscalo.',
          },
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
          errores: [
            { valor: 8, mensaje: 'Ese es el largo. Te piden el alto.' },
            { valor: -8, mensaje: 'Cumple la ecuación, pero una medida no puede ser negativa.' },
            { valor: 24, mensaje: 'Dividiste el área entre 2. El área es largo por alto.' },
          ],
          pista: 'Dos números que multiplicados dan $-48$ y sumados dan $2$.',
          guia: ['$(x+8)(x-6)=0$.', '$x=-8$ o $x=6$.'],
          explicacion: '$x=6$ m. El largo es 8 m y $6\\cdot8=48$ m².',
        },
        p2: {
          tipo: 'opciones',
          correcta: 'd',
          errores: {
            a: 'Compruébalo: $64-16-48=0$. Sí la cumple.',
            b: 'Ser menor no basta para descartarla. Piensa qué representa $x$.',
            c: 'El largo es 8, positivo. Aquí $x$ representa el alto.',
          },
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
          errores: {
            b: 'En una sala para 100 personas no entran 250.',
            c: 'Con 150 la utilidad sería $4\\,500-2\\,250=2\\,250$ soles, no $1\\,250$.',
            d: 'Las dos dan la misma utilidad, pero falta revisar la sala.',
          },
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
          errores: {
            a: 'Así, al subir la renta se alquilarían más oficinas.',
            b: '$x$ es el número de aumentos: cada uno suma 20 soles y quita 2 oficinas.',
            d: 'El ingreso es renta por número de oficinas: se multiplican, no se suman.',
          },
          pista: 'Ingreso es renta por número de oficinas alquiladas.',
          explicacion: 'La renta sube 20 por cada aumento y las oficinas bajan 2.',
        },
        p2: {
          tipo: 'opciones',
          correcta: 'c',
          errores: {
            a: 'Revisa el signo del término con $x$ al pasarlo de lado.',
            b: 'Revisa el número solo: $20\\,240-20\\,000$ es positivo.',
          },
          pista: 'Multiplica: $20\\,000+200x-40x^{2}=20\\,240$. Pasa todo a un lado y divide entre 40.',
          explicacion: '$40x^{2}-200x+240=0$ y, al dividir entre 40, $x^{2}-5x+6=0$.',
        },
        p3: {
          tipo: 'numero',
          valor: 2,
          errores: [
            { valor: 3, mensaje: 'Esa es la otra solución. Te piden la menor.' },
            { valor: -2, mensaje: 'Dentro del paréntesis, el signo se ve al revés.' },
            { valor: -3, mensaje: 'Dentro del paréntesis, el signo se ve al revés. Además, busca la menor.' },
          ],
          pista: 'Dos números que multiplicados dan 6 y sumados dan $-5$.',
          guia: ['$(x-2)(x-3)=0$.'],
          explicacion: '$x=2$ y $x=3$. La menor es 2.',
        },
        p4: {
          tipo: 'numero',
          valor: 440,
          errores: [
            { valor: 402, mensaje: 'Cada aumento es de 20 soles, no de 1.' },
            { valor: 420, mensaje: 'Ese es un solo aumento. Son 2.' },
            { valor: 360, mensaje: 'La renta sube, no baja.' },
            { valor: 46, mensaje: 'Ese es el número de oficinas. Te piden la renta.' },
          ],
          pista: 'Son 2 aumentos de 20 soles.',
          guia: ['$400+20\\cdot2$.'],
          explicacion: '$400+40=440$ soles, con $50-4=46$ oficinas.',
        },
        p5: {
          tipo: 'opciones',
          correcta: 'c',
          errores: {
            a: 'El contrato prohíbe rentas mayores que S/ 450.',
            b: 'S/ 50 no es un número entero de aumentos de S/ 20. Busca una renta que salga de la ecuación.',
          },
          pista: 'Con $x=3$, la renta sería 460. ¿Lo permite el contrato?',
          explicacion:
            '$440\\cdot46=20\\,240$ y $460\\cdot44=20\\,240$: ingresan lo mismo, pero solo 440 respeta el tope.',
        },
      },
    },
  },
};
