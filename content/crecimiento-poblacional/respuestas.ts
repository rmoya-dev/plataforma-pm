import type { ClaveCertificacion } from '@pm/engine';

export const respuestas: ClaveCertificacion = {
  retos: {
    ciudad: {
      pasos: {
        p1: {
          tipo: 'opciones',
          correcta: 'a',
          errores: {
            b: 'Así se duplicaría cada año. Prueba con $x=1$: ¿crece 2 %?',
            c: 'Así quedaría solo el 2 % cada año. Falta conservar el 100 %.',
            d: 'Suma muy poco: en un año daría $10\\,000.02$ habitantes.',
          },
          pista: 'Crecer $2\\,\\%$ es conservar el $100\\,\\%$ y agregar $2\\,\\%$. ¿Por qué número se multiplica?',
          explicacion:
            'Crecer $2\\,\\%$ es multiplicar por $1+0.02=1.02$ cada año. Por eso la base es $1.02$ y no $2$ ni $0.02$.',
        },
      },
    },
    comunidad: {
      pasos: {
        p1: {
          tipo: 'opciones',
          correcta: 'a',
          errores: {
            b: 'Con $1.03$ crece. Aquí la gente se va.',
            c: 'Esa es la parte que se va. Multiplica por la que se queda.',
            d: 'Así se triplicaría cada año.',
          },
          pista: 'Si se va el $3\\,\\%$, ¿qué porcentaje se queda?',
          explicacion:
            'Perder $3\\,\\%$ es quedarse con el $97\\,\\%$: $b=1-0.03=0.97$. Como está entre 0 y 1, la población decrece.',
        },
      },
    },
    cultivo: {
      pasos: {
        p1: {
          tipo: 'opciones',
          correcta: 'a',
          errores: {
            b: 'Resta: 284, 446 y 699. No son iguales.',
            c: 'Los aumentos son cada vez mayores: no se está frenando.',
            d: 'Los números suben de 500 a 1 929.',
          },
          pista:
            'Compara dos cosas: cuánto se suma y por cuánto se multiplica. Calcula $784\\div500$ y $1\\,230\\div784$.',
          explicacion:
            '$784\\div500\\approx1.57$, $1\\,230\\div784\\approx1.57$ y $1\\,929\\div1\\,230\\approx1.57$: el factor se repite. Los aumentos, en cambio, son distintos: 284, 446 y 699.',
        },
      },
    },
    'tres-anios': {
      pasos: {
        p1: {
          tipo: 'numero',
          valor: 10000 * 1.02 ** 3,
          errores: [
            { valor: 10600, mensaje: 'Sumaste 2 % de 10 000 tres veces. Cada año se calcula sobre lo que ya hay.' },
            { valor: 10200, mensaje: 'Eso es después de un año. El exponente es 3.' },
            { valor: 80000, mensaje: 'La base es $1.02$, no 2.' },
            { valor: 30600, mensaje: 'El 3 es un exponente, no un factor.' },
          ],
          pista: 'Primero la potencia y después la multiplicación.',
          guia: [
            'Reemplaza: $P(3)=10\\,000\\,(1.02)^{3}$.',
            'Calcula la potencia: $1.02^{3}=1.061208$.',
            'Multiplica por $10\\,000$ y redondea a personas enteras.',
          ],
          explicacion:
            '$P(3)=10\\,000\\cdot1.061208\\approx10\\,612$ habitantes. Sumar $2\\,\\%$ tres veces daría $10\\,600$: se perderían 12 personas por tratar el crecimiento como si fuera una recta.',
        },
      },
    },
    app: {
      pasos: {
        p1: {
          tipo: 'numero',
          valor: 1200 / 1.25 ** 10,
          errores: [
            {
              valor: 1200 * 1.25 ** 10,
              mensaje: 'Multiplicaste: eso avanza 10 años más. Para volver al inicio, divide.',
            },
            { valor: 96, mensaje: 'El 10 es un exponente: $1.25^{10}$, no $1.25\\cdot10$.' },
            { valor: 960, mensaje: 'Eso es retroceder un solo año. Son 10.' },
            {
              valor: 1200 * 0.75 ** 10,
              mensaje: 'Quitar 25 % no deshace un aumento de 25 %. Divide entre $1.25^{10}$.',
            },
          ],
          pista:
            'La app creció, así que al inicio había menos usuarios que hoy. ¿Qué operación deshace una multiplicación?',
          guia: [
            'Despeja: $N_0=\\dfrac{1\\,200}{1.25^{10}}$.',
            'Calcula $1.25^{10}\\approx9.3132$.',
            'Divide $1\\,200$ entre ese número.',
          ],
          explicacion:
            '$N_0=\\dfrac{1\\,200}{1.25^{10}}\\approx129$ usuarios. Si multiplicas en vez de dividir obtienes $11\\,176$, que sería la cifra dentro de otros 10 años.',
        },
      },
    },
    trimestres: {
      pasos: {
        p1: {
          tipo: 'opciones',
          correcta: 'a',
          errores: {
            b: '$1.25$ es correcto: conserva el 100 % y agrega el 25 %.',
            c: 'Los porcentajes de varios periodos no se suman.',
            d: 'La tasa es por trimestre. ¿Cuántos trimestres hay en 2 años?',
          },
          pista: 'La tasa es por trimestre. ¿Qué debe contar el exponente?',
          explicacion:
            'Son 8 trimestres: $1\\,200\\cdot1.25^{8}\\approx7\\,153$ usuarios. La unidad del exponente debe ser la misma que la de la tasa.',
        },
      },
    },
    patrones: {
      pasos: {
        p1: {
          tipo: 'clasificar',
          correctas: { ratones: 'crece', peces: 'tope', pacientes: 'decae', usuarios: 'crece' },
          errores: {
            ratones: {
              decae: 'De 12 a 96: suben.',
              tope: 'Los aumentos son 12, 24 y 48: cada vez mayores.',
            },
            peces: {
              crece: 'Los aumentos son 1 391, 420 y 110: cada vez menores.',
              decae: 'De 8 043 a 9 964: suben.',
            },
            pacientes: {
              crece: 'De 1 000 a 729: bajan.',
              tope: 'Un tope aparece al subir. Aquí los números bajan.',
            },
            usuarios: {
              decae: 'La base es $1.25$, mayor que 1.',
              tope: 'La fórmula solo multiplica: nada la frena.',
            },
          },
          pista:
            'Mira si los números suben o bajan. Si suben, fíjate si los aumentos son cada vez mayores o cada vez menores.',
          explicacion:
            'Los ratones se duplican y los usuarios tienen base $1.25>1$: crecen sin tope. Los pacientes se multiplican por $0.9$: decaen. Los peces aumentan cada vez menos: se acercan a un tope.',
        },
      },
    },
    'treinta-y-tres': {
      pasos: {
        p1: {
          tipo: 'opciones',
          correcta: 'a',
          errores: {
            b: 'Cada año pierde 3 % de los que quedan, que son menos.',
            c: 'Con cualquier población inicial pasa lo mismo: el 3 % es de lo que queda.',
            d: 'El factor es $0.97$, menor que 1: baja.',
          },
          pista: '¿El 3 % del segundo año se calcula sobre 2 800 personas o sobre las que quedaron?',
          explicacion:
            '$N(33)=2\\,800\\,(0.97)^{33}\\approx1\\,025$ pobladores: todavía más de un tercio. Perder un porcentaje de lo que queda nunca lleva exactamente a cero.',
        },
      },
    },
    represa: {
      dictamen:
        'Según el modelo, en el quinto año hay unos $8\\,922$ peces: faltan 78 para los $9\\,000$ exigidos, menos del $1\\,\\%$ de la meta. Hay incumplimiento por escaso margen. Como el modelo es una estimación, el informe debe señalar su margen de error antes de recomendar una penalidad.',
      pasos: {
        p1: {
          tipo: 'opciones',
          correcta: 'b',
          errores: {
            a: 'Mira la gráfica: después del año 8 casi no sube.',
            c: 'La curva sube. Lo que se acerca a cero es $e^{-0.7x}$.',
          },
          pista: 'Observa qué le pasa a la curva a partir del año 8.',
          explicacion:
            'Es una curva logística: cuando $x$ crece, $e^{-0.7x}$ se acerca a 0 y la población se acerca a $10\\,000$.',
        },
        p2: {
          tipo: 'numero',
          valor: 10000 / (1 + 4 * Math.exp(-3.5)),
          errores: [
            { valor: 10000, mensaje: 'Ese es el tope, no el año 5.' },
            { valor: 2000, mensaje: 'Esa es la población al inicio, con $x=0$.' },
            { valor: 10000 / (5 * Math.exp(-3.5)), mensaje: 'Primero multiplica 4 por la potencia y después suma 1.' },
            { valor: 10000 / (1 + 4 * Math.exp(3.5)), mensaje: 'El exponente es negativo: $-0.7\\cdot5$.' },
            { valor: 10000 / (1 + Math.exp(-3.5)), mensaje: 'Falta multiplicar la potencia por 4.' },
          ],
          pista: 'Calcula primero el denominador completo, con todos sus decimales.',
          guia: [
            'Exponente: $-0.7\\cdot5=-3.5$.',
            'Potencia: $e^{-3.5}\\approx0.030197$.',
            'Denominador: $1+4\\cdot0.030197\\approx1.120790$.',
            'Divide $10\\,000$ entre el denominador.',
          ],
          explicacion: '$P(5)=\\dfrac{10\\,000}{1.120790}\\approx8\\,922$ peces.',
        },
        p3: {
          tipo: 'opciones',
          correcta: 'a',
          errores: {
            b: '10 000 es el tope. En el año 5 calculaste 8 922.',
            c: '8 922 no es 9 000.',
          },
          pista: 'Compara $8\\,922$ con $9\\,000$.',
          explicacion: '$9\\,000-8\\,922=78$ peces de diferencia.',
        },
        p4: {
          tipo: 'numero',
          valor: 10000,
          errores: [
            { valor: 8922, mensaje: 'Eso es en el año 5. Después sigue subiendo un poco.' },
            { valor: 9000, mensaje: 'Eso exige el contrato. Mira hacia dónde va la curva.' },
            {
              valor: 2000,
              mensaje: 'Dividiste entre $1+4$: eso es al inicio. Con muchos años, la potencia casi desaparece.',
            },
          ],
          pista: 'Cuando $x$ es muy grande, $e^{-0.7x}$ se acerca a 0. ¿Qué queda en la fracción?',
          guia: ['Con $x$ muy grande, $4e^{-0.7x}$ se acerca a 0.', 'Queda $\\dfrac{10\\,000}{1+0}$.'],
          explicacion: 'Se acerca a $10\\,000$, la capacidad de carga, sin superarla.',
        },
      },
    },
  },
};
