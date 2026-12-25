import type { ClaveCertificacion } from '@pm/engine';

export const respuestas: ClaveCertificacion = {
  retos: {
    comparacion: {
      pasos: {
        p1: {
          tipo: 'opciones',
          correcta: 'b',
          pista: 'Si las cantidades son iguales, $y=z$. Pasa $z$ al otro lado.',
          explicacion: '$y=z$ equivale a $y-z=0$, que es la forma ordenada para resolver el sistema.',
        },
      },
    },
    cultivos: {
      pasos: {
        p1: {
          tipo: 'clasificar',
          correctas: { a: 'total', b: 'costo', c: 'compara' },
          pista: '¿Qué números del texto aparecen en cada ecuación?',
          explicacion:
            'La suma cuenta hectáreas; con los precios se cuenta dinero; $y=2x$ dice que hay el doble de papa que de maíz.',
        },
      },
    },
    faltan: {
      pasos: {
        p1: {
          tipo: 'opciones',
          correcta: 'b',
          pista: 'Prueba con $x=2$ y después con $x=3$. ¿Cumplen las dos condiciones?',
          explicacion: '$(2,4,9)$ y $(3,6,6)$ cumplen las dos condiciones. Falta un dato más para decidir.',
        },
      },
    },
    escalonado: {
      pasos: {
        p1: {
          tipo: 'numero',
          valor: 2,
          pista: 'Empieza por la última ecuación.',
          guia: ['$2z=4$.'],
          explicacion: '$z=2$.',
        },
        p2: {
          tipo: 'numero',
          valor: 3,
          pista: 'Reemplaza $z=2$ en la segunda.',
          guia: ['$y+2=5$.'],
          explicacion: '$y=3$.',
        },
        p3: {
          tipo: 'numero',
          valor: 1,
          pista: 'Reemplaza en la primera. Cuida el signo de $-z$.',
          guia: ['$x+2\\cdot3-2=5$.', '$x+4=5$.'],
          explicacion: '$x=1$. Comprobación: $1+6-2=5$.',
        },
      },
    },
    elimina: {
      pasos: {
        p1: {
          tipo: 'opciones',
          correcta: 'c',
          pista: 'Al multiplicar por $-2$, ¿en qué se convierte el 6?',
          explicacion: '$-2x-2y-2z=-12$. Al sumar: $-3y-z=3-12=-9$. Olvidó multiplicar el 6.',
        },
      },
    },
    cafe: {
      pasos: {
        p1: {
          tipo: 'numero',
          valor: 40,
          pista: 'Reemplaza $x=100-2y$ en la ecuación del costo.',
          guia: ['$2.2(100-2y)+4.9y=240$.', '$220-4.4y+4.9y=240$.', '$0.5y=20$.'],
          explicacion: '$0.5y=20$, entonces $y=40$ kg. De tipo C también son 40 kg.',
        },
        p2: {
          tipo: 'numero',
          valor: 20,
          pista: 'En total son 100 kg.',
          guia: ['$x=100-2\\cdot40$.'],
          explicacion: '$x=20$ kg. Costo: $2.2\\cdot20+2.3\\cdot40+2.6\\cdot40=44+92+104=240$ soles.',
        },
      },
    },
    refrigerio: {
      pasos: {
        p1: {
          tipo: 'opciones',
          correcta: 'b',
          pista: 'Reemplaza $x=2$, $y=2$, $z=1$ en cada ecuación, en orden.',
          explicacion: '$2\\cdot2+2\\cdot1=6$ cumple. Pero $2+5\\cdot2=12$, no 11. La solución es $(1,2,2)$.',
        },
      },
    },
    filas: {
      pasos: {
        p1: {
          tipo: 'clasificar',
          correctas: { a: 'una', b: 'ninguna', c: 'infinitas' },
          pista: '¿Qué valores de $z$ hacen verdadera cada igualdad?',
          explicacion:
            '$2z=4$ da un solo valor. $0z=5$ nunca es verdad. $0z=0$ se cumple con cualquier $z$. En todos los casos se supone que las otras dos filas son correctas.',
        },
      },
    },
    taquilla: {
      dictamen:
        'Se vendieron $26\\,000$ boletos populares, $32\\,500$ de preferencia y $13\\,500$ de palco. La declaración de $15\\,000$ palcos no coincide con las otras condiciones: hay una diferencia de $1\\,500$ boletos que la empresa debe sustentar.',
      pasos: {
        p1: {
          tipo: 'opciones',
          correcta: 'a',
          pista: '«El triple de la suma» necesita paréntesis.',
          explicacion: 'El 3 multiplica a toda la suma $x+y$.',
        },
        p2: {
          tipo: 'numero',
          valor: 13500,
          pista: 'Reemplaza $x+y$ en $3(x+y)=13z$.',
          guia: ['$3(72\\,000-z)=13z$.', '$216\\,000-3z=13z$.', '$216\\,000=16z$.'],
          explicacion: '$z=\\dfrac{216\\,000}{16}=13\\,500$ boletos.',
        },
        p3: {
          tipo: 'numero',
          valor: 26000,
          pista: 'Reemplaza $y$ en $x+y=58\\,500$.',
          guia: ['$x+x+6\\,500=58\\,500$.', '$2x=52\\,000$.'],
          explicacion: '$x=26\\,000$ boletos.',
        },
        p4: {
          tipo: 'numero',
          valor: 32500,
          pista: 'Son $6\\,500$ más que los populares.',
          guia: ['$26\\,000+6\\,500$.'],
          explicacion: '$y=32\\,500$. Comprobación: $26\\,000+32\\,500+13\\,500=72\\,000$.',
        },
        p5: {
          tipo: 'opciones',
          correcta: 'b',
          pista: 'Compara $15\\,000$ con $13\\,500$.',
          explicacion: '$15\\,000-13\\,500=1\\,500$ boletos.',
        },
      },
    },
  },
};
