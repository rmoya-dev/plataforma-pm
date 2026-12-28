import type { Apoyo } from '../tipos.ts';

// Ayuda por reto, con ejemplos de otros datos. Pendiente de revisión de la responsable.

export const apoyos: Readonly<Record<string, Apoyo>> = {
  definicion: {
    titulo: 'La misma idea, escrita de dos formas',
    parrafos: [
      'El [[logaritmo]] es un exponente. Para pasar a potencia, ubica tres números: la [[base]], el exponente y el resultado.',
    ],
    ejemplo: {
      situacion: 'Escribe $\\log_3(81)=4$ como potencia.',
      pasos: [
        'La base es el número pequeño de abajo: 3.',
        'El resultado del logaritmo es el exponente: 4.',
        'Entonces $3^{4}=81$. Comprueba: $3\\cdot3\\cdot3\\cdot3=81$.',
      ],
    },
    cuidado: 'La base no cambia de lugar: abajo en el logaritmo y abajo en la potencia.',
  },
  cadena: {
    titulo: 'Buscar el exponente',
    parrafos: [
      'Cuando el resultado es exacto, no necesitas calculadora: multiplica la [[base]] hasta llegar y cuenta.',
    ],
    ejemplo: {
      situacion: 'Un hongo se triplica cada semana. ¿En cuántas semanas pasa de 1 a 243? Calcula $\\log_3(243)$.',
      pasos: [
        'La pregunta es: ¿3 elevado a qué da 243?',
        'Multiplica: 3, 9, 27, 81, 243.',
        'Son cinco números: el exponente es 5.',
        'Comprueba: $3^{5}=243$. Son 5 semanas.',
      ],
    },
    cuidado: 'No es una división: $243\\div3=81$ responde otra pregunta.',
  },
  dominio: {
    titulo: 'Qué valores acepta un logaritmo',
    parrafos: [
      'Una potencia de base positiva nunca da cero ni un negativo. Por eso lo que está dentro del [[logaritmo]] debe ser mayor que 0. Eso decide el [[dominio]].',
      'En el borde aparece una [[asíntota vertical]].',
    ],
    ejemplo: {
      situacion: '¿Para qué valores existe $\\log(x+5)$?',
      pasos: [
        'Lo de dentro debe ser positivo: $x+5>0$.',
        'Resta 5: $x>-5$.',
        'Prueba con $x=-5$: quedaría $\\log(0)$, que no existe.',
        'Prueba con $x=-4$: $\\log(1)=0$. Sí existe.',
      ],
    },
    cuidado: 'El borde no se incluye: el signo es «mayor que», no «mayor o igual».',
  },
  'potencia-sola': {
    titulo: 'Primero la potencia, después el logaritmo',
    parrafos: [
      '[[Despejar|despejar]] aquí tiene dos partes. Primero deja sola la potencia, como en cualquier ecuación. Recién entonces usa el logaritmo.',
      'Con la calculadora: $\\ln$ del resultado, dividido entre $\\ln$ de la base.',
    ],
    ejemplo: {
      situacion: 'Resuelve $3\\,(2^{x}+1)=33$.',
      pasos: [
        'El 3 multiplica a todo: divide. $2^{x}+1=11$.',
        'Resta 1: $2^{x}=10$. La potencia quedó sola.',
        'Aplica $\\ln$ a los dos lados: $x\\cdot\\ln(2)=\\ln(10)$.',
        'Divide: $x=\\dfrac{\\ln(10)}{\\ln(2)}\\approx3.32$.',
        'Tiene sentido: $2^{3}=8$ y $2^{4}=16$; el 10 está en medio.',
      ],
      completar: ['Divide entre 3: $2^{x}+1=$ {{11}}.', 'Resta 1: $2^{x}=$ {{10}}.', '$x$ está entre {{3}} y 4.'],
    },
    cuidado: 'No apliques logaritmo mientras haya algo sumando o multiplicando a la potencia.',
  },
  dentro: {
    titulo: 'La incógnita está dentro',
    parrafos: [
      'Si la incógnita está dentro del logaritmo, el camino es al revés: escribe la igualdad como potencia. Sin base escrita, la [[base]] es 10.',
    ],
    ejemplo: {
      situacion: 'Resuelve $\\log(x-4)=3$.',
      pasos: [
        'Pasa a potencia: $x-4=10^{3}$.',
        'Calcula: $x-4=1\\,000$.',
        'Suma 4: $x=1\\,004$.',
        'Comprueba: $1\\,004-4=1\\,000$ es positivo y $\\log(1\\,000)=3$.',
      ],
    },
    cuidado: 'Al final comprueba que lo de dentro sea positivo.',
  },
  error: {
    titulo: '¿Qué operación deshace a cuál?',
    parrafos: [
      'Una suma se deshace con una resta; una multiplicación, con una división; una potencia con exponente desconocido, con un [[logaritmo]].',
      'Para detectar un error, reemplaza la respuesta en la ecuación.',
    ],
    ejemplo: {
      situacion: 'Para $1.10^{t}=2$, alguien responde $t=1.82$. ¿Está bien?',
      pasos: [
        'Reemplaza: $1.10^{1.82}\\approx1.19$. Debía dar 2.',
        'Dividió 2 entre $1.10$. Eso deshace una multiplicación, no una potencia.',
        'Correcto: $t=\\dfrac{\\ln(2)}{\\ln(1.10)}\\approx7.27$.',
        'Comprueba: $1.10^{7.27}\\approx2$.',
      ],
    },
    cuidado: 'Dividir dos logaritmos no es lo mismo que el logaritmo de una división.',
  },
  'puntaje-inicial': {
    titulo: 'Evaluar en el inicio',
    parrafos: [
      'Reemplaza el tiempo por 0 y calcula primero lo que está dentro del [[logaritmo]].',
      'Recuerda: $\\log(1)=0$, porque $10^{0}=1$.',
    ],
    ejemplo: {
      situacion: 'Un puntaje sigue $g(t)=50+12\\log(t+1)$. ¿Cuánto vale al inicio?',
      pasos: ['Reemplaza: $g(0)=50+12\\log(0+1)$.', 'Dentro queda 1: $\\log(1)=0$.', '$g(0)=50+12\\cdot0=50$ puntos.'],
    },
    cuidado: 'Primero el logaritmo, después la multiplicación y al final la suma o resta.',
  },
  dosis: {
    titulo: 'Cuando la base es $e$',
    parrafos: [
      'Si la potencia tiene base $e$, usa el [[logaritmo natural]]: $\\ln(e^{x})=x$. El exponente baja de una sola vez.',
      'Los pasos son los mismos: deja sola la potencia y después aplica $\\ln$.',
    ],
    ejemplo: {
      situacion: 'Un medicamento sigue $C(x)=60e^{-0.2x}$. ¿Cuándo quedan 15 mg?',
      pasos: [
        'Iguala: $60e^{-0.2x}=15$.',
        'Divide entre 60: $e^{-0.2x}=0.25$.',
        'Aplica $\\ln$: $-0.2x=\\ln(0.25)\\approx-1.3863$.',
        'Divide entre $-0.2$: $x\\approx6.93$ horas.',
      ],
    },
    cuidado: 'Divide la cantidad final entre la inicial, no al revés: queda menos de lo que había.',
  },
  testimonio: {
    titulo: 'Tu peritaje, por partes',
    parrafos: [
      'Primero evalúa el modelo en el mes del caso. Después haz la pregunta contraria: ¿en qué mes se llegó al límite?',
      'Para la segunda, deja solo el logaritmo y pásalo a potencia de 10.',
    ],
    pistas: [
      'Para evaluar, empieza por lo que está dentro del logaritmo.',
      'Para hallar el mes, trata a $\\log(t+1)$ como si fuera una letra: despéjala primero.',
    ],
    ejemplo: {
      situacion: 'Otro estudio usa $h(t)=90-15\\log(t+1)$. ¿Cuánto vale a los 5 meses y cuándo baja a 60?',
      pasos: [
        'A los 5 meses: $90-15\\log(6)\\approx90-15\\cdot0.7782\\approx78.3$.',
        'Iguala a 60: $90-15\\log(t+1)=60$, es decir, $-15\\log(t+1)=-30$.',
        'Divide: $\\log(t+1)=2$.',
        'Pasa a potencia: $t+1=10^{2}=100$. Entonces $t=99$ meses.',
      ],
    },
    cuidado: 'El modelo describe un promedio. No dice qué recuerda una persona en particular.',
  },
};
