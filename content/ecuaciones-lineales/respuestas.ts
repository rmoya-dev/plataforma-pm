import type { ClaveCertificacion } from '@pm/engine';

// Los mensajes de cada error son los del anexo C del encargo (docs/ENCARGO_MEJORA_PEDAGOGICA.md).

const VALOR_SIN_IMPUESTO = 'El 18 % se calculó sobre el valor sin impuesto, no sobre 590.';

export const respuestas: ClaveCertificacion = {
  retos: {
    investigador: {
      pasos: {
        p1: {
          tipo: 'opciones',
          correcta: 'b',
          errores: {
            a: 'Así los 500 se cobran en cada hora. Con 2 horas serían 1 120. Calcula cuánto cobra en realidad.',
            c: 'Así cobra 500 por cada hora. ¿Qué monto se paga una sola vez?',
            d: 'Así los 500 también se multiplican por 60. Con 2 horas cobraría S/ 30 120. ¿Tiene sentido?',
          },
          pista: 'Prueba con $x=2$ horas. ¿Cuánto cobra?',
          explicacion:
            'Con 2 horas cobra $500+60\\cdot2=620$ soles. Los 500 no dependen de las horas, así que no se multiplican por $x$.',
        },
      },
    },
    terreno: {
      pasos: {
        p1: {
          tipo: 'opciones',
          correcta: 'b',
          errores: {
            a: 'Sumaste un ancho y un largo: es solo media vuelta.',
            c: 'Largo por ancho da el área. Aquí te dan la vuelta completa.',
            d: 'Contaste los dos anchos, pero un solo largo.',
          },
          pista: 'El perímetro suma los cuatro lados: dos largos y dos anchos.',
          explicacion: '$2x+2\\cdot120=540$, es decir, $2x+240=540$.',
        },
      },
    },
    porcentajes: {
      pasos: {
        p1: {
          tipo: 'clasificar',
          correctas: { a: 'sube', b: 'baja', c: 'parte' },
          errores: {
            a: {
              baja: 'El resultado es menor que $x$, pero el precio subió.',
              parte: 'El resultado es menor que $x$, pero el precio subió.',
            },
            b: {
              sube: '$1.18x$ es mayor que $x$. Un descuento debe bajar el precio.',
              parte: '$0.20x$ es lo que te descuentan. ¿Cuánto queda por pagar?',
            },
            c: {
              sube: '$1.18x$ es mayor que $x$. El descuento es solo una parte del precio.',
              baja: '$0.80x$ es lo que pagas. Te piden solo la parte que se quitó.',
            },
          },
          pista: 'Descontar 20 % es quedarse con el 80 %.',
          explicacion: 'Agregar 18 %: $x+0.18x=1.18x$. Descontar 20 %: $x-0.20x=0.80x$. El descuento solo es $0.20x$.',
        },
      },
    },
    horas: {
      pasos: {
        p1: {
          tipo: 'numero',
          valor: 15,
          errores: [
            { valor: 1400 / 60, mensaje: 'Dividiste los 1 400 completos. Primero quita los 500 fijos.' },
            { valor: 1900 / 60, mensaje: 'Sumaste los 500. Como ya están incluidos en el total, se restan.' },
            { valor: 900, mensaje: 'Vas bien: es lo que se pagó por las horas. Falta dividir entre 60.' },
          ],
          pista: 'Primero descuenta lo fijo.',
          guia: ['$500+60x=1\\,400$.', '$60x=900$.', 'Divide entre 60.'],
          explicacion: '$60x=900$, entonces $x=15$ horas. Comprobación: $500+60\\cdot15=1\\,400$.',
        },
      },
    },
    ancho: {
      pasos: {
        p1: {
          tipo: 'numero',
          valor: 150,
          errores: [
            { valor: 270, mensaje: 'Dividiste antes de restar 240.' },
            { valor: 300, mensaje: 'Ese es el valor de $2x$. Falta dividir entre 2.' },
            { valor: 390, mensaje: 'Sumaste 240. Para deshacer una suma, se resta.' },
          ],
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
          errores: {
            b: 'El 8 está restando. Al sumar 8 en los dos lados desaparece de la izquierda: eso está bien.',
            c: 'No hace falta multiplicar. Mira qué pasó con cada término que cambió de lado.',
            d: 'Mira $2x$: a la derecha está sumando. ¿Qué operación lo quita de ahí?',
          },
          pista: '$2x$ está sumando a la derecha. ¿Cómo pasa a la izquierda?',
          explicacion: 'Lo correcto es $5x-2x=7+8$.',
        },
        p2: {
          tipo: 'numero',
          valor: 5,
          errores: [
            { valor: 15, mensaje: 'Ese es el valor de $3x$. Falta dividir entre 3.' },
            { valor: 15 / 7, mensaje: 'Seguiste usando $7x$. Al corregir queda $5x-2x=3x$.' },
          ],
          pista: 'Usa $5x-2x=7+8$.',
          guia: ['$3x=15$.', 'Divide entre 3.'],
          explicacion: '$3x=15$, entonces $x=5$. Comprobación: $5\\cdot5-8=17$ y $2\\cdot5+7=17$.',
        },
      },
    },
    factura: {
      pasos: {
        p1: {
          tipo: 'opciones',
          correcta: 'c',
          errores: {
            a: VALOR_SIN_IMPUESTO,
            b: '18 % no son 18 soles: es una parte de una cantidad.',
            d: 'Así agregas el impuesto otra vez. Aquí quieres quitarlo.',
          },
          pista: 'Compruébalo: suma a 483.80 su 18 %. ¿Llegas a 590?',
          explicacion:
            '$483.80\\cdot1.18\\approx570.88$, no 590. El asistente quitó 18 % del total, que es una cantidad mayor que el valor sin impuesto.',
        },
        p2: {
          tipo: 'numero',
          valor: 500,
          errores: [
            { valor: 483.8, mensaje: 'Comprueba: $483.80\\cdot1.18\\approx570.88$, no 590.' },
            { valor: 696.2, mensaje: 'Agregaste el impuesto en vez de quitarlo.' },
          ],
          pista: 'Llama $x$ al valor sin impuesto. El total es $x$ más su 18 %.',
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
          errores: {
            b: 'Eso es ganar 20 % del costo. Te piden 20 % del precio de venta.',
            c: 'Sumaste 20 céntimos, no el 20 %.',
            d: 'Así vendes por menos de lo que te costó.',
          },
          pista: 'La ganancia es una parte del precio de venta, no del costo. Precio es costo más ganancia.',
          explicacion: 'La ganancia es $0.20p$ y el costo es 12. Precio es costo más ganancia.',
        },
        p2: {
          tipo: 'numero',
          valor: 15,
          errores: [
            { valor: 14.4, mensaje: 'Eso es ganar 20 % del costo. Te piden 20 % del precio de venta.' },
            { valor: 10, mensaje: 'Así vendes por menos de lo que te costó.' },
            { valor: 12.2, mensaje: 'Sumaste 20 céntimos, no el 20 %.' },
          ],
          pista: 'Junta los términos con $p$ en un lado.',
          guia: ['$p-0.20p=12$.', '$0.80p=12$.', 'Divide entre 0.80.'],
          explicacion: '$0.80p=12$, entonces $p=15$ soles. Comprobación: gana 3, que es el 20 % de 15.',
        },
      },
    },
    peritaje: {
      dictamen:
        'Los equipos valen hoy S/ 5 000, no S/ 6 250. Pierden S/ 1 250 cada año y llegarán a S/ 2 500 al octavo año. Se recomienda usar S/ 5 000 en la liquidación.',
      alFinal:
        'Lo que hiciste también se escribe $F=P\\left(1-\\dfrac{t}{U}\\right)$. $P$ es el precio inicial, $t$ los años de uso, $U$ la vida útil y $F$ el valor que queda. Pruébala: $12\\,500\\left(1-\\dfrac{6}{10}\\right)=5\\,000$.',
      pasos: {
        p1: {
          tipo: 'numero',
          valor: 1250,
          errores: [
            {
              valor: 12500 / 6,
              mensaje: 'Dividiste entre los años de uso. La pérdida se reparte en toda la vida útil.',
            },
          ],
          pista: 'El precio inicial se reparte en 10 años iguales.',
          guia: ['Divide 12 500 entre 10.'],
          explicacion: '$\\dfrac{12\\,500}{10}=1\\,250$ soles por año.',
        },
        expresion: {
          tipo: 'opciones',
          correcta: 'c',
          errores: {
            a: 'Así el equipo valdría más cada año.',
            b: 'Eso es lo que perdió, no lo que vale.',
            d: 'Así el valor se multiplica por los años. El precio inicial es fijo.',
          },
          pista: 'Parte del precio inicial y piensa qué le pasa cada año.',
          explicacion: 'El precio inicial es fijo y cada año se restan 1 250 soles.',
        },
        p2: {
          tipo: 'numero',
          valor: 5000,
          errores: [
            { valor: 7500, mensaje: 'Eso es lo que perdió en 6 años. Réstalo del precio inicial.' },
            { valor: 6250, mensaje: 'Sería el valor a los 5 años. Ya pasaron 6.' },
          ],
          pista: 'En tu expresión, escribe 6 en lugar de $t$.',
          guia: ['$1\\,250\\cdot6=7\\,500$.', '$12\\,500-7\\,500$.'],
          explicacion: '$12\\,500-1\\,250\\cdot6=5\\,000$ soles.',
        },
        p3: {
          tipo: 'numero',
          valor: 8,
          errores: [
            { valor: 2, mensaje: 'Son los años que le quedarían de vida útil. Te piden los años desde la compra.' },
          ],
          pista: 'Ahora la incógnita es el tiempo.',
          guia: ['$12\\,500-1\\,250t=2\\,500$.', '$1\\,250t=10\\,000$.', 'Divide entre 1 250.'],
          explicacion: '$1\\,250t=10\\,000$, entonces $t=8$ años.',
        },
        p4: {
          tipo: 'opciones',
          correcta: 'a',
          errores: {
            b: 'Sería el valor a los 5 años. Ya pasaron 6.',
            c: 'Ese fue el precio de compra. Con 6 años de uso, los equipos ya valen menos.',
          },
          pista: 'Usa el valor que calculaste para el año 6.',
          explicacion: 'Es el valor que corresponde a los 6 años de uso.',
        },
      },
    },
  },
};
