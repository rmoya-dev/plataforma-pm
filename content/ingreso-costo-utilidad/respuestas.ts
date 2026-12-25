import type { ClaveCertificacion } from '@pm/engine';

export const respuestas: ClaveCertificacion = {
  retos: {
    costos: {
      pasos: {
        p1: {
          tipo: 'clasificar',
          correctas: { a: 'fijo', b: 'variable', c: 'fijo', d: 'variable' },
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
          pista: '¿Cuánto gasta si hay 0 niños? ¿Y si hay 1?',
          explicacion: 'Con 0 niños gasta 3 500 y cada niño agrega 380.',
        },
      },
    },
    grafica: {
      pasos: {
        p1: {
          tipo: 'opciones',
          correcta: 'd',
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
          pista: 'Iguala los dos costos.',
          guia: ['$500+60x=100x$.', '$500=40x$.'],
          explicacion: '$x=\\dfrac{500}{40}=12.5$ horas.',
        },
        p2: {
          tipo: 'opciones',
          correcta: 'a',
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
          pista: '¿Cuánto deja cada par después de pagar su costo?',
          guia: ['Cada par deja $150-60=90$ soles.', '$x=\\dfrac{4\\,500}{90}$.'],
          explicacion: '$x=50$ pares.',
        },
        p2: {
          tipo: 'numero',
          valor: 160,
          pista: 'Debe cubrir los costos fijos y además la ganancia.',
          guia: ['$90x-4\\,500=9\\,900$.', '$90x=14\\,400$.'],
          explicacion: '$x=160$ pares.',
        },
      },
    },
    editorial: {
      dictamen:
        'Con 18 000 ejemplares la editorial perdería S/ 50 000. Empieza a ganar desde los 20 000 y cumple la condición del banco con 26 000. No se recomienda publicar en estas condiciones: tendría que vender 8 000 ejemplares más, subir el precio o reducir los costos.',
      pasos: {
        p1: {
          tipo: 'numero',
          valor: 20000,
          pista: 'Divide los costos fijos entre lo que deja cada ejemplar.',
          guia: ['Cada ejemplar deja $50-25=25$ soles.', '$x=\\dfrac{500\\,000}{25}$.'],
          explicacion: '$x=20\\,000$ ejemplares.',
        },
        p2: {
          tipo: 'numero',
          valor: -50000,
          pista: '$U=25x-500\\,000$.',
          guia: ['$25\\cdot18\\,000=450\\,000$.', '$450\\,000-500\\,000$.'],
          explicacion: '$U=-50\\,000$: una pérdida de $50\\,000$ soles.',
        },
        p3: {
          tipo: 'numero',
          valor: 26000,
          pista: 'Iguala $25x-500\\,000$ a la ganancia pedida.',
          guia: ['$25x=650\\,000$.'],
          explicacion: '$x=26\\,000$ ejemplares.',
        },
        p4: {
          tipo: 'opciones',
          correcta: 'c',
          pista: 'Compara 18 000 con 20 000 y con 26 000.',
          explicacion: 'Las ventas esperadas quedan por debajo del equilibrio y muy lejos de la meta del banco.',
        },
      },
    },
  },
};
