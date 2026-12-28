import type { ClaveCertificacion } from '@pm/engine';

export const respuestas: ClaveCertificacion = {
  retos: {
    costos: {
      pasos: {
        p1: {
          tipo: 'clasificar',
          correctas: { a: 'fijo', b: 'variable', c: 'fijo', d: 'variable' },
          errores: {
            a: {
              variable: 'Con 5 o con 50 participantes, el alquiler cuesta lo mismo.',
            },
            b: {
              fijo: 'Si llegan 10 personas más, hay que comprar 10 cuadernos más.',
            },
            c: {
              variable: 'Su sueldo del mes no cambia con el número de participantes.',
            },
            d: {
              fijo: 'Se imprime uno por persona: si llegan más, se gasta más.',
            },
          },
          pista: 'Pregúntate: si mañana viene una persona más, ¿este gasto aumenta?',
          explicacion:
            'El local y el sueldo se pagan igual con 5 o con 50 personas. El cuaderno y el certificado se pagan por cada una.',
        },
      },
    },
    jardin: {
      pasos: {
        p1: {
          tipo: 'opciones',
          correcta: 'a',
          errores: {
            b: 'Así los 3 500 se pagan por cada niño. Son un gasto del mes completo.',
            c: '450 es lo que cobra, no lo que gasta. Busca los dos gastos.',
            d: 'Están al revés: por cada niño gasta 380, no 3 500.',
          },
          pista: '¿Cuánto gasta si hay 0 niños? ¿Y si hay 1?',
          explicacion: 'Con 0 niños gasta 3 500 y cada niño agrega 380.',
        },
      },
    },
    grafica: {
      pasos: {
        p1: {
          tipo: 'opciones',
          correcta: 'd',
          errores: {
            a: 'Mira el 30: está a la izquierda del cruce. ¿Qué recta queda arriba ahí?',
            b: 'Eso ocurre solo en el cruce, con 50 niños.',
            c: 'Sí se puede: compara la altura de las dos rectas en 30.',
          },
          pista: 'Ubica $n=30$ en el eje horizontal. ¿Qué recta está más arriba?',
          explicacion:
            '$I=13\\,500$ y $C=14\\,900$ soles: pierde $1\\,400$. A la izquierda del cruce siempre hay pérdida.',
        },
      },
    },
    equilibrio: {
      pasos: {
        p1: {
          tipo: 'numero',
          valor: 50,
          errores: [
            {
              valor: 7.777777777777778,
              mensaje: 'Dividiste entre lo que cobra. De cada 450, ya se gastan 380 en ese niño.',
            },
            {
              valor: 9.210526315789474,
              mensaje: 'Dividiste entre el gasto por niño. Primero iguala el ingreso y el costo.',
            },
            { valor: 4.216867469879518, mensaje: '$380n$ pasa restando al otro lado, no sumando.' },
            { valor: 70, mensaje: 'Eso es lo que deja cada niño, en soles. Falta dividir 3 500 entre 70.' },
          ],
          pista: 'Iguala el ingreso y el costo.',
          guia: ['$450n=380n+3\\,500$.', '$70n=3\\,500$.'],
          explicacion: '$70n=3\\,500$, entonces $n=50$ niños.',
        },
      },
    },
    signo: {
      pasos: {
        p1: {
          tipo: 'opciones',
          correcta: 'a',
          errores: {
            b: 'El costo por niño se resta, y ella lo restó bien. Mira qué pasó con los 3 500.',
            c: 'El gasto fijo también se paga: no puede desaparecer.',
            d: 'Pruébala con 0 niños: ganaría S/ 3 500 sin atender a nadie.',
          },
          pista: 'Con 0 niños, su fórmula da una ganancia de $3\\,500$ soles. ¿Tiene sentido?',
          explicacion: '$U=450n-(380n+3\\,500)=70n-3\\,500$. El paréntesis recuerda que se resta todo el costo.',
        },
      },
    },
    meta: {
      pasos: {
        p1: {
          tipo: 'numero',
          valor: 80,
          errores: [
            { valor: 30, mensaje: 'Falta cubrir el gasto fijo de 3 500 antes de ganar.' },
            { valor: -20, mensaje: '3 500 está restando: pasa sumando al otro lado.' },
            { valor: 20, mensaje: '3 500 está restando: pasa sumando al otro lado.' },
            { valor: 50, mensaje: 'Con 50 no gana ni pierde. Ahora quiere ganar 2 100.' },
          ],
          pista: 'Iguala la utilidad a $2\\,100$.',
          guia: ['$70n-3\\,500=2\\,100$.', '$70n=5\\,600$.'],
          explicacion: '$70n=5\\,600$, entonces $n=80$ niños: 30 más que en el equilibrio.',
        },
      },
    },
    contratos: {
      pasos: {
        p1: {
          tipo: 'numero',
          valor: 12.5,
          errores: [
            { valor: 5, mensaje: 'Dividiste entre 100. En el Plan A también se pagan 60 por hora.' },
            { valor: 8.333333333333334, mensaje: 'Dividiste entre 60. Iguala los dos costos completos.' },
            { valor: 3.125, mensaje: '$60x$ pasa restando al otro lado: queda $100x-60x$.' },
          ],
          pista: 'Iguala los dos costos.',
          guia: ['$500+60x=100x$.', '$500=40x$.'],
          explicacion: '$x=\\dfrac{500}{40}=12.5$ horas.',
        },
        p2: {
          tipo: 'opciones',
          correcta: 'a',
          errores: {
            b: 'Los montos están al revés: con el Plan B paga $100\\cdot20=2\\,000$.',
            c: 'Cuestan lo mismo solo con 12.5 horas. Calcula con 20.',
          },
          pista: 'Calcula los dos costos con 20 horas.',
          explicacion:
            'Plan A: $500+60\\cdot20=1\\,700$. Plan B: $100\\cdot20=2\\,000$ soles. Con muchas horas conviene el que cobra menos por hora.',
        },
      },
    },
    calzado: {
      pasos: {
        p1: {
          tipo: 'numero',
          valor: 50,
          errores: [
            { valor: 30, mensaje: 'Dividiste entre el precio. De cada par, 60 soles pagan su producción.' },
            { valor: 75, mensaje: 'Dividiste entre el costo de cada par. Usa lo que deja: $150-60$.' },
            { valor: 21.428571428571427, mensaje: 'El costo se resta del precio: $150-60$.' },
          ],
          pista: '¿Cuánto deja cada par después de pagar su costo?',
          guia: ['Cada par deja $150-60=90$ soles.', '$x=\\dfrac{4\\,500}{90}$.'],
          explicacion: '$x=50$ pares.',
        },
        p2: {
          tipo: 'numero',
          valor: 160,
          errores: [
            { valor: 110, mensaje: 'Falta cubrir los costos fijos además de la ganancia.' },
            { valor: 60, mensaje: 'Los costos fijos se suman a la ganancia, no se restan.' },
            { valor: 96, mensaje: 'Dividiste entre el precio. Usa lo que deja cada par.' },
          ],
          pista: 'Debe cubrir los costos fijos y además la ganancia.',
          guia: ['$90x-4\\,500=9\\,900$.', '$90x=14\\,400$.'],
          explicacion: '$x=160$ pares.',
        },
      },
    },
    editorial: {
      dictamen:
        'Con 18 000 ejemplares la editorial perdería S/ 50 000. Empieza a ganar desde los 20 000 y cumple la condición del banco con 26 000. No se recomienda publicar en estas condiciones: tendría que vender 8 000 ejemplares más, subir el precio o reducir los costos.',
      pasos: {
        p1: {
          tipo: 'numero',
          valor: 20000,
          errores: [
            { valor: 10000, mensaje: 'Dividiste entre el precio. De cada ejemplar, 25 soles pagan la impresión.' },
            { valor: 6666.666666666667, mensaje: 'El costo de imprimir se resta del precio: $50-25$.' },
          ],
          pista: 'Divide los costos fijos entre lo que deja cada ejemplar.',
          guia: ['Cada ejemplar deja $50-25=25$ soles.', '$x=\\dfrac{500\\,000}{25}$.'],
          explicacion: '$x=20\\,000$ ejemplares.',
        },
        p2: {
          tipo: 'numero',
          valor: -50000,
          errores: [
            {
              valor: 50000,
              mensaje: 'El tamaño es correcto, pero los costos superan a lo que entra. ¿Qué signo lleva?',
            },
            { valor: 450000, mensaje: 'Falta restar los costos fijos.' },
            { valor: 900000, mensaje: 'Eso es el ingreso. Falta restar todos los costos.' },
            { valor: 400000, mensaje: 'Falta restar lo que cuesta imprimir los ejemplares.' },
          ],
          pista: '$U=25x-500\\,000$.',
          guia: ['$25\\cdot18\\,000=450\\,000$.', '$450\\,000-500\\,000$.'],
          explicacion: '$U=-50\\,000$: una pérdida de $50\\,000$ soles.',
        },
        p3: {
          tipo: 'numero',
          valor: 26000,
          errores: [
            { valor: 6000, mensaje: 'Falta cubrir también los costos fijos.' },
            { valor: 14000, mensaje: 'Los costos fijos se suman a la ganancia, no se restan.' },
            { valor: 13000, mensaje: 'Dividiste entre el precio. Usa lo que deja cada ejemplar.' },
          ],
          pista: 'Iguala $25x-500\\,000$ a la ganancia pedida.',
          guia: ['$25x=650\\,000$.'],
          explicacion: '$x=26\\,000$ ejemplares.',
        },
        p4: {
          tipo: 'opciones',
          correcta: 'c',
          errores: {
            a: 'Que sea alta no basta: compárala con las 20 000 del equilibrio.',
            b: 'Ese margen no alcanza para pagar los costos fijos con 18 000 ejemplares.',
          },
          pista: 'Compara 18 000 con 20 000 y con 26 000.',
          explicacion: 'Las ventas esperadas quedan por debajo del equilibrio y muy lejos de la meta del banco.',
        },
      },
    },
  },
};
