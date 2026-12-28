import type { ClaveCertificacion } from '@pm/engine';

export const respuestas: ClaveCertificacion = {
  retos: {
    triple: {
      pasos: {
        p1: {
          tipo: 'opciones',
          correcta: 'b',
          errores: {
            a: 'Prueba con $x=5$: la asesoría tendría 15 horas. ¿Cuál debía ser mayor?',
            c: '«Triple» multiplica, no suma. Además, litigios debe ser mayor.',
            d: 'Mezclaste las dos condiciones. El total es otra ecuación: $x+y=20$.',
          },
          pista: '¿Cuál de las dos cantidades es mayor? Prueba con números: si asesoría es 5, ¿cuánto es litigios?',
          explicacion: 'Litigios es mayor: $x=3y$. Si escribes $y=3x$, la asesoría sería el triple.',
        },
      },
    },
    entradas: {
      pasos: {
        p1: {
          tipo: 'opciones',
          correcta: 'd',
          errores: {
            a: 'Los totales están intercambiados: 100 son entradas y 1 080 son soles.',
            b: 'Los precios no se suman. Y falta la ecuación que cuenta entradas.',
            c: 'Los precios están intercambiados: las generales, $x$, cuestan 8.',
          },
          pista: 'Una condición cuenta entradas y la otra cuenta dinero.',
          explicacion: 'Entradas: $x+y=100$. Dinero: cada general aporta 8 soles y cada preferente, 15.',
        },
      },
    },
    frases: {
      pasos: {
        p1: {
          tipo: 'clasificar',
          correctas: { a: 'suma', b: 'doble', c: 'igual' },
          errores: {
            a: {
              doble: 'Esta frase habla del total de las dos.',
              igual: '«Suman» no es una diferencia.',
            },
            b: {
              suma: '150 es el total. Esta frase compara.',
              igual: 'Falta el doble de mensajería: $2y$.',
            },
            c: {
              suma: '«Supera» compara: es una resta.',
              doble: 'Esta frase no menciona el doble.',
            },
          },
          pista: '«El doble de mensajería» se escribe $2y$. ¿En qué frase aparece?',
          explicacion: '«Suman» es una suma; «supera en 30» es una resta igual a 30; «30 más que el doble» es $2y+30$.',
        },
      },
    },
    horas: {
      pasos: {
        p1: {
          tipo: 'numero',
          valor: 5,
          errores: [
            { valor: 15, mensaje: 'Esas son las horas de litigios. Te piden asesoría.' },
            { valor: 6.666666666666667, mensaje: '$3y+y$ son 4 veces $y$, no 3.' },
            { valor: 10, mensaje: 'Eso sería repartir por igual. Litigios tiene el triple.' },
          ],
          pista: 'Reemplaza $x$ por $3y$ en la primera ecuación.',
          guia: ['$3y+y=20$.', '$4y=20$.'],
          explicacion: '$4y=20$, entonces $y=5$ horas.',
        },
        p2: {
          tipo: 'numero',
          valor: 15,
          errores: [
            { valor: 5, mensaje: 'Esas son las horas de asesoría. Te piden litigios.' },
            { valor: 8, mensaje: 'El triple multiplica: $3\\cdot5$.' },
            { valor: 60, mensaje: 'Es el triple de las horas de asesoría, no del total.' },
          ],
          pista: 'Es el triple.',
          guia: ['$x=3\\cdot5$.'],
          explicacion: '$x=15$ horas. Comprobación: $15+5=20$.',
        },
      },
    },
    feria: {
      pasos: {
        p1: {
          tipo: 'numero',
          valor: 40,
          errores: [
            { valor: 60, mensaje: 'Esas son las generales. Te piden las preferentes.' },
            { valor: 46.95652173913044, mensaje: 'Los precios no se suman: cada tipo tiene su propia cantidad.' },
            { valor: 280, mensaje: 'Ese es el valor de $7y$. Falta dividir.' },
            { valor: 72, mensaje: 'Así supones que todas costaron S/ 15.' },
          ],
          pista: 'Despeja $x=100-y$ y reemplaza en la ecuación del dinero.',
          guia: ['$8(100-y)+15y=1\\,080$.', '$800-8y+15y=1\\,080$.', '$7y=280$.'],
          explicacion: '$7y=280$, entonces $y=40$ entradas preferentes.',
        },
        p2: {
          tipo: 'numero',
          valor: 60,
          errores: [
            { valor: 40, mensaje: 'Esas son las preferentes. Réstalas de 100.' },
            { valor: 140, mensaje: 'Las dos cantidades suman 100: se resta.' },
            { valor: 135, mensaje: 'Así supones que todas costaron S/ 8.' },
          ],
          pista: 'Las dos suman 100.',
          guia: ['$x=100-40$.'],
          explicacion: '$x=60$. Comprobación: $8\\cdot60+15\\cdot40=480+600=1\\,080$.',
        },
      },
    },
    dieta: {
      pasos: {
        p1: {
          tipo: 'opciones',
          correcta: 'a',
          errores: {
            b: 'Los números están intercambiados: el primero es $x$, el alimento A.',
            c: '$x$ e $y$ cuentan porciones, no gramos.',
            d: '5 es el total de porciones entre los dos.',
          },
          pista: 'En $(2,3)$, el primer número es $x$. ¿Qué representa $x$ y en qué unidad?',
          explicacion: '$x=2$ porciones de A y $y=3$ de B. Comprobación: $2+3=5$ y $4\\cdot2+6\\cdot3=26$ g.',
        },
      },
    },
    mezcla: {
      pasos: {
        p1: {
          tipo: 'opciones',
          correcta: 'b',
          errores: {
            a: 'La primera cuenta litros: son 12 en total. Está bien.',
            c: 'Los porcentajes no se suman: cada uno va con sus litros.',
            d: 'Prueba con 8 y 4 litros: $0.20\\cdot8+0.50\\cdot4=3.6$, no 0.30.',
          },
          pista: '$0.20x$ son litros de alcohol puro. ¿Cuántos litros puros hay en 12 litros al $30\\,\\%$?',
          explicacion: '$0.20x+0.50y=3.6$. La solución correcta es 8 litros al $20\\,\\%$ y 4 litros al $50\\,\\%$.',
        },
      },
    },
    edades: {
      pasos: {
        p1: {
          tipo: 'opciones',
          correcta: 'd',
          errores: {
            a: 'Al hijo también le pasan 16 años.',
            b: 'Al padre también le pasan 16 años.',
            c: 'Así el hijo tendría el doble que el padre.',
          },
          pista: 'Los 16 años pasan para los dos.',
          explicacion: 'Dentro de 16 años tendrán $p+16$ y $h+16$, y la del padre será el doble.',
        },
        p2: {
          tipo: 'numero',
          valor: 12,
          errores: [
            { valor: 40, mensaje: 'Esa es la edad del padre. Te piden la del hijo.' },
            { valor: 28, mensaje: 'Esa es la edad que tendrá dentro de 16 años.' },
            { valor: 17.333333333333332, mensaje: 'El doble se cumple dentro de 16 años, no hoy.' },
            { valor: 22.666666666666668, mensaje: 'Falta restar los 32 que salen de $2\\cdot16$.' },
          ],
          pista: 'Reemplaza $p=52-h$.',
          guia: ['$52-h+16=2h+32$.', '$68-32=3h$.'],
          explicacion: '$36=3h$, entonces $h=12$ años y el padre tiene 40. Dentro de 16 años tendrán 28 y 56.',
        },
      },
    },
    paquetes: {
      dictamen:
        'Se vendieron 8 paquetes Básico y 4 Premium. Con 6 de cada uno ingresarían S/ 22 200, es decir, S/ 2 600 más sin aumentar el número total de paquetes. La meta es atractiva, si el despacho tiene tiempo para atender más paquetes Premium.',
      pasos: {
        p1: {
          tipo: 'opciones',
          correcta: 'c',
          errores: {
            a: 'Los totales están intercambiados: 12 son paquetes y 19 600 son soles.',
            b: 'Los precios no se suman: cada paquete tiene el suyo.',
          },
          pista: 'Una ecuación cuenta paquetes y la otra, soles.',
          explicacion: 'Paquetes y dinero son dos condiciones distintas.',
        },
        p2: {
          tipo: 'numero',
          valor: 4,
          errores: [
            { valor: 8, mensaje: 'Esos son los Básico. Te piden los Premium.' },
            { valor: 5.297297297297297, mensaje: 'Los precios no se suman. Reemplaza $x=12-y$.' },
            { valor: 5200, mensaje: 'Ese es el valor de $1\\,300y$. Falta dividir.' },
            { valor: 7.84, mensaje: 'Así supones que todos fueron Premium.' },
          ],
          pista: 'Reemplaza $x=12-y$ en la ecuación del dinero.',
          guia: ['$1\\,200(12-y)+2\\,500y=19\\,600$.', '$14\\,400+1\\,300y=19\\,600$.'],
          explicacion: '$1\\,300y=5\\,200$, entonces $y=4$.',
        },
        p3: {
          tipo: 'numero',
          valor: 8,
          errores: [
            { valor: 4, mensaje: 'Esos son los Premium. Réstalos de 12.' },
            { valor: 16, mensaje: 'Los dos suman 12: se resta.' },
          ],
          pista: 'En total son 12.',
          guia: ['$x=12-4$.'],
          explicacion: '$x=8$.',
        },
        p4: {
          tipo: 'numero',
          valor: 22200,
          errores: [
            { valor: 44400, mensaje: 'Eso sería con 12 de cada uno. La meta es 6 y 6.' },
            { valor: 3700, mensaje: 'Eso es uno de cada tipo. Son 6.' },
            { valor: 19600, mensaje: 'Ese es el ingreso actual.' },
            { valor: 7200, mensaje: 'Eso es solo de los Básico. Suma los Premium.' },
          ],
          pista: 'Multiplica cada precio por 6 y suma.',
          guia: ['$1\\,200\\cdot6+2\\,500\\cdot6$.'],
          explicacion: '$7\\,200+15\\,000=22\\,200$ soles.',
        },
        p5: {
          tipo: 'opciones',
          correcta: 'a',
          errores: {
            b: 'Son 12 paquetes, pero el Premium cuesta más. Compara 22 200 con 19 600.',
            c: 'Compara: 22 200 es mayor que 19 600.',
          },
          pista: 'Compara 22 200 con 19 600 soles.',
          explicacion:
            '$22\\,200-19\\,600=2\\,600$ soles más. El número no dice si el equipo tendrá tiempo: por eso el informe lo advierte.',
        },
      },
    },
  },
};
