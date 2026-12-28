import type { ClaveCertificacion } from '@pm/engine';

export const respuestas: ClaveCertificacion = {
  retos: {
    comparacion: {
      pasos: {
        p1: {
          tipo: 'opciones',
          correcta: 'b',
          errores: {
            a: 'Sumar cero significaría que no hay horas. La frase dice que son iguales.',
            c: 'Así los internos tendrían las horas de los otros dos juntos.',
            d: 'Prueba con 5 y 5: son iguales, pero multiplicadas dan 25.',
          },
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
          errores: {
            a: {
              costo: 'No aparece ningún costo por hora.',
              compara: 'Suma las tres cantidades: es un total.',
            },
            b: {
              total: '45, 60 y 50 son soles por hora: se cuenta dinero.',
              compara: '45, 60 y 50 son soles por hora: se cuenta dinero.',
            },
            c: {
              total: 'Falta $z$: no es un total.',
              costo: 'El 2 no es un costo del texto.',
            },
          },
          pista: '¿Qué números del texto aparecen en cada ecuación?',
          explicacion:
            'La suma cuenta horas; con los costos se cuenta dinero; $y=2x$ dice que hay el doble de asesorías que de trámites.',
        },
      },
    },
    faltan: {
      pasos: {
        p1: {
          tipo: 'opciones',
          correcta: 'b',
          errores: {
            a: 'Con 15 en total hay muchas formas de repartir.',
            c: '5, 5 y 5 suman 15, pero no hay el doble de internos.',
            d: 'No se contradice: $(2,4,9)$ cumple los dos datos.',
          },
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
          errores: [
            { valor: 8, mensaje: 'El 2 multiplica a $z$: para quitarlo, divide.' },
            { valor: 6, mensaje: 'El 2 multiplica a $z$: para quitarlo, divide.' },
            { valor: 4, mensaje: 'Falta dividir entre 2.' },
          ],
          pista: 'Empieza por la última ecuación.',
          guia: ['$2z=4$.'],
          explicacion: '$z=2$.',
        },
        p2: {
          tipo: 'numero',
          valor: 3,
          errores: [
            { valor: 7, mensaje: 'El 2 está sumando: pasa restando.' },
            { valor: 5, mensaje: 'Falta restar $z=2$.' },
            { valor: 2, mensaje: 'Ese es el valor de $z$. Falta calcular $y$.' },
          ],
          pista: 'Reemplaza $z=2$ en la segunda.',
          guia: ['$y+2=5$.'],
          explicacion: '$y=3$.',
        },
        p3: {
          tipo: 'numero',
          valor: 1,
          errores: [
            { valor: -3, mensaje: '$z$ se resta en la primera: al pasar, suma.' },
            { valor: 9, mensaje: 'Revisa: $x+6-2=5$, es decir, $x+4=5$.' },
            { valor: 4, mensaje: 'Falta multiplicar $y$ por 2.' },
          ],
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
          errores: {
            a: 'Revisa las $y$: $-2y-y$ da $-3y$.',
            b: 'Revisa las $z$: $-2z+z$ da $-z$.',
            d: 'Revisa el número de la derecha: $6\\cdot(-2)$ no es 0.',
          },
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
          errores: [
            { valor: 20, mensaje: 'Esas son las horas de internos. Te piden las de orientadores.' },
            { valor: 80, mensaje: 'Esas son las de orientadores y tutores juntas.' },
            { valor: 200, mensaje: 'Ese es el valor de $5y$. Falta dividir.' },
            { valor: 33.333333333333336, mensaje: 'Solo dos cantidades son iguales, no las tres.' },
          ],
          pista: 'Reemplaza $x=100-2y$ en la ecuación del gasto.',
          guia: ['$22(100-2y)+49y=2\\,400$.', '$2\\,200-44y+49y=2\\,400$.', '$5y=200$.'],
          explicacion: '$5y=200$, entonces $y=40$ horas de orientadores. De tutores también son 40.',
        },
        p2: {
          tipo: 'numero',
          valor: 20,
          errores: [
            { valor: 60, mensaje: 'Resta también las horas de tutores: son otras 40.' },
            { valor: 40, mensaje: 'Esas son las de orientadores. Te piden las de internos.' },
            { valor: 80, mensaje: 'Esas son las de orientadores y tutores juntas. Réstalas de 100.' },
          ],
          pista: 'En total son 100 horas.',
          guia: ['$x=100-2\\cdot40$.'],
          explicacion: '$x=20$ horas. Gasto: $22\\cdot20+23\\cdot40+26\\cdot40=440+920+1\\,040=2\\,400$ soles.',
        },
      },
    },
    refrigerio: {
      pasos: {
        p1: {
          tipo: 'opciones',
          correcta: 'b',
          errores: {
            a: 'Revisa la segunda: $2+5\\cdot2$. ¿Da 11?',
            c: 'La primera sí se cumple: $2\\cdot2+2\\cdot1=6$.',
            d: 'Cumplir la primera no basta: deben cumplirse las tres.',
          },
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
          errores: {
            a: {
              ninguna: 'Hay un valor que la cumple: $z=2$.',
              infinitas: 'Solo $z=2$ la cumple.',
            },
            b: {
              una: 'Cero por cualquier número es 0, nunca 5.',
              infinitas: 'Cero por cualquier número es 0, nunca 5.',
            },
            c: {
              una: 'Prueba con $z=1$ y con $z=7$: las dos cumplen.',
              ninguna: 'Prueba con $z=1$: $0\\cdot1=0$. Sí se cumple.',
            },
          },
          pista: '¿Qué valores de $z$ hacen verdadera cada igualdad?',
          explicacion:
            '$2z=4$ da un solo valor. $0z=5$ nunca es verdad. $0z=0$ se cumple con cualquier $z$. En todos los casos se supone que las otras dos filas son correctas.',
        },
      },
    },
    taquilla: {
      dictamen:
        'Hubo 260 estudiantes, 325 profesionales y 135 invitados. La cifra declarada, 150 invitados, no coincide con las otras condiciones: hay 15 inscripciones sin pago que los organizadores deben sustentar.',
      pasos: {
        p1: {
          tipo: 'opciones',
          correcta: 'a',
          errores: {
            b: 'El triple es de toda la suma: faltan paréntesis.',
            c: 'Multiplicaste 13 por 3. El 3 va con la suma y el 13, con $z$.',
            d: 'Los números están intercambiados.',
          },
          pista: '«El triple de la suma» necesita paréntesis.',
          explicacion: 'El 3 multiplica a toda la suma $x+y$.',
        },
        p2: {
          tipo: 'numero',
          valor: 135,
          errores: [
            { valor: 166, mensaje: 'Olvidaste quitar los invitados del total: $x+y=720-z$.' },
            { valor: 216, mensaje: '$3z$ pasa sumando: queda $16z$, no $10z$.' },
            { valor: 585, mensaje: 'Esos son estudiantes y profesionales juntos.' },
            { valor: 45, mensaje: 'El 3 también multiplica al 720.' },
          ],
          pista: 'Reemplaza $x+y$ en $3(x+y)=13z$.',
          guia: ['$3(720-z)=13z$.', '$2\\,160-3z=13z$.', '$2\\,160=16z$.'],
          explicacion: '$z=\\dfrac{2\\,160}{16}=135$ invitados.',
        },
        p3: {
          tipo: 'numero',
          valor: 260,
          errores: [
            { valor: 325, mensaje: 'Esos son los profesionales. Te piden los estudiantes.' },
            { valor: 292.5, mensaje: 'No son la mitad: hay 65 profesionales más.' },
            { valor: 520, mensaje: 'Ese es el valor de $2x$. Falta dividir.' },
          ],
          pista: 'Reemplaza $y$ en $x+y=585$.',
          guia: ['$x+x+65=585$.', '$2x=520$.'],
          explicacion: '$x=260$ estudiantes.',
        },
        p4: {
          tipo: 'numero',
          valor: 325,
          errores: [
            { valor: 195, mensaje: 'Son 65 más que los estudiantes: se suma.' },
            { valor: 260, mensaje: 'Esos son los estudiantes.' },
            { valor: 65, mensaje: 'Esa es la diferencia. Súmala a los estudiantes.' },
          ],
          pista: 'Son 65 más que los estudiantes.',
          guia: ['$260+65$.'],
          explicacion: '$y=325$. Comprobación: $260+325+135=720$.',
        },
        p5: {
          tipo: 'opciones',
          correcta: 'b',
          errores: {
            a: 'Declararon 150 y calculaste 135.',
            c: 'Hay tres condiciones para tres incógnitas: los datos alcanzan.',
          },
          pista: 'Compara 150 con 135.',
          explicacion: '$150-135=15$ invitados de más.',
        },
      },
    },
  },
};
