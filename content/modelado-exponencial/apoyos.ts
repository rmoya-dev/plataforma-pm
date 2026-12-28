import type { Apoyo } from '../tipos.ts';

// Ayuda por reto, con ejemplos de otros datos. Pendiente de revisión de la responsable.

export const apoyos: Readonly<Record<string, Apoyo>> = {
  multa: {
    titulo: 'Mira la base',
    parrafos: [
      'La [[base]] dice por cuánto se multiplica en cada paso. Compárala con 1: multiplicar por algo mayor que 1 agranda; por algo menor, achica.',
      'Una base muy cercana a 1 cambia poco al inicio. El efecto se nota después de muchos pasos.',
    ],
    ejemplo: {
      situacion: 'Una deuda de 1 unidad se multiplica por $1.10$ cada mes. ¿Qué le pasa?',
      pasos: [
        'Mes 1: $1\\cdot1.10=1.10$.',
        'Mes 2: $1.10\\cdot1.10=1.21$. Aumentó $0.11$, un poco más que antes.',
        'Mes 24: $1.10^{24}\\approx9.85$. Ya es casi diez veces la deuda inicial.',
      ],
    },
    cuidado: '«Casi 1» no es 1. Repetido muchas veces, el cambio se acumula.',
  },
  olvido: {
    titulo: 'Cuando queda una parte',
    parrafos: [
      'Si cada día queda una parte de lo anterior, se multiplica por un número entre 0 y 1. Que la [[base]] sea positiva no significa que la función crezca.',
    ],
    ejemplo: {
      situacion: 'Una ansiedad medida en puntos queda cada semana en el 90 % de la anterior. Empieza en 100.',
      pasos: [
        'Quedar en 90 % es multiplicar por $0.90$.',
        'Semana 1: $100\\cdot0.90=90$ puntos.',
        'Semana 2: $90\\cdot0.90=81$ puntos. Bajó 9, menos que antes.',
      ],
    },
    cuidado: 'Baja cada vez menos, porque se toma una parte de una cantidad más chica.',
  },
  'punto-comun': {
    titulo: 'Qué pasa en $x=0$',
    parrafos: [
      'Un punto se escribe $(x,y)$: primero dónde estás y después la altura. Para hallar un punto de la curva, elige un $x$ y calcula.',
      'Cambia la [[base]] en el laboratorio y mira qué parte de la curva se mueve y cuál no.',
    ],
    ejemplo: {
      situacion: '¿En qué punto corta el eje vertical la curva $f(x)=3\\cdot5^{x}$?',
      pasos: ['En el eje vertical, $x=0$.', 'Calcula: $5^{0}=1$.', 'Entonces $f(0)=3\\cdot1=3$. El punto es $(0,3)$.'],
    },
    cuidado: '$a^{0}$ no es 0. Es 1.',
  },
  'rango-abajo': {
    titulo: 'La línea que nunca se toca',
    parrafos: [
      'Busca primero la [[asíntota]]: es la línea punteada. Después mira de qué lado está la curva: el [[rango]] son todas esas alturas.',
    ],
    ejemplo: {
      situacion: 'Lee el rango y la asíntota de $f(x)=3^{x}+4$.',
      pasos: [
        '$3^{x}$ es siempre positivo y se acerca a 0 hacia la izquierda.',
        'Al sumar 4, se acerca a 4: la asíntota es $y=4$.',
        'La curva está por encima: el rango es $(4,+\\infty)$.',
      ],
    },
    cuidado: 'El número que se resta baja la curva: revisa el signo de la asíntota.',
  },
  'dominio-rango': {
    titulo: 'Dominio, rango y asíntota',
    parrafos: [
      'El [[dominio]] responde qué $x$ puedes usar; el [[rango]], qué alturas salen. $\\mathbb{R}$ significa «todos los números».',
      'Un signo menos en el exponente voltea la curva de izquierda a derecha. No cambia su altura mínima.',
    ],
    ejemplo: {
      situacion: 'Analiza $f(x)=2^{-x}+5$.',
      pasos: [
        'Puedes usar cualquier $x$: el dominio es $\\mathbb{R}$.',
        '$2^{-x}$ es siempre positivo y se acerca a 0 hacia la derecha.',
        'Al sumar 5: asíntota $y=5$ y rango $(5,+\\infty)$.',
      ],
    },
    cuidado: 'La asíntota de estas curvas es horizontal: se escribe $y=\\ldots$, no $x=\\ldots$.',
  },
  testigo: {
    titulo: 'Leer un modelo con $e$',
    parrafos: [
      'La letra $e$ es el [[número e]]: $2.718$, aproximadamente. Lo importante es el signo del exponente. Si es negativo, esa parte se achica hasta casi desaparecer.',
      'Lo que se suma aparte no cambia nunca.',
    ],
    ejemplo: {
      situacion: 'Los síntomas de un grupo siguen $S(t)=15+30e^{-0.4t}$, con $t$ en semanas.',
      pasos: [
        'Al inicio, $e^{0}=1$: $S(0)=15+30=45$ puntos.',
        'El exponente es negativo: $30e^{-0.4t}$ se acerca a 0.',
        'Queda el 15: los síntomas bajan hacia 15 puntos, no hacia 0.',
      ],
    },
    cuidado: 'El número que acompaña a $e$ es lo que se pierde, no a donde llega.',
  },
  rumor: {
    titulo: 'El valor inicial y el factor',
    parrafos: [
      'En una [[función exponencial]] como $c\\cdot b^{t}$ hay dos números con sentido propio. $c$ es cuánto había al empezar y $b$, por cuánto se multiplica en cada paso.',
    ],
    ejemplo: {
      situacion: 'Un video tiene $V(t)=200\\cdot3^{t}$ vistas después de $t$ días.',
      pasos: [
        'Al inicio, $t=0$: $3^{0}=1$.',
        '$V(0)=200\\cdot1=200$ vistas.',
        'La base es 3, mayor que 1: cada día se triplican.',
      ],
    },
    cuidado: 'Primero la potencia y después la multiplicación.',
  },
  practicante: {
    titulo: 'El exponente no multiplica',
    parrafos: [
      '$e^{-2}$ significa «$e$ elevado a $-2$». Es una potencia con exponente negativo: da un número positivo y pequeño.',
      'Antes de aceptar un resultado, pregunta si tiene sentido en la situación.',
    ],
    ejemplo: {
      situacion: 'Alguien dice que $10^{-2}$ es $-20$. ¿Por qué no?',
      pasos: [
        'Baja de a uno: $10^{1}=10$, $10^{0}=1$, $10^{-1}=0.1$.',
        'Cada paso divide entre 10: $10^{-2}=0.01$.',
        'Es pequeño, pero positivo. $-20$ sale de multiplicar, no de elevar.',
      ],
    },
    cuidado: 'Un exponente negativo no da un resultado negativo.',
  },
  peritaje: {
    titulo: 'Tu dictamen, paso a paso',
    parrafos: [
      'Primero lee el modelo. Después calcula el exponente completo en una sola cuenta y recién usa la tecla $e^{x}$.',
      'Al final, vuelve a la pregunta del caso: ¿queda algo o no queda nada?',
    ],
    pistas: [
      'Reemplaza $t$ y calcula solo el exponente. ¿Te sale negativo?',
      'Multiplica por 75 al final, sin redondear antes.',
    ],
    ejemplo: {
      situacion: 'Otro fármaco sigue $R(t)=40e^{-0.2t+0.3}$. ¿Cuánto queda a las 6 horas?',
      pasos: [
        'Exponente: $-0.2\\cdot6+0.3=-0.9$.',
        'Potencia: $e^{-0.9}\\approx0.4066$.',
        'Multiplica: $40\\cdot0.4066\\approx16.26$ mg.',
        'Interpreta: todavía queda fármaco. La curva se acerca al eje, pero no lo toca.',
      ],
    },
    cuidado: 'El $+0.3$ está dentro del exponente: no se suma al resultado.',
  },
};
