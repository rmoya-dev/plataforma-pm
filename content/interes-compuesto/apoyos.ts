import type { Apoyo } from '../tipos.ts';

// Ayuda por reto, con ejemplos de otros datos. Pendiente de revisión de la responsable.

export const apoyos: Readonly<Record<string, Apoyo>> = {
  'segundo-anio': {
    titulo: 'Qué cambia al capitalizar',
    parrafos: [
      '[[Capitalizar|capitalizar]] es juntar los intereses con el [[capital]]. El año siguiente empieza con ese total, no con lo que pusiste al inicio.',
    ],
    ejemplo: {
      situacion: 'Una deuda de S/ 2 000 crece 10 % anual y capitaliza cada año.',
      pasos: [
        'Primer año: el interés es $2\\,000\\cdot0.10=200$. Se deben 2 200.',
        'Los 200 ya son parte de la deuda.',
        'Segundo año: $2\\,200\\cdot0.10=220$. Son 20 más que el año anterior.',
        'Esos 20 son el interés de los primeros 200.',
      ],
    },
    cuidado: 'Si los intereses no se juntan con el capital, es interés simple.',
  },
  tabla: {
    titulo: 'Simple o compuesto en una tabla',
    parrafos: [
      'Es la misma prueba del tema anterior. Resta los montos seguidos: si aumenta siempre lo mismo, es simple. Divídelos: si el resultado se repite, es compuesto.',
      'De la división sale la tasa.',
    ],
    ejemplo: {
      situacion: 'Una cuenta muestra S/ 500, S/ 540, S/ 583.20. ¿Qué interés es?',
      pasos: [
        'Resta: 40 y $43.20$. No aumenta lo mismo: no es simple.',
        'Divide: $540\\div500=1.08$ y $583.20\\div540=1.08$.',
        'Se repite: es compuesto. $1.08=1+0.08$, así que la tasa es 8 %.',
      ],
    },
    cuidado: '$1.08$ es el factor. La tasa es solo lo que pasa de 1.',
  },
  diferencia: {
    titulo: 'Calcular un monto compuesto',
    parrafos: [
      'Si capitaliza una vez al año, usa $M=C\\,(1+r)^{t}$. Primero la potencia, después multiplica por el [[capital]].',
      'Lo que te piden es una diferencia: falta una resta al final.',
    ],
    ejemplo: {
      situacion:
        'S/ 2 000 al 5 % anual durante 6 años. Con interés simple serían S/ 2 600. ¿Cuánto más da el compuesto?',
      pasos: [
        'Factor: $1+0.05=1.05$.',
        'Potencia: $1.05^{6}\\approx1.340096$.',
        'Monto: $2\\,000\\cdot1.340096\\approx2\\,680.19$.',
        'Diferencia: $2\\,680.19-2\\,600=80.19$ soles.',
      ],
    },
    cuidado: 'No redondees la potencia a dos decimales: el resultado cambia varios soles.',
  },
  frecuencias: {
    titulo: 'Contar capitalizaciones',
    parrafos: [
      '$n$ responde una pregunta: ¿cuántas veces en un año el banco va a [[capitalizar]]? Divide los 12 meses del año entre los meses de cada periodo.',
    ],
    ejemplo: {
      situacion: 'Un préstamo capitaliza cada bimestre. ¿Cuánto vale $n$?',
      pasos: ['Un bimestre son 2 meses.', 'En un año caben $12\\div2=6$ bimestres.', 'Entonces $n=6$.'],
    },
    cuidado: '«Cada 2 meses» no es $n=2$. El 2 son los meses; $n$ son las veces.',
  },
  investigacion: {
    titulo: 'Repartir la tasa',
    parrafos: [
      'La [[tasa anual]] es para todo el año. Si el banco capitaliza varias veces, en cada una paga solo una parte: divide la tasa entre $n$.',
      'El exponente cuenta todas las capitalizaciones: $n$ por los años.',
    ],
    ejemplo: {
      situacion: 'S/ 8 000 al 6 % anual con capitalización mensual, durante 2 años.',
      pasos: [
        'Mensual: $n=12$. Tasa por mes: $\\dfrac{0.06}{12}=0.005$.',
        'Exponente: $12\\cdot2=24$ meses.',
        '$M=8\\,000\\,(1.005)^{24}\\approx9\\,017.28$ soles.',
        'Interés: $9\\,017.28-8\\,000=1\\,017.28$ soles.',
      ],
      completar: [
        'Capitalizaciones: $12\\cdot2=$ {{24}}.',
        'Tasa por mes, en decimal: {{0.005}}.',
        'Interés: $M-$ {{8000}}.',
      ],
    },
    cuidado: 'Se cambian las dos cosas: la tasa se divide y el exponente se multiplica.',
  },
  'valor-presente': {
    titulo: 'Volver del futuro al presente',
    parrafos: [
      'Conoces el [[monto]] y buscas el capital. Ya lo hiciste con poblaciones: para retroceder, se divide. Ese capital es el [[valor presente]].',
    ],
    ejemplo: {
      situacion: '¿Cuánto depositar hoy para tener S/ 10 000 en 4 años, al 8 % anual con capitalización trimestral?',
      pasos: [
        'Tasa por trimestre: $\\dfrac{0.08}{4}=0.02$. Exponente: $4\\cdot4=16$.',
        'Escribe lo que sabes: $C\\,(1.02)^{16}=10\\,000$.',
        'La potencia multiplica: divide. $C=\\dfrac{10\\,000}{(1.02)^{16}}$.',
        '$C\\approx7\\,284.46$ soles. Es menos que la meta: tiene sentido.',
      ],
    },
    cuidado: 'Si te sale más que la meta, multiplicaste en vez de dividir.',
  },
  practicante: {
    titulo: 'Revisar una fórmula',
    parrafos: [
      'Antes de aceptar una cuenta, compara cada parte con el texto: ¿el exponente cuenta todas las capitalizaciones?, ¿la base usa la tasa de cada periodo?',
    ],
    ejemplo: {
      situacion:
        'Para 5 años al 12 % anual con capitalización mensual, alguien escribe $C\\,(1.12)^{60}$. ¿Es razonable?',
      pasos: [
        'Exponente: $12\\cdot5=60$ meses. Está bien.',
        'Base: usa 12 % en cada mes. Pero 12 % es para todo el año.',
        'Prueba: $1.12^{60}\\approx898$. ¡El dinero se multiplicaría por 898!',
        'Lo correcto es repartir: $\\dfrac{0.12}{12}=0.01$, y la base es $1.01$.',
      ],
    },
    cuidado: 'Un resultado enorme es señal de que la tasa no se repartió.',
  },
  'dos-bancos': {
    titulo: 'Misma tasa, distinto resultado',
    parrafos: [
      'Con la misma [[tasa anual]], la diferencia está en cada cuánto se suman los intereses. Para decidir, calcula los dos montos con el mismo capital y plazo.',
    ],
    ejemplo: {
      situacion: 'S/ 10 000 a 3 años al 8 %. Un banco capitaliza cada año y otro, cada trimestre.',
      pasos: [
        'Anual: $10\\,000\\,(1.08)^{3}\\approx12\\,597.12$ soles.',
        'Trimestral: $10\\,000\\,(1.02)^{12}\\approx12\\,682.42$ soles.',
        'Diferencia: $85.30$ soles a favor del que capitaliza más seguido.',
      ],
    },
    cuidado: 'Si te preguntan por una deuda, conviene lo contrario: la que crece menos.',
  },
  defensoria: {
    titulo: 'Comparar tres ofertas',
    parrafos: [
      'Aquí cambian dos cosas a la vez: la tasa y la frecuencia. No se puede decidir a ojo. Calcula cada [[monto]] y compara.',
    ],
    pistas: [
      'Para cada oferta escribe antes dos datos: la base y el exponente. ¿Cuáles son en la que capitaliza cada año?',
      'En la calculadora, escribe la base con todos sus decimales. ¿Cuánto es $0.045\\div360$?',
    ],
    ejemplo: {
      situacion:
        'S/ 20 000 durante 5 años. Oferta 1: 5 % con capitalización mensual. Oferta 2: 5.2 % con capitalización anual.',
      pasos: [
        'Oferta 1: $20\\,000\\left(1+\\dfrac{0.05}{12}\\right)^{60}\\approx25\\,667.17$ soles.',
        'Oferta 2: $20\\,000\\,(1.052)^{5}\\approx25\\,769.66$ soles.',
        'Compara: la segunda da $102.49$ soles más.',
        'Concluye con cifras: aquí la mayor tasa pesó más que la frecuencia. En otro caso puede ser al revés.',
      ],
    },
    cuidado: 'Ni la tasa más alta ni la mayor frecuencia ganan siempre: decide el monto final.',
  },
};
