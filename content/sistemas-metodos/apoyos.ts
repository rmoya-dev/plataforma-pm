import type { Apoyo } from '../tipos.ts';

// Ayuda por reto, con ejemplos de otros datos. Pendiente de revisión de la responsable.

export const apoyos: Readonly<Record<string, Apoyo>> = {
  cruce: {
    titulo: 'Leer un punto',
    parrafos: [
      'Cada recta reúne todos los pares que cumplen una ecuación. El punto de cruce está en las dos rectas: cumple las dos.',
      'Un [[par]] se lee así: primero cuánto avanzas a la derecha y después cuánto subes.',
    ],
    ejemplo: {
      situacion: 'Las rectas $x+y=6$ y $x-y=4$ se cruzan 5 a la derecha y 1 arriba. ¿Cuál es la solución?',
      pasos: [
        'A la derecha: $x=5$. Arriba: $y=1$. El par es $(5,1)$.',
        'Comprueba la primera: $5+1=6$.',
        'Comprueba la segunda: $5-1=4$. Cumple las dos.',
      ],
    },
    cuidado: 'El orden importa: $(5,1)$ y $(1,5)$ son puntos distintos.',
  },
  comprueba: {
    titulo: 'Las dos condiciones a la vez',
    parrafos: [
      'Para comprobar un [[par]], escribe sus números en cada ecuación y mira si la igualdad es verdadera.',
      'Es como un trámite con dos requisitos: cumplir uno solo no basta.',
    ],
    ejemplo: {
      situacion: '¿Es $(3,2)$ solución de $x+y=5$, $4x-y=10$?',
      pasos: [
        'Primera ecuación: $3+2=5$. Se cumple.',
        'Segunda ecuación: $4\\cdot3-2=10$. También se cumple.',
        'Como cumple las dos, sí es solución.',
      ],
    },
    cuidado: 'No te detengas cuando la primera se cumple.',
  },
  cuantas: {
    titulo: 'Cruzarse, repetirse o contradecirse',
    parrafos: [
      'Mira los números de $x$ y de $y$. Si en una ecuación son el doble o el triple que en la otra, revisa si el número de la derecha también lo es.',
      'Si todo coincide, dicen lo mismo. Si solo cambia el de la derecha, se contradicen. En los demás casos, se cruzan una vez.',
    ],
    ejemplo: {
      situacion: '¿Cuántas soluciones tiene $x+3y=4$, $2x+6y=9$?',
      pasos: [
        'Multiplica la primera por 2: $2x+6y=8$.',
        'La segunda dice que esa misma suma vale 9.',
        'No puede valer 8 y 9 a la vez: no hay solución. Las rectas son paralelas.',
      ],
    },
    cuidado: 'Tener los mismos números a la izquierda no basta para decir que son la misma recta.',
  },
  sustitucion: {
    titulo: 'Cambiar una letra por lo que vale',
    parrafos: [
      'Busca la letra que esté sola o casi sola y despéjala. Después escribe esa expresión en la otra ecuación: queda una sola incógnita.',
      'Al final vuelve a la expresión despejada para hallar la otra letra.',
    ],
    ejemplo: {
      situacion: 'Resuelve $x-y=3$, $2x+5y=20$.',
      pasos: [
        'Despeja en la primera: $x=y+3$.',
        'Escríbelo en la segunda, con paréntesis: $2(y+3)+5y=20$.',
        'Multiplica y junta: $2y+6+5y=20$, es decir, $7y=14$. Entonces $y=2$.',
        'Vuelve: $x=2+3=5$. Comprueba: $2\\cdot5+5\\cdot2=20$.',
      ],
      completar: [
        'Despeja: $x=y+$ {{3}}.',
        'Al multiplicar el paréntesis: $2y+$ {{6}} $+5y=20$.',
        'Junta: {{7}} $y=14$, entonces $y=$ {{2}}.',
        'Vuelve: $x=$ {{5}}.',
      ],
    },
    cuidado: 'Sin paréntesis, el número multiplica solo a la primera parte y el resultado sale mal.',
  },
  reduccion: {
    titulo: 'Hacer desaparecer una letra',
    parrafos: [
      'Si los números de una letra son [[opuestos]], al sumar las ecuaciones esa letra desaparece.',
      'Si no lo son, multiplica una ecuación completa para conseguirlo.',
    ],
    ejemplo: {
      situacion: 'Resuelve $x-y=1$, $3x+2y=13$.',
      pasos: [
        'La segunda tiene $2y$. Multiplica la primera por 2: $2x-2y=2$.',
        'Suma las dos: $5x=15$. La $y$ desapareció.',
        'Divide: $x=3$.',
        'Vuelve a $x-y=1$: $3-y=1$, entonces $y=2$. Comprueba: $3\\cdot3+2\\cdot2=13$.',
      ],
      completar: [
        'Multiplica la primera por 2: $2x-2y=$ {{2}}.',
        'Suma: {{5}} $x=$ {{15}}.',
        'Entonces $x=$ {{3}} y $y=$ {{2}}.',
      ],
    },
    cuidado: 'Multiplica todos los términos de la ecuación, también el que está solo a la derecha.',
  },
  igualacion: {
    titulo: 'Dos expresiones que valen lo mismo',
    parrafos: [
      'Es otra forma de [[sustitución]]. Si despejas la misma letra en las dos ecuaciones, los dos resultados valen lo mismo: puedes igualarlos.',
      'Úsala cuando la letra ya está despejada en las dos.',
    ],
    ejemplo: {
      situacion: 'Resuelve el sistema con $y=7-2x$ y $y=\\dfrac{8-x}{2}$.',
      pasos: [
        'Iguala: $7-2x=\\dfrac{8-x}{2}$.',
        'Multiplica los dos lados por 2: $14-4x=8-x$.',
        'Junta: $14-8=4x-x$, es decir, $6=3x$. Entonces $x=2$.',
        'Vuelve: $y=7-2\\cdot2=3$. Comprueba con la otra: $\\dfrac{8-2}{2}=3$.',
      ],
    },
    cuidado: 'Al multiplicar por 2 para quitar la fracción, multiplica todos los términos del otro lado.',
  },
  suma: {
    titulo: 'Revisar una suma de ecuaciones',
    parrafos: [
      'Al sumar ecuaciones se suman las tres columnas: las $x$, las $y$ y los números de la derecha.',
      'Para revisar un trabajo ajeno, haz cada columna por separado.',
    ],
    ejemplo: {
      situacion: 'Suma $3x+y=14$ y $x-y=2$.',
      pasos: [
        'Columna de $x$: $3x+x=4x$.',
        'Columna de $y$: $y-y=0$.',
        'Columna de números: $14+2=16$.',
        'Queda $4x=16$, entonces $x=4$.',
      ],
    },
    cuidado: 'Es fácil sumar a la izquierda y restar a la derecha. Haz la misma operación en las tres columnas.',
  },
  'cero-cero': {
    titulo: 'Cuando desaparecen las dos letras',
    parrafos: [
      'A veces, al restar, se van la $x$ y la $y$. Mira entonces la igualdad que queda.',
      'Si es verdadera, las dos ecuaciones dicen lo mismo. Si es falsa, se contradicen.',
    ],
    ejemplo: {
      situacion:
        'Al resolver $x+y=3$, $2x+2y=6$, multiplicas la primera por 2, restas y obtienes $0=0$. ¿Qué significa?',
      pasos: [
        'La igualdad $0=0$ es verdadera siempre.',
        'La segunda ecuación es el doble de la primera: no agrega información.',
        'Todos los pares que suman 3 sirven: hay infinitas soluciones.',
      ],
    },
    cuidado: 'Ese resultado no dice cuánto valen $x$ y $y$. Dice cómo son las rectas.',
  },
  facturas: {
    titulo: 'Hallar precios a partir de dos cuentas',
    parrafos: [
      'Cada factura es una ecuación: cantidad por precio de cada servicio, sumado. Con dos facturas distintas puedes hallar los dos precios.',
    ],
    pistas: [
      'Escribe una ecuación por factura. ¿Qué cantidad acompaña a cada precio?',
      'En una de las ecuaciones hay una letra sola. ¿Qué método conviene?',
    ],
    ejemplo: {
      situacion:
        'Una notaría cobró S/ 100 por 2 copias certificadas y 3 firmas, y S/ 110 por 4 copias y 1 firma. ¿Cuánto cuesta cada una?',
      pasos: [
        'Plantea: $2x+3y=100$ y $4x+y=110$.',
        'Despeja en la segunda: $y=110-4x$.',
        'Reemplaza: $2x+3(110-4x)=100$, es decir, $330-10x=100$. Entonces $x=23$ soles.',
        'Vuelve: $y=110-4\\cdot23=18$ soles. Comprueba: $2\\cdot23+3\\cdot18=100$.',
      ],
    },
    cuidado: 'Antes de dar la razón a alguien, calcula con los precios hallados cuánto debía pagarse.',
  },
};
