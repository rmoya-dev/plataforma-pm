import type { ClaveCertificacion } from '@pm/engine';

export const respuestas: ClaveCertificacion = {
  retos: {
    investigador: {
      pasos: {
        p1: {
          tipo: 'opciones',
          correcta: 'b',
          pista: 'Prueba con $x=2$ horas. ¿Cuánto cobra?',
          explicacion:
            'Con 2 horas cobra $500+60\\cdot2=620$ soles. Los 500 no dependen de las horas, así que no se multiplican por $x$.',
        },
      },
    },
    porcentajes: {
      pasos: {
        p1: {
          tipo: 'clasificar',
          correctas: { a: 'sube', b: 'baja', c: 'parte' },
          pista: 'Descontar $20\\,\\%$ es quedarse con el $80\\,\\%$.',
          explicacion:
            'Agregar $18\\,\\%$: $x+0.18x=1.18x$. Descontar $20\\,\\%$: $x-0.20x=0.80x$. El descuento solo es $0.20x$.',
        },
      },
    },
    terreno: {
      pasos: {
        p1: {
          tipo: 'opciones',
          correcta: 'b',
          pista: 'El perímetro suma los cuatro lados: dos largos y dos anchos.',
          explicacion: '$2x+2\\cdot120=540$, es decir, $2x+240=540$. $120x$ sería el área.',
        },
      },
    },
    ancho: {
      pasos: {
        p1: {
          tipo: 'numero',
          valor: 150,
          pista: 'Resta 240 en ambos lados y después divide.',
          guia: ['$2x=540-240$.', '$2x=300$.', 'Divide entre 2.'],
          explicacion: '$2x=300$, entonces $x=150$ m. Comprobación: $2\\cdot150+240=540$.',
        },
      },
    },
    signo: {
      pasos: {
        p1: {
          tipo: 'opciones',
          correcta: 'a',
          pista: '$2x$ está sumando a la derecha. ¿Cómo pasa a la izquierda?',
          explicacion: 'Lo correcto es $5x-2x=7+8$.',
        },
        p2: {
          tipo: 'numero',
          valor: 5,
          pista: 'Usa $5x-2x=7+8$.',
          guia: ['$3x=15$.'],
          explicacion: '$3x=15$, entonces $x=5$. Comprobación: $5\\cdot5-8=17$ y $2\\cdot5+7=17$.',
        },
      },
    },
    horas: {
      pasos: {
        p1: {
          tipo: 'numero',
          valor: 15,
          pista: 'Primero descuenta lo fijo.',
          guia: ['$500+60x=1\\,400$.', '$60x=900$.'],
          explicacion: '$60x=900$, entonces $x=15$ horas.',
        },
      },
    },
    factura: {
      pasos: {
        p1: {
          tipo: 'opciones',
          correcta: 'c',
          pista: 'Compruébalo: suma a 483.80 su $18\\,\\%$. ¿Llegas a 590?',
          explicacion:
            '$483.80+0.18\\cdot483.80\\approx570.88$, no 590. El impuesto se calculó sobre el valor sin impuesto. El asistente quitó $18\\,\\%$ del total, que es una cantidad mayor.',
        },
        p2: {
          tipo: 'numero',
          valor: 500,
          pista: 'Llama $x$ al valor sin impuesto. El total es $x$ más su $18\\,\\%$.',
          guia: ['Plantea $1.18x=590$.', '$x=\\dfrac{590}{1.18}$.'],
          explicacion: '$x=\\dfrac{590}{1.18}=500$ soles. Comprobación: $500+0.18\\cdot500=590$.',
        },
      },
    },
    margen: {
      pasos: {
        p1: {
          tipo: 'opciones',
          correcta: 'a',
          pista: 'La ganancia es una parte del precio de venta, no del costo. Precio es costo más ganancia.',
          explicacion:
            'La ganancia es $0.20p$ y el costo es 5.20. Con $0.20\\cdot5.20$ ganaría $20\\,\\%$ del costo, que es menos.',
        },
        p2: {
          tipo: 'numero',
          valor: 6.5,
          pista: 'Junta los términos con $p$ en un lado.',
          guia: ['$p-0.20p=5.20$.', '$0.80p=5.20$.', 'Divide entre $0.80$.'],
          explicacion:
            '$0.80p=5.20$, entonces $p=6.50$ soles. Comprobación: gana $1.30$, que es el $20\\,\\%$ de $6.50$.',
        },
      },
    },
    peritaje: {
      dictamen:
        'Según la depreciación lineal acordada, los equipos valen hoy S/ 5 000, no S/ 6 250. Pierden S/ 1 250 cada año y llegarán a S/ 2 500 al octavo año. Se recomienda usar S/ 5 000 en la liquidación.',
      pasos: {
        p1: {
          tipo: 'numero',
          valor: 1250,
          pista: 'El valor inicial se reparte en 10 años iguales.',
          guia: ['$\\dfrac{12\\,500}{10}$.'],
          explicacion: '$\\dfrac{12\\,500}{10}=1\\,250$ soles por año.',
        },
        p2: {
          tipo: 'numero',
          valor: 5000,
          pista: 'Reemplaza $P=12\\,500$, $t=6$, $U=10$.',
          guia: ['$F=12\\,500\\left(1-\\dfrac{6}{10}\\right)$.', '$F=12\\,500\\cdot0.4$.'],
          explicacion: '$F=12\\,500\\cdot0.4=5\\,000$ soles.',
        },
        p3: {
          tipo: 'numero',
          valor: 8,
          pista: 'Ahora la incógnita es el tiempo.',
          guia: ['$12\\,500-1\\,250t=2\\,500$.', '$1\\,250t=10\\,000$.'],
          explicacion: '$1\\,250t=10\\,000$, entonces $t=8$ años.',
        },
        p4: {
          tipo: 'opciones',
          correcta: 'a',
          pista: 'Usa el valor que calculaste para el año 6.',
          explicacion: 'S/ 6 250 sería el valor a los 5 años, no a los 6.',
        },
      },
    },
  },
};
