import type { ClaveCertificacion } from '@pm/engine';

export const respuestas: ClaveCertificacion = {
  retos: {
    'tabla-n': {
      pasos: {
        p1: {
          tipo: 'opciones',
          correcta: 'a',
          errores: {
            b: 'Resta: $5.61$, $2.92$, $2.00$ y $0.98$. No son iguales.',
            c: 'Los aumentos son cada vez menores: el último no llega a 1 sol.',
            d: 'De $1\\,259.71$ a $1\\,271.22$: sube.',
          },
          pista: 'Resta cada monto con el anterior y compara los aumentos.',
          explicacion:
            'Los aumentos son 5.61, 2.92, 2.00 y 0.98 soles: cada vez menores. El monto se acerca a un techo.',
        },
      },
    },
    techo: {
      pasos: {
        p1: {
          tipo: 'numero',
          valor: 1000 * Math.exp(0.24),
          errores: [
            { valor: 1240, mensaje: 'Eso es interés simple. Usa la tecla $e^{x}$.' },
            { valor: 1259.71, mensaje: 'Así capitaliza una vez al año. Busca el techo.' },
            { valor: 1000 * Math.exp(0.08), mensaje: 'Falta multiplicar la tasa por los 3 años.' },
            { valor: 1271.22, mensaje: 'Ese es el monto capitalizando cada día. El techo está un poco más arriba.' },
          ],
          pista: 'Calcula primero el exponente: $0.08\\cdot3$.',
          guia: [
            'Exponente: $0.08\\cdot3=0.24$.',
            'Potencia: $e^{0.24}\\approx1.271249$.',
            'Multiplica por $1\\,000$.',
          ],
          explicacion: '$1\\,000\\,e^{0.24}\\approx1\\,271.25$ soles: apenas 3 céntimos más que capitalizar cada día.',
        },
      },
    },
    publicidad: {
      pasos: {
        p1: {
          tipo: 'opciones',
          correcta: 'c',
          errores: {
            a: 'Continuo dice cada cuánto se capitaliza, no cuánto se gana.',
            b: 'No rinden lo mismo: el continuo da un poco más.',
            d: 'La tasa y el plazo son justo lo que fija el máximo.',
          },
          pista: 'Piensa en el techo que calculaste.',
          explicacion:
            'Capitalizar a cada instante no multiplica la tasa. Con $8\\,\\%$ durante 3 años, el dinero crece como máximo $1.2712$ veces.',
        },
      },
    },
    reparacion: {
      pasos: {
        p1: {
          tipo: 'numero',
          valor: 20000 * Math.exp(0.12),
          tolerancia: 0.02,
          errores: [
            { valor: 22400, mensaje: 'Eso es interés simple.' },
            { valor: 22497.28, mensaje: 'Así capitaliza una vez al año. Aquí es continuo.' },
            { valor: 20000 * Math.exp(0.04), mensaje: 'Falta multiplicar la tasa por los 3 años.' },
          ],
          pista: 'El exponente es $r\\cdot t=0.04\\cdot3$.',
          guia: ['Exponente: $0.04\\cdot3=0.12$.', '$M=20\\,000\\,e^{0.12}$.'],
          explicacion: '$M=20\\,000\\,e^{0.12}\\approx22\\,549.94$ soles.',
        },
        p2: {
          tipo: 'numero',
          valor: 20000 * Math.exp(0.12) - 20000,
          tolerancia: 0.02,
          errores: [
            { valor: 22549.94, mensaje: 'Ese es el monto. Resta el capital.' },
            { valor: 2400, mensaje: 'Eso es interés simple.' },
          ],
          pista: 'Resta el capital al monto.',
          guia: ['$I=M-C$.'],
          explicacion: '$I=22\\,549.94-20\\,000=2\\,549.94$ soles.',
        },
      },
    },
    maestria: {
      pasos: {
        p1: {
          tipo: 'numero',
          valor: 5000 * Math.exp(-0.1839),
          tolerancia: 0.02,
          errores: [
            {
              valor: 5000 * Math.exp(0.1839),
              mensaje: 'Sale más que la meta. Para volver al presente, el exponente es negativo.',
            },
            { valor: 5000 / 1.0613 ** 3, mensaje: 'Así capitaliza una vez al año. Aquí es continuo.' },
            { valor: 5000 * Math.exp(-0.0613), mensaje: 'Falta multiplicar la tasa por los 3 años.' },
            { valor: 5000 * (1 - 0.1839), mensaje: 'No se resta el porcentaje: se divide entre la potencia.' },
          ],
          pista: 'Buscas el capital, no el monto: el resultado debe ser menor que 5 000.',
          guia: ['Exponente: $0.0613\\cdot3=0.1839$.', '$C=5\\,000\\,e^{-0.1839}$.'],
          explicacion: '$C=5\\,000\\,e^{-0.1839}\\approx4\\,160.10$ soles.',
        },
      },
    },
    mariana: {
      pasos: {
        p1: {
          tipo: 'opciones',
          correcta: 'c',
          errores: {
            a: '$5.15$ % en decimal es $0.0515$, y por 3 años da $0.1545$: esa parte está bien.',
            b: 'Sumar interés daría un depósito todavía mayor.',
            d: '¿Depositarías S/ 3 501 para recibir S/ 3 000 después de 3 años?',
          },
          pista: 'Si el dinero crece, ¿el depósito de hoy es mayor o menor que la meta?',
          explicacion: 'El compañero avanzó en el tiempo cuando debía retroceder.',
        },
        p2: {
          tipo: 'numero',
          valor: 3000 * Math.exp(-0.1545),
          tolerancia: 0.06,
          errores: [
            { valor: 3501, mensaje: 'Ese es el resultado del compañero: avanza en el tiempo.' },
            { valor: 3000 / 1.0515 ** 3, mensaje: 'Así capitaliza una vez al año. Aquí es continuo.' },
            { valor: 3000 * (1 - 0.1545), mensaje: 'No se resta el porcentaje: se divide entre la potencia.' },
          ],
          pista: 'Para retroceder, el exponente es negativo.',
          guia: ['$C=\\dfrac{3\\,000}{e^{0.1545}}=3\\,000\\,e^{-0.1545}$.'],
          explicacion: '$C=3\\,000\\,e^{-0.1545}\\approx2\\,570.53$ soles.',
        },
      },
    },
    detector: {
      pasos: {
        p1: {
          tipo: 'clasificar',
          correctas: { uno: 'exagerada', dos: 'posible', tres: 'exagerada' },
          errores: {
            uno: {
              posible: 'Promete duplicar. Calcula el máximo: $1\\,000\\,e^{0.06\\cdot5}$.',
            },
            dos: {
              exagerada: 'Calcula el máximo: $1\\,000\\,e^{0.05\\cdot2}$. ¿Pasa de 1 100?',
            },
            tres: {
              posible: 'Con 10 % en un año no se gana 30 %.',
            },
          },
          pista: 'Calcula el techo de cada anuncio: $1\\,000\\,e^{r\\,t}$. Si la promesa lo supera, es exagerada.',
          explicacion:
            'Los techos son $1\\,000\\,e^{0.3}\\approx1\\,349.86$, $1\\,000\\,e^{0.1}\\approx1\\,105.17$ y $1\\,000\\,e^{0.1}\\approx1\\,105.17$ soles. Solo la segunda promesa queda por debajo.',
        },
      },
    },
    tea: {
      pasos: {
        p1: {
          tipo: 'numero',
          valor: (Math.exp(0.06) - 1) * 100,
          errores: [
            { valor: Math.exp(0.06) * 100, mensaje: 'Falta restar 1, que es el dinero que ya tenías.' },
            { valor: 0.0618, mensaje: 'Está en decimal. Multiplica por 100 para tener el porcentaje.' },
          ],
          pista: '$\\text{TEA}=e^{0.06}-1$. Multiplica por 100 para tener el porcentaje.',
          guia: ['$e^{0.06}\\approx1.061837$.', 'Resta 1 y multiplica por 100.'],
          explicacion: '$e^{0.06}-1\\approx0.0618$, es decir, $6.18\\,\\%$ anual.',
        },
        p2: {
          tipo: 'opciones',
          correcta: 'b',
          errores: {
            a: 'Compara tasas efectivas: la de Delta es la que acabas de calcular.',
            c: 'La efectiva de Delta y la de Eco no son iguales. Mira los decimales.',
          },
          pista: 'Compara 6.18 % con 6.15 %.',
          explicacion:
            'Las tasas del anuncio engañan; las efectivas permiten comparar. En 8 años, Delta deja S/ 204.66 más que Eco.',
        },
      },
    },
    defensoria: {
      dictamen:
        'Se recomienda el Banco Anual: a 8 años acumula S/ 216 603.12, frente a S/ 215 861.13 del Banco Continuo (S/ 741.99 más). La afirmación del asesor es falsa: capitalizar al máximo no compensa una tasa menor.',
      pasos: {
        p1: {
          tipo: 'numero',
          valor: 0.364,
          errores: [
            { valor: 36.4, mensaje: 'La tasa va en decimal: $0.0455$.' },
            { valor: 0.0455, mensaje: 'Esa es la tasa. Falta multiplicar por los 8 años.' },
            { valor: 0.376, mensaje: 'Usaste la tasa del Banco Anual.' },
            { valor: 3.64, mensaje: 'Revisa la coma decimal: $4.55$ % es $0.0455$.' },
          ],
          pista: 'Escribe la tasa en decimal y multiplícala por los años.',
          guia: ['$0.0455\\cdot8$.'],
          explicacion: '$r\\cdot t=0.0455\\cdot8=0.364$.',
        },
        p2: {
          tipo: 'numero',
          valor: 150000 * Math.exp(0.364),
          tolerancia: 0.05,
          errores: [
            { valor: 150000 * 1.0455 ** 8, mensaje: 'Así capitaliza una vez al año. Este banco es continuo.' },
            { valor: 204600, mensaje: 'Eso es interés simple.' },
            { valor: 150000 * Math.exp(0.0455), mensaje: 'Falta multiplicar la tasa por los 8 años.' },
          ],
          pista: 'Usa la tecla $e^{x}$ con $0.364$.',
          guia: ['$M=150\\,000\\,e^{0.364}$.'],
          explicacion: '$150\\,000\\,e^{0.364}\\approx215\\,861.13$ soles.',
        },
        p3: {
          tipo: 'numero',
          valor: 150000 * 1.047 ** 8,
          tolerancia: 0.05,
          errores: [
            { valor: 150000 * Math.exp(0.376), mensaje: 'Este banco capitaliza una vez al año: no lleva $e$.' },
            { valor: 206400, mensaje: 'Eso es interés simple.' },
            { valor: 150000 * 1.0455 ** 8, mensaje: 'Esa es la tasa del Banco Continuo. Mira la otra fila.' },
          ],
          pista: 'Capitaliza cada año: $C\\,(1+r)^{t}$.',
          guia: ['$M=150\\,000\\,(1.047)^{8}$.'],
          explicacion: '$150\\,000\\,(1.047)^{8}\\approx216\\,603.12$ soles.',
        },
        p4: {
          tipo: 'opciones',
          correcta: 'c',
          errores: {
            a: 'Compara los dos montos que calculaste. ¿Cuál es mayor?',
            b: 'Los montos se diferencian en más de 700 soles.',
          },
          pista: 'Compara los dos montos que calculaste.',
          explicacion: 'La frecuencia ayuda, pero la tasa pesa más.',
        },
      },
    },
  },
};
