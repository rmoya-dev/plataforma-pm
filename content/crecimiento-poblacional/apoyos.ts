import type { Apoyo } from '../tipos.ts';

// Ayuda por reto, con ejemplos de otros datos. Pendiente de revisión de la responsable.

export const apoyos: Readonly<Record<string, Apoyo>> = {
  ciudad: {
    titulo: 'Del porcentaje al factor',
    parrafos: [
      'Al crecer se conserva todo lo que había, el 100 %, y se agrega algo más. Por eso el [[factor]] es 1 más la [[tasa]] en decimal.',
    ],
    ejemplo: {
      situacion: 'Un distrito de 5 000 personas crece 4 % cada año. ¿Cuál es su modelo?',
      pasos: [
        'La tasa en decimal: 4 % es $0.04$.',
        'El factor: $1+0.04=1.04$.',
        'La población inicial es 5 000: $P(x)=5\\,000\\,(1.04)^{x}$.',
        'Prueba con un año: $5\\,000\\cdot1.04=5\\,200$. Son 200 más, justo el 4 %.',
      ],
    },
    cuidado: 'Prueba tu modelo con $x=1$: debe dar lo que había más el porcentaje.',
  },
  comunidad: {
    titulo: 'Cuando se pierde un porcentaje',
    parrafos: ['Si se va una parte, pregúntate cuánto se queda. El [[factor]] es lo que queda, en decimal.'],
    ejemplo: {
      situacion: 'Un gremio pierde 8 % de sus afiliados cada año. ¿Cuál es el factor?',
      pasos: [
        'Se va el 8 %, así que se queda el 92 %.',
        'En decimal: $1-0.08=0.92$.',
        'Prueba con 100 afiliados: después de un año quedan $100\\cdot0.92=92$.',
      ],
    },
    cuidado: 'Lo que multiplica es lo que se queda, no lo que se va.',
  },
  cultivo: {
    titulo: 'Reconocer el patrón en una tabla',
    parrafos: [
      'Haz dos pruebas con los números de la tabla. Resta los que están seguidos y después divídelos.',
      'Si las restas son iguales, suma siempre lo mismo. Si las divisiones son iguales, hay un [[factor]].',
    ],
    ejemplo: {
      situacion: 'Las denuncias por estafa en línea fueron 200, 260, 338 y 439. ¿Qué patrón siguen?',
      pasos: [
        'Resta: $60$, $78$ y $101$. No son iguales.',
        'Divide: $260\\div200=1.3$.',
        'Divide: $338\\div260=1.3$ y $439\\div338\\approx1.3$.',
        'El factor se repite: crecen 30 % en cada periodo.',
      ],
    },
    cuidado: 'Con datos reales, el factor puede salir parecido, no idéntico.',
  },
  'tres-anios': {
    titulo: 'Avanzar en el tiempo',
    parrafos: [
      'Primero calcula la potencia y al final multiplica por la [[población inicial]]. Redondea solo el resultado.',
    ],
    ejemplo: {
      situacion: 'Un consultorio tiene 400 pacientes y crece 5 % al año. ¿Cuántos tendrá en 4 años?',
      pasos: [
        'Modelo: $N(x)=400\\,(1.05)^{x}$.',
        'Potencia: $1.05^{4}\\approx1.2155$.',
        'Multiplica: $400\\cdot1.2155\\approx486$ pacientes.',
      ],
      completar: [
        'Factor: $1+0.05=$ {{1.05}}.',
        'Exponente: {{4}} años.',
        'Resultado, sin decimales: {{486}} pacientes.',
      ],
    },
    cuidado: 'Son personas: el resultado va sin decimales.',
  },
  app: {
    titulo: 'Retroceder en el tiempo',
    parrafos: [
      'Para avanzar se multiplica. Para volver al inicio se hace lo contrario: se divide entre la misma potencia.',
    ],
    ejemplo: {
      situacion: 'Un foro creció 20 % cada año. Hoy, después de 5 años, tiene 600 miembros. ¿Con cuántos empezó?',
      pasos: [
        'Escribe lo que sabes: $N_0\\cdot1.20^{5}=600$.',
        'La potencia multiplica: para quitarla, divide. $N_0=\\dfrac{600}{1.20^{5}}$.',
        'Potencia: $1.20^{5}\\approx2.4883$.',
        'Divide: $600\\div2.4883\\approx241$ miembros. Es menos que hoy, como debe ser.',
      ],
    },
    cuidado: 'Si creció, al inicio había menos. Úsalo para revisar tu resultado.',
  },
  trimestres: {
    titulo: 'La misma unidad de tiempo',
    parrafos: [
      'El exponente cuenta cuántas veces se aplica la [[tasa]]. Antes de calcular, pasa el tiempo a la unidad de la tasa: ese es el [[periodo]].',
    ],
    ejemplo: {
      situacion: 'Los casos de un consultorio crecen 3 % cada mes. ¿Qué exponente se usa para 2 años?',
      pasos: [
        'La tasa es mensual: el periodo es un mes.',
        'Un año tiene 12 meses.',
        'En 2 años hay $12\\cdot2=24$ periodos. El exponente es 24.',
      ],
    },
    cuidado: 'La tasa se queda como está. Lo que se convierte es el tiempo.',
  },
  patrones: {
    titulo: 'Tres comportamientos',
    parrafos: [
      'Primero mira si los números suben o bajan. Si suben, compara los aumentos: ¿son cada vez mayores o cada vez menores?',
      'Aumentos cada vez menores son señal de un tope, la [[capacidad de carga]].',
    ],
    ejemplo: {
      situacion: 'Las personas que conocen un derecho nuevo fueron 500, 800, 950 y 990.',
      pasos: [
        'Los números suben.',
        'Los aumentos son 300, 150 y 40: cada vez menores.',
        'Se está frenando: se acerca a un tope, quizá 1 000.',
      ],
    },
    cuidado: 'Subir cada vez menos no es bajar.',
  },
  'treinta-y-tres': {
    titulo: 'Un porcentaje de lo que queda',
    parrafos: [
      'La [[tasa]] se aplica en cada [[periodo]] a lo que hay en ese momento, no a lo que había al inicio.',
      'Haz la prueba con dos años seguidos y compara cuántas personas se van en cada uno.',
    ],
    ejemplo: {
      situacion: 'Un grupo de 1 000 personas pierde 10 % cada año. ¿Se acaba en 10 años?',
      pasos: [
        'Primer año: se van 100 y quedan 900.',
        'Segundo año: se va el 10 % de 900, que son 90. Quedan 810.',
        'Cada año se van menos personas.',
        'En 10 años quedan $1\\,000\\cdot0.9^{10}\\approx349$. No se acaba.',
      ],
    },
    cuidado: 'No sumes los porcentajes de varios años.',
  },
  represa: {
    titulo: 'Un modelo con tope',
    parrafos: [
      'La fórmula parece larga, pero se calcula por partes: exponente, potencia, denominador y división. Es un [[modelo logístico]].',
      'Recuerda del tema anterior: $e$ es un número fijo y $e^{-x}$ se acerca a 0 cuando $x$ crece.',
    ],
    pistas: [
      'No empieces por la división. ¿Cuánto vale solo el exponente cuando $x=5$?',
      'Guarda el denominador completo en la calculadora, sin redondear.',
    ],
    ejemplo: {
      situacion:
        'Las personas afiliadas a un programa siguen $P(x)=\\dfrac{6\\,000}{1+5e^{-0.5x}}$. ¿Cuántas hay en el año 4?',
      pasos: [
        'Exponente: $-0.5\\cdot4=-2$.',
        'Potencia: $e^{-2}\\approx0.135335$.',
        'Denominador: $1+5\\cdot0.135335=1.676676$.',
        'División: $6\\,000\\div1.676676\\approx3\\,579$ personas.',
        'Tope: con muchos años la potencia casi desaparece y queda $\\dfrac{6\\,000}{1}=6\\,000$.',
      ],
    },
    cuidado: 'El 5 multiplica solo a la potencia. Después se suma el 1.',
  },
};
