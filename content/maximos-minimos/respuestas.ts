import type { ClaveCertificacion } from '@pm/engine';

export const respuestas: ClaveCertificacion = {
  retos: {
    signo: {
      pasos: {
        p1: {
          tipo: 'clasificar',
          correctas: { a: 'max', b: 'min', c: 'max' },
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
          pista: 'Usa $h=-\\dfrac{b}{2a}$ con $a=-1$, $b=6$.',
          guia: ['$h=-\\dfrac{6}{2\\cdot(-1)}$.', '$h=-\\dfrac{6}{-2}$.'],
          explicacion: '$h=3$ abogados.',
        },
        p2: {
          tipo: 'numero',
          valor: 14,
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
          pista: '$a=2$ y $b=-8$. Cuida los dos signos.',
          guia: ['$h=-\\dfrac{-8}{2\\cdot2}=\\dfrac{8}{4}$.'],
          explicacion: '$h=2$ audiencias.',
        },
        p2: {
          tipo: 'numero',
          valor: 12,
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
          pista: '$h=-\\dfrac{b}{2a}$ con $a=-40$, $b=200$.',
          guia: ['$h=-\\dfrac{200}{2\\cdot(-40)}=\\dfrac{200}{80}$.'],
          explicacion: '$h=2.5$. Aquí sí se acepta medio aumento: son 50 soles.',
        },
        p2: {
          tipo: 'numero',
          valor: 450,
          pista: 'Reemplaza en $400+20x$.',
          guia: ['$400+20\\cdot2.5$.'],
          explicacion: '$400+50=450$ soles, con $50-5=45$ oficinas.',
        },
        p3: {
          tipo: 'numero',
          valor: 20250,
          pista: 'Multiplica la renta por las oficinas alquiladas.',
          guia: ['$450\\cdot45$.'],
          explicacion: '$450\\cdot45=20\\,250$ soles.',
        },
        p4: {
          tipo: 'opciones',
          correcta: 'b',
          pista: 'Con 500 soles, $x=5$. ¿Cuántas oficinas quedan alquiladas?',
          explicacion: '$500\\cdot40=20\\,000$ soles. Después del máximo, subir la renta hace perder ingreso.',
        },
      },
    },
  },
};
