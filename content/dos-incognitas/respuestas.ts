import type { ClaveCertificacion } from '@pm/engine';

export const respuestas: ClaveCertificacion = {
  retos: {
    triple: {
      pasos: {
        p1: {
          tipo: 'opciones',
          correcta: 'b',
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
          pista: 'Reemplaza $x$ por $3y$ en la primera ecuación.',
          guia: ['$3y+y=20$.', '$4y=20$.'],
          explicacion: '$4y=20$, entonces $y=5$ horas.',
        },
        p2: {
          tipo: 'numero',
          valor: 15,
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
          pista: 'Despeja $x=100-y$ y reemplaza en la ecuación del dinero.',
          guia: ['$8(100-y)+15y=1\\,080$.', '$800-8y+15y=1\\,080$.', '$7y=280$.'],
          explicacion: '$7y=280$, entonces $y=40$ entradas preferentes.',
        },
        p2: {
          tipo: 'numero',
          valor: 60,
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
          pista: 'Los 16 años pasan para los dos.',
          explicacion: 'Dentro de 16 años tendrán $p+16$ y $h+16$, y la del padre será el doble.',
        },
        p2: {
          tipo: 'numero',
          valor: 12,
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
          pista: 'Una ecuación cuenta paquetes y la otra, soles.',
          explicacion: 'Paquetes y dinero son dos condiciones distintas.',
        },
        p2: {
          tipo: 'numero',
          valor: 4,
          pista: 'Reemplaza $x=12-y$ en la ecuación del dinero.',
          guia: ['$1\\,200(12-y)+2\\,500y=19\\,600$.', '$14\\,400+1\\,300y=19\\,600$.'],
          explicacion: '$1\\,300y=5\\,200$, entonces $y=4$.',
        },
        p3: { tipo: 'numero', valor: 8, pista: 'En total son 12.', guia: ['$x=12-4$.'], explicacion: '$x=8$.' },
        p4: {
          tipo: 'numero',
          valor: 22200,
          pista: 'Multiplica cada precio por 6 y suma.',
          guia: ['$1\\,200\\cdot6+2\\,500\\cdot6$.'],
          explicacion: '$7\\,200+15\\,000=22\\,200$ soles.',
        },
        p5: {
          tipo: 'opciones',
          correcta: 'a',
          pista: 'Compara 22 200 con 19 600 soles.',
          explicacion:
            '$22\\,200-19\\,600=2\\,600$ soles más. El número no dice si el equipo tendrá tiempo: por eso el informe lo advierte.',
        },
      },
    },
  },
};
