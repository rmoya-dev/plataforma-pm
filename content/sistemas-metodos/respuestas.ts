import type { ClaveCertificacion } from '@pm/engine';

export const respuestas: ClaveCertificacion = {
  retos: {
    cruce: {
      pasos: {
        p1: {
          tipo: 'opciones',
          correcta: 'a',
          pista: 'Ubica el punto donde se cruzan. Primero se lee $x$ (horizontal) y después $y$ (vertical).',
          explicacion: '$2+3=5$ y $2-3=-1$: el par $(2,3)$ cumple las dos ecuaciones.',
        },
      },
    },
    comprueba: {
      pasos: {
        p1: {
          tipo: 'opciones',
          correcta: 'c',
          pista: 'Reemplaza $x=4$, $y=1$ también en $2x-y$.',
          explicacion:
            '$2\\cdot4-1=7$, no $5$. Un par es solución solo si cumple todas las ecuaciones, como un requisito legal que exige dos condiciones.',
        },
      },
    },
    cuantas: {
      pasos: {
        p1: {
          tipo: 'clasificar',
          correctas: { a: 'ninguna', b: 'infinitas', c: 'una' },
          pista: '¿Puede una misma suma valer 4 y 7? ¿Alguna ecuación es la otra multiplicada por un número?',
          explicacion:
            '$x+y$ no puede valer 4 y 7 a la vez: ninguna. $2x+4y=10$ es el doble de $x+2y=5$: infinitas. En el tercero, las rectas se cruzan en $(2,5)$: una.',
        },
      },
    },
    sustitucion: {
      pasos: {
        p1: {
          tipo: 'opciones',
          correcta: 'a',
          pista: 'Suma $y$ a ambos lados de $x-y=1$.',
          explicacion: '$x-y+y=1+y$, entonces $x=y+1$.',
        },
        p2: {
          tipo: 'numero',
          valor: 2,
          pista: 'Pon paréntesis: el 4 multiplica a toda la expresión.',
          guia: ['$4(y+1)+3y=18$.', '$4y+4+3y=18$.', '$7y=14$.'],
          explicacion: '$7y=14$, entonces $y=2$.',
        },
        p3: {
          tipo: 'numero',
          valor: 3,
          pista: 'Usa $x=y+1$.',
          guia: ['$x=2+1$.'],
          explicacion: '$x=3$. Comprobación: $3-2=1$ y $4\\cdot3+3\\cdot2=18$.',
        },
      },
    },
    igualacion: {
      pasos: {
        p1: {
          tipo: 'numero',
          valor: 1,
          pista: 'Multiplica ambos lados por 2 para quitar la fracción.',
          guia: ['$1-3x=\\dfrac{1-5x}{2}$.', '$2-6x=1-5x$.', 'Junta las $x$: $2-1=6x-5x$.'],
          explicacion: '$2-6x=1-5x$, entonces $x=1$.',
        },
        p2: {
          tipo: 'numero',
          valor: -2,
          pista: 'Reemplaza en $y=1-3x$.',
          guia: ['$y=1-3\\cdot1$.'],
          explicacion: '$y=-2$. Comprobación: $5\\cdot1+2\\cdot(-2)=1$.',
        },
      },
    },
    reduccion: {
      pasos: {
        p1: {
          tipo: 'opciones',
          correcta: 'a',
          pista: 'La segunda tiene $+3y$. ¿Qué necesitas en la primera para que se anulen?',
          explicacion: 'Al multiplicar por 3 queda $3x-3y=6$, y $-3y+3y=0$.',
        },
        p2: {
          tipo: 'numero',
          valor: 3,
          pista: 'Las $y$ desaparecen al sumar.',
          guia: ['$5x=15$.'],
          explicacion: '$5x=15$, entonces $x=3$.',
        },
        p3: {
          tipo: 'numero',
          valor: 1,
          pista: 'Usa $x-y=2$.',
          guia: ['$3-y=2$.'],
          explicacion: '$y=1$. Comprobación: $2\\cdot3+3\\cdot1=9$.',
        },
      },
    },
    suma: {
      pasos: {
        p1: {
          tipo: 'opciones',
          correcta: 'c',
          pista: 'Suma lo que está a la derecha de cada igual: $11$ y $1$.',
          explicacion: '$11+1=12$, entonces $3x=12$, $x=4$ y $y=3$. Comprobación: $2\\cdot4+3=11$ y $4-3=1$.',
        },
      },
    },
    'cero-cero': {
      pasos: {
        p1: {
          tipo: 'opciones',
          correcta: 'd',
          pista: '¿Es verdad que $0=5$?',
          explicacion:
            'La primera dice que $3x+6y=15$ y la segunda, que $3x+6y=20$. No pueden cumplirse a la vez: las rectas son paralelas. Otro método daría lo mismo.',
        },
      },
    },
    facturas: {
      dictamen:
        'Cada consulta cuesta S/ 90 y cada escrito, S/ 120. La tercera factura debía ser de S/ 510, no de S/ 550: el reclamo procede y corresponde devolver S/ 40.',
      pasos: {
        p1: {
          tipo: 'opciones',
          correcta: 'b',
          pista: 'Cada factura es una ecuación: cantidad por precio, sumado.',
          explicacion: 'Factura 1: 2 consultas y 3 escritos. Factura 2: 4 consultas y 1 escrito.',
        },
        p2: {
          tipo: 'numero',
          valor: 90,
          pista: 'De la segunda ecuación, $y=480-4x$.',
          guia: ['$2x+3(480-4x)=540$.', '$2x+1\\,440-12x=540$.', '$-10x=-900$.'],
          explicacion: '$-10x=-900$, entonces $x=90$ soles.',
        },
        p3: {
          tipo: 'numero',
          valor: 120,
          pista: 'Usa $y=480-4x$.',
          guia: ['$y=480-4\\cdot90$.'],
          explicacion: '$y=480-360=120$ soles.',
        },
        p4: {
          tipo: 'numero',
          valor: 510,
          pista: 'Son 3 consultas y 2 escritos.',
          guia: ['$3\\cdot90+2\\cdot120$.'],
          explicacion: '$270+240=510$ soles.',
        },
        p5: {
          tipo: 'opciones',
          correcta: 'c',
          pista: 'Resta el monto correcto al monto cobrado.',
          explicacion: '$550-510=40$ soles de más.',
        },
      },
    },
  },
};
