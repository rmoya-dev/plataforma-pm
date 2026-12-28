import type { ClaveCertificacion } from '@pm/engine';

export const respuestas: ClaveCertificacion = {
  retos: {
    cruce: {
      pasos: {
        p1: {
          tipo: 'opciones',
          correcta: 'a',
          errores: {
            b: 'Los números están intercambiados: primero va el valor horizontal.',
            c: 'Ese punto está solo en la primera recta. Busca dónde se cruzan.',
            d: 'Esos números son los de las ecuaciones, no los del punto de cruce.',
          },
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
          errores: {
            a: 'Cumplir la primera no basta. Prueba también la segunda.',
            b: 'La primera sí se cumple: $4+1=5$.',
            d: 'Calcula la segunda: $2\\cdot4-1$. ¿Da 5?',
          },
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
          errores: {
            a: {
              una: 'Prueba: si $x+y$ vale 4, ¿puede valer 7 a la vez?',
              infinitas: 'A la izquierda dicen lo mismo, pero a la derecha no.',
            },
            b: {
              una: 'Multiplica la primera por 2 y compárala con la segunda.',
              ninguna: 'Multiplica la primera por 2: no se contradicen.',
            },
            c: {
              ninguna: 'Las rectas tienen distinta inclinación: se cruzan.',
              infinitas: 'No son la misma ecuación multiplicada por un número.',
            },
          },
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
          errores: {
            b: 'Para quitar $-y$ se suma $y$, no se resta. Prueba con $x=3$ y $y=2$.',
            c: 'Al sumar $y$ en los dos lados, queda $1+y$.',
          },
          pista: 'Suma $y$ a ambos lados de $x-y=1$.',
          explicacion: '$x-y+y=1+y$, entonces $x=y+1$.',
        },
        p2: {
          tipo: 'numero',
          valor: 2,
          errores: [
            { valor: 2.5714285714285716, mensaje: 'Falta restar el 4 antes de dividir.' },
            { valor: 3, mensaje: 'Ese es el valor de $x$. Aquí te piden $y$.' },
            { valor: 3.142857142857143, mensaje: 'El 4 está sumando: pasa restando al otro lado.' },
          ],
          pista: 'Pon paréntesis: el 4 multiplica a toda la expresión.',
          guia: ['$4(y+1)+3y=18$.', '$4y+4+3y=18$.', '$7y=14$.'],
          explicacion: '$7y=14$, entonces $y=2$.',
        },
        p3: {
          tipo: 'numero',
          valor: 3,
          errores: [
            { valor: 1, mensaje: 'Usa $x=y+1$: se suma 1, no se resta.' },
            { valor: 2, mensaje: 'Ese es el valor de $y$. Falta calcular $x$.' },
          ],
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
          errores: [
            { valor: -1, mensaje: 'Revisa los signos al juntar las $x$.' },
            { valor: 0, mensaje: 'Al multiplicar por 2, también se multiplica el 1.' },
            { valor: -2, mensaje: 'Ese es el valor de $y$. Primero halla $x$.' },
          ],
          pista: 'Multiplica ambos lados por 2 para quitar la fracción.',
          guia: ['$1-3x=\\dfrac{1-5x}{2}$.', '$2-6x=1-5x$.', 'Junta las $x$: $2-1=6x-5x$.'],
          explicacion: '$2-6x=1-5x$, entonces $x=1$.',
        },
        p2: {
          tipo: 'numero',
          valor: -2,
          errores: [
            { valor: 2, mensaje: 'Revisa el signo: $1-3$ es negativo.' },
            { valor: 4, mensaje: 'El 3 se resta: $1-3\\cdot1$.' },
            { valor: -3, mensaje: 'Falta sumar el 1.' },
          ],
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
          errores: {
            b: 'Así las $x$ quedan iguales, pero las $y$ no se anulan al sumar.',
            c: 'Quedaría $+y$ con $+3y$: al sumar no se anulan.',
            d: '9 es el resultado de la segunda ecuación. Mira los números de $y$.',
          },
          pista: 'La segunda tiene $+3y$. ¿Qué necesitas en la primera para que se anulen?',
          explicacion: 'Al multiplicar por 3 queda $3x-3y=6$, y $-3y+3y=0$.',
        },
        p2: {
          tipo: 'numero',
          valor: 3,
          errores: [
            { valor: 15, mensaje: 'Ese es el valor de $5x$. Falta dividir entre 5.' },
            { valor: 1, mensaje: 'Ese es el valor de $y$. Aquí te piden $x$.' },
            { valor: 0.6, mensaje: 'A la derecha también se suma: $6+9$.' },
          ],
          pista: 'Las $y$ desaparecen al sumar.',
          guia: ['$5x=15$.'],
          explicacion: '$5x=15$, entonces $x=3$.',
        },
        p3: {
          tipo: 'numero',
          valor: 1,
          errores: [
            { valor: 5, mensaje: '$3-y=2$: $y$ se está restando.' },
            { valor: -1, mensaje: 'Revisa el signo: $3-y=2$, entonces $y=3-2$.' },
            { valor: 3, mensaje: 'Ese es el valor de $x$. Falta calcular $y$.' },
          ],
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
          errores: {
            a: 'Falta mirar los números de $x$: $2x+x=3x$.',
            b: 'Puede eliminar cualquiera de las dos. Aquí la $y$ ya se anula al sumar.',
            d: 'Comprueba: con $x=10\\div3$, ¿se cumplen las dos ecuaciones?',
          },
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
          errores: {
            a: '0 y 5 no son los valores de $x$ y $y$: es una igualdad que quedó sin letras.',
            b: 'Habría infinitas si quedara $0=0$.',
            c: 'Otro método lleva a la misma contradicción.',
          },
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
          errores: {
            a: 'Agrupa por factura: la primera tiene 2 consultas y 3 escritos.',
            c: 'Las consultas y los escritos tienen precios distintos: no se juntan.',
          },
          pista: 'Cada factura es una ecuación: cantidad por precio, sumado.',
          explicacion: 'Factura 1: 2 consultas y 3 escritos. Factura 2: 4 consultas y 1 escrito.',
        },
        p2: {
          tipo: 'numero',
          valor: 90,
          errores: [
            { valor: 120, mensaje: 'Ese es el precio del escrito. Te piden el de la consulta.' },
            { valor: 108, mensaje: 'Eso es un promedio de la primera factura. Los precios son distintos.' },
            { valor: 198, mensaje: 'Revisa: $2x-12x$ da $-10x$, y $540-1\\,440$ da $-900$.' },
            { valor: 96, mensaje: 'Eso es un promedio de la segunda factura. Los precios son distintos.' },
          ],
          pista: 'De la segunda ecuación, $y=480-4x$.',
          guia: ['$2x+3(480-4x)=540$.', '$2x+1\\,440-12x=540$.', '$-10x=-900$.'],
          explicacion: '$-10x=-900$, entonces $x=90$ soles.',
        },
        p3: {
          tipo: 'numero',
          valor: 120,
          errores: [
            { valor: 90, mensaje: 'Ese es el precio de la consulta. Te piden el del escrito.' },
            { valor: 390, mensaje: 'Falta multiplicar 90 por las 4 consultas.' },
            { valor: 360, mensaje: 'Eso cuestan las 4 consultas. Réstalo de 480.' },
          ],
          pista: 'Usa $y=480-4x$.',
          guia: ['$y=480-4\\cdot90$.'],
          explicacion: '$y=480-360=120$ soles.',
        },
        p4: {
          tipo: 'numero',
          valor: 510,
          errores: [
            { valor: 210, mensaje: 'Sumaste un precio de cada uno. Son 3 consultas y 2 escritos.' },
            { valor: 540, mensaje: 'Ese monto es de la primera factura. Aquí son 3 consultas y 2 escritos.' },
            { valor: 550, mensaje: 'Eso es lo que cobraron. Calcula lo que correspondía.' },
            { valor: 1050, mensaje: 'Multiplica cada precio solo por su cantidad.' },
          ],
          pista: 'Son 3 consultas y 2 escritos.',
          guia: ['$3\\cdot90+2\\cdot120$.'],
          explicacion: '$270+240=510$ soles.',
        },
        p5: {
          tipo: 'opciones',
          correcta: 'c',
          errores: {
            a: 'Compara lo cobrado, S/ 550, con el monto que calculaste.',
            b: 'Compara con la tercera factura, no con la primera: el monto correcto es el que calculaste.',
          },
          pista: 'Resta el monto correcto al monto cobrado.',
          explicacion: '$550-510=40$ soles de más.',
        },
      },
    },
  },
};
