import type { ClaveCertificacion } from '@pm/engine';

export const respuestas: ClaveCertificacion = {
  retos: {
    signo: {
      pasos: {
        p1: {
          tipo: 'clasificar',
          correctas: { a: 'max', b: 'min', c: 'max' },
          errores: {
            a: {
              min: 'Mira solo el número de $x^{2}$: es negativo, así que se abre hacia abajo.',
            },
            b: {
              max: 'Mira solo el número de $x^{2}$: es positivo, aunque $8x$ se reste.',
            },
            c: {
              min: 'Mira solo el número de $x^{2}$: es negativo, así que se abre hacia abajo.',
            },
          },
          pista: 'Fíjate en el número que acompaña a $x^{2}$.',
          explicacion:
            '$a=-1$ y $a=-3$ son negativos: abren hacia abajo y tienen máximo. $a=2$ es positivo: abre hacia arriba y tiene mínimo.',
        },
      },
    },
    tabla: {
      pasos: {
        p1: {
          tipo: 'opciones',
          correcta: 'a',
          errores: {
            b: 'El 0 se repite en $x=3$: no es el centro. Hay un valor más bajo.',
            c: 'Ese es el primer punto de la tabla. Busca el centro de la simetría.',
            d: 'Los números están intercambiados: primero va el valor de $x$.',
          },
          pista: 'Busca el centro de la simetría: ¿alrededor de qué columna se repiten los valores?',
          explicacion: 'Los valores 3 y 0 se repiten a ambos lados de $x=2$, donde está el menor valor, $-1$.',
        },
      },
    },
    forma: {
      pasos: {
        p1: {
          tipo: 'opciones',
          correcta: 'b',
          errores: {
            a: 'Con $x=-3$ el cuadrado vale 36, no 0.',
            c: 'Los números están intercambiados: primero va el valor de $x$.',
            d: 'El 2 está restando: conserva su signo.',
          },
          pista: '¿Qué valor de $x$ hace que el cuadrado valga 0?',
          explicacion:
            'Con $x=3$ el cuadrado vale 0 y $f(3)=-2$. Dentro del paréntesis el signo se ve al revés; afuera, no.',
        },
      },
    },
    estudio: {
      pasos: {
        p1: {
          tipo: 'numero',
          valor: 3,
          errores: [
            { valor: -3, mensaje: 'Hay dos signos menos: el resultado es positivo.' },
            { valor: 6, mensaje: 'Falta dividir entre el doble de $a$.' },
            { valor: 12, mensaje: '$2a$ va en el denominador: se divide, no se multiplica.' },
            { valor: 14, mensaje: 'Ese es el número de casos. Te piden cuántos abogados.' },
          ],
          pista: 'Usa $h=-\\dfrac{b}{2a}$ con $a=-1$, $b=6$.',
          guia: ['$h=-\\dfrac{6}{2\\cdot(-1)}$.', '$h=-\\dfrac{6}{-2}$.'],
          explicacion: '$h=3$ abogados.',
        },
        p2: {
          tipo: 'numero',
          valor: 14,
          errores: [
            { valor: 32, mensaje: 'Primero se eleva al cuadrado y después se pone el signo menos: es $-9$.' },
            { valor: 9, mensaje: 'Falta sumar el 5.' },
            { valor: 5, mensaje: 'Ese es el resultado con 0 abogados. Reemplaza $x=3$.' },
            { valor: 3, mensaje: 'Ese es el número de abogados. Te piden los casos.' },
          ],
          pista: 'Reemplaza $x=3$. El cuadrado va antes que el signo menos.',
          guia: ['$f(3)=-(3)^{2}+6\\cdot3+5$.', '$f(3)=-9+18+5$.'],
          explicacion: '$f(3)=14$ casos. Con más de 3 abogados, el equipo resuelve menos.',
        },
      },
    },
    defensoria: {
      pasos: {
        p1: {
          tipo: 'numero',
          valor: 2,
          errores: [
            { valor: -2, mensaje: '$b$ ya es negativo: menos por menos da más.' },
            { valor: 4, mensaje: 'Divide entre $2a=4$, no entre $a$.' },
            { valor: 12, mensaje: 'Ese es el costo mínimo. Te piden el número de audiencias.' },
          ],
          pista: '$a=2$ y $b=-8$. Cuida los dos signos.',
          guia: ['$h=-\\dfrac{-8}{2\\cdot2}=\\dfrac{8}{4}$.'],
          explicacion: '$h=2$ audiencias.',
        },
        p2: {
          tipo: 'numero',
          valor: 12,
          errores: [
            { valor: 20, mensaje: 'Ese es el costo con 0 audiencias. Reemplaza $x=2$.' },
            { valor: 44, mensaje: 'Revisa el signo: $8x$ se resta.' },
            { valor: 12000, mensaje: 'Es correcto en soles, pero el campo pide miles de soles.' },
            { valor: 2, mensaje: 'Ese es el número de audiencias. Te piden el costo.' },
          ],
          pista: 'Reemplaza $x=2$.',
          guia: ['$f(2)=2\\cdot4-8\\cdot2+20$.'],
          explicacion: '$f(2)=8-16+20=12$, es decir, $12\\,000$ soles.',
        },
      },
    },
    error: {
      pasos: {
        p1: {
          tipo: 'opciones',
          correcta: 'c',
          errores: {
            a: 'El 5 es la altura con $x=0$. Calcula $f(3)$.',
            b: 'Revisa el signo: $-\\dfrac{-6}{2}$ es positivo.',
            d: 'Falta dividir entre 2, y el 5 es la altura con $x=0$.',
          },
          pista: '$h=-\\dfrac{-6}{2}$. Después calcula $f(h)$.',
          explicacion: '$h=3$ y $f(3)=9-18+5=-4$. El 5 es el corte con el eje vertical, no el valor mínimo.',
        },
      },
    },
    memoria: {
      pasos: {
        p1: {
          tipo: 'opciones',
          correcta: 'c',
          errores: {
            a: 'Los números están intercambiados: $x$ mide minutos y va primero.',
            b: 'El número de $x^{2}$ es negativo: el vértice es el punto más alto.',
            d: 'El 22 es el total recordado, no lo que agrega cada minuto.',
          },
          pista: 'En $(3,22)$, el primer número es $x$. ¿Qué mide $x$?',
          explicacion: 'Después de 3 minutos aparece la fatiga y el modelo indica que se recuerda menos.',
        },
      },
    },
    terapia: {
      pasos: {
        p1: {
          tipo: 'opciones',
          correcta: 'c',
          errores: {
            a: 'Compara: $f(2)=10$ y $f(4)=6$. Con más sesiones, bajó.',
            b: 'Con 1 sesión ya sube: $f(1)=9$.',
            d: 'El 20 es el tope de la escala, pero el modelo no llega ahí. Calcula $f(h)$.',
          },
          pista: 'Calcula el vértice: $h=-\\dfrac{4}{2\\cdot(-1)}$.',
          explicacion:
            '$h=2$ y $f(2)=-4+8+6=10$. Con 4 sesiones, $f(4)=6$, igual que con ninguna. Es un modelo de clase, no una recomendación clínica.',
        },
      },
    },
    renta: {
      dictamen:
        'El ingreso máximo es S/ 20 250 con una renta de S/ 450 y 45 oficinas alquiladas. A S/ 500 se alquilarían 40 y el ingreso sería S/ 20 000, igual que hoy y con 10 oficinas vacías. No se recomienda la propuesta del gestor.',
      pasos: {
        p1: {
          tipo: 'numero',
          valor: 2.5,
          errores: [
            { valor: -2.5, mensaje: 'Hay dos signos menos: el resultado es positivo.' },
            { valor: 5, mensaje: 'Dividiste entre 40. El denominador es $2a=-80$.' },
            { valor: 0.4, mensaje: 'Está al revés: es $200\\div80$.' },
          ],
          pista: '$h=-\\dfrac{b}{2a}$ con $a=-40$, $b=200$.',
          guia: ['$h=-\\dfrac{200}{2\\cdot(-40)}=\\dfrac{200}{80}$.'],
          explicacion: '$h=2.5$. Aquí sí se acepta medio aumento: son 50 soles.',
        },
        p2: {
          tipo: 'numero',
          valor: 450,
          errores: [
            { valor: 402.5, mensaje: 'Cada aumento es de 20 soles, no de 1.' },
            { valor: 50, mensaje: 'Eso es lo que sube. Súmalo a la renta de 400.' },
            { valor: 45, mensaje: 'Ese es el número de oficinas. Te piden la renta.' },
          ],
          pista: 'Reemplaza en $400+20x$.',
          guia: ['$400+20\\cdot2.5$.'],
          explicacion: '$400+50=450$ soles, con $50-5=45$ oficinas.',
        },
        p3: {
          tipo: 'numero',
          valor: 20250,
          errores: [
            { valor: 22500, mensaje: 'Al subir la renta ya no se alquilan las 50 oficinas.' },
            { valor: 20000, mensaje: 'Ese es el ingreso de hoy, sin aumentos.' },
            { valor: 18000, mensaje: 'Olvidaste subir la renta: son 45 oficinas a 450 soles.' },
            { valor: 21375, mensaje: 'Se desocupan 2 oficinas por aumento: $2\\cdot2.5=5$.' },
          ],
          pista: 'Multiplica la renta por las oficinas alquiladas.',
          guia: ['$450\\cdot45$.'],
          explicacion: '$450\\cdot45=20\\,250$ soles.',
        },
        p4: {
          tipo: 'opciones',
          correcta: 'b',
          errores: {
            a: 'La renta más alta deja más oficinas vacías. Calcula el ingreso con $x=5$.',
            c: 'Eso sería con las 50 oficinas alquiladas. A S/ 500 quedan 40.',
          },
          pista: 'Con 500 soles, $x=5$. ¿Cuántas oficinas quedan alquiladas?',
          explicacion: '$500\\cdot40=20\\,000$ soles. Después del máximo, subir la renta hace perder ingreso.',
        },
      },
    },
  },
};
