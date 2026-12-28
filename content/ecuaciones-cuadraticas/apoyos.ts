import type { Apoyo } from '../tipos.ts';

// Ayuda por reto, con ejemplos de otros datos. Pendiente de revisión de la responsable.

export const apoyos: Readonly<Record<string, Apoyo>> = {
  cortes: {
    titulo: 'Las soluciones se ven en la gráfica',
    parrafos: [
      'Resolver $f(x)=0$ es preguntar dónde la altura de la curva es cero. Eso pasa justo sobre el eje horizontal.',
      'Busca los puntos donde la [[parábola]] corta al eje $x$ y lee qué número hay ahí.',
    ],
    ejemplo: {
      situacion: 'La gráfica de $f(x)=x^{2}-6x+8$ corta al eje $x$ en 2 y en 4. ¿Cuáles son las soluciones?',
      pasos: [
        'Ubica los cortes con el eje horizontal: están en 2 y en 4.',
        'Esos números son las soluciones de $x^{2}-6x+8=0$: $x=2$ y $x=4$.',
        'Comprueba con el primero: $2^{2}-6\\cdot2+8=4-12+8=0$.',
      ],
    },
    cuidado: 'El corte con el eje vertical y el punto más bajo de la curva no son soluciones.',
  },
  coeficientes: {
    titulo: 'Ordenar la ecuación',
    parrafos: [
      'Antes de usar cualquier método, un lado debe ser cero. Después lees los [[coeficientes]]: quién acompaña a $x^{2}$, quién a $x$ y quién va solo.',
    ],
    formulas: [{ tex: 'ax^{2}+bx+c=0', lectura: 'Cada letra se lleva el signo que tiene delante.' }],
    ejemplo: {
      situacion: 'Ordena $3x^{2}-4x=5$ y escribe sus coeficientes.',
      pasos: [
        'Resta 5 en los dos lados: $3x^{2}-4x-5=0$.',
        'Junto a $x^{2}$ está el 3: $a=3$. Junto a $x$ está el $-4$: $b=-4$.',
        'El número solo es $-5$: $c=-5$.',
        'Comprueba: al sumar 5 en los dos lados vuelves a $3x^{2}-4x=5$.',
      ],
    },
    cuidado: 'Un número que pasa al otro lado cambia de signo. Los que no se mueven conservan el suyo.',
  },
  cuantas: {
    titulo: 'Contar soluciones sin resolver',
    parrafos: [
      'Una parábola puede cortar al eje $x$ dos veces, tocarlo una vez o no llegar a él. El [[discriminante]] lo dice sin dibujar.',
    ],
    formulas: [
      {
        tex: '\\Delta=b^{2}-4ac',
        lectura: 'Positivo: dos soluciones. Cero: una. Negativo: ninguna solución real.',
      },
    ],
    ejemplo: {
      situacion: '¿Cuántas soluciones reales tiene $x^{2}-4x+1=0$?',
      pasos: [
        'Lee los coeficientes: $a=1$, $b=-4$ y $c=1$.',
        'Reemplaza con paréntesis: $\\Delta=(-4)^{2}-4\\cdot1\\cdot1$.',
        'Calcula: $16-4=12$.',
        'Como 12 es positivo, tiene dos soluciones reales.',
      ],
    },
    cuidado: 'No hace falta hallar las soluciones: basta con el signo del discriminante.',
  },
  factoriza: {
    titulo: 'Dos números que multiplican y suman',
    parrafos: [
      '[[Factorizar|factorizar]] $x^{2}+bx+c$ es buscar dos números que multiplicados den $c$ y sumados den $b$.',
      'Si un producto es cero, alguno de sus factores es cero. Así, cada paréntesis da una solución.',
    ],
    ejemplo: {
      situacion: 'Resuelve $x^{2}-9x+14=0$.',
      pasos: [
        'Busca dos números que multiplicados den 14 y sumados den $-9$: son $-2$ y $-7$.',
        'Escribe los factores: $(x-2)(x-7)=0$.',
        'Iguala cada paréntesis a cero: $x=2$ o $x=7$.',
        'Comprueba con 2: $4-18+14=0$.',
      ],
    },
    cuidado: 'Si el producto es positivo y la suma es negativa, los dos números son negativos.',
  },
  formula: {
    titulo: 'La fórmula general',
    parrafos: [
      'Cuando no encuentras los factores, la fórmula siempre funciona. Calcula primero el discriminante; después usa una vez el signo más y otra el signo menos.',
    ],
    formulas: [
      {
        tex: 'x=\\dfrac{-b\\pm\\sqrt{\\Delta}}{2a}',
        lectura: 'El signo $\\pm$ resume dos cuentas: una sumando la raíz y otra restándola.',
      },
    ],
    ejemplo: {
      situacion: 'Resuelve $2x^{2}-7x+3=0$.',
      pasos: [
        'Discriminante: $(-7)^{2}-4\\cdot2\\cdot3=49-24=25$, y $\\sqrt{25}=5$.',
        'Como $b=-7$, $-b=7$. El denominador es $2\\cdot2=4$.',
        'Con más: $x=\\dfrac{7+5}{4}=3$. Con menos: $x=\\dfrac{7-5}{4}=0.5$.',
        'Comprueba con 3: $18-21+3=0$.',
      ],
      completar: [
        'Discriminante: $(-7)^{2}-4\\cdot2\\cdot3=$ {{25}}, y su raíz es {{5}}.',
        'El denominador es $2\\cdot2=$ {{4}}.',
        'Con más: $(7+5)\\div4=$ {{3}}. Con menos: $(7-5)\\div4=$ {{0.5}}.',
      ],
    },
    cuidado: 'Si $b$ es negativo, $-b$ es positivo. Y se divide todo entre $2a$, no solo la raíz.',
  },
  perdida: {
    titulo: 'Cuando la $x$ está en todos los términos',
    parrafos: [
      'Dividir entre $x$ parece rápido, pero solo se puede dividir entre un número que no sea cero, y $x$ podría serlo.',
      'Lo seguro es pasar todo a un lado y sacar $x$ como factor.',
    ],
    ejemplo: {
      situacion: 'Resuelve $x^{2}=3x$.',
      pasos: [
        'Pasa todo a un lado: $x^{2}-3x=0$.',
        'Saca $x$ como factor: $x(x-3)=0$.',
        'Iguala cada factor a cero. El segundo da $x=3$ y el primero también da una solución.',
        'Comprueba las dos en la ecuación original.',
      ],
    },
    cuidado: 'Al revisar un procedimiento ajeno, pregunta en cada división: ¿entre qué se dividió?',
  },
  mural: {
    titulo: 'Medidas de un rectángulo',
    parrafos: [
      'El área de un rectángulo es largo por alto. Si una medida depende de la otra, al multiplicarlas aparece $x^{2}$.',
      'La ecuación da dos números. Pregunta qué representa $x$ antes de responder.',
    ],
    ejemplo: {
      situacion: 'Un panel mide 3 m más de largo que de alto y tiene 40 m² de área. ¿Cuánto mide su alto?',
      pasos: [
        'Si $x$ es el alto, el largo es $x+3$. El área es $x(x+3)=40$.',
        'Ordena: $x^{2}+3x-40=0$. Factoriza: $(x-5)(x+8)=0$.',
        'Las soluciones son $x=5$ y $x=-8$. El alto es 5 m.',
        'Comprueba: el largo es 8 m y $5\\cdot8=40$ m².',
      ],
      completar: [
        'Busca dos números que multiplicados den $-40$ y sumados den 3: son {{8}} y $-5$.',
        'Los factores dan $x=$ {{5}} y $x=-8$. El alto es {{5}} m.',
        'Comprueba: el largo mide {{8}} m, y $5\\cdot8=40$.',
      ],
    },
    cuidado: 'Fíjate en qué medida te piden: el alto y el largo son números distintos.',
  },
  aforo: {
    titulo: 'Cuando las dos soluciones son positivas',
    parrafos: [
      'La [[utilidad]] puede ser la misma con pocos y con muchos asistentes: a partir de cierto punto, atender a más personas cuesta más de lo que ingresa.',
      'Si las dos soluciones son posibles, relee el texto: suele haber otra condición.',
    ],
    ejemplo: {
      situacion:
        'Para ganar S/ 800 con una charla, la ecuación da 20 y 80 asistentes. Solo hay 45 inscritos. ¿Con cuántos se logra?',
      pasos: [
        'Las dos cantidades cumplen la ecuación.',
        'La condición extra es que solo hay 45 inscritos.',
        '80 no es posible. La respuesta es 20 asistentes.',
      ],
    },
    cuidado: 'Más no siempre es mejor, y promediar las dos soluciones da un número que no cumple la ecuación.',
  },
  alquiler: {
    titulo: 'Subir un precio y perder clientes',
    parrafos: [
      'Cada aumento cambia dos cosas a la vez: el precio sube y la cantidad baja. El ingreso es el producto de las dos.',
    ],
    pistas: [
      'El ingreso es renta por número de oficinas. ¿Cuánto vale cada una después de $x$ aumentos?',
      'Ordena la ecuación como en la fase 1 y busca los factores como en la fase 2. Al final, relee la condición del contrato.',
    ],
    ejemplo: {
      situacion:
        'Un centro alquila 30 consultorios a S/ 200. Por cada aumento de S/ 10 se desocupa 1. ¿Con cuántos aumentos ingresa S/ 6 160?',
      pasos: [
        'Con $x$ aumentos, la renta es $200+10x$ y quedan $30-x$ consultorios.',
        'El ingreso es $(200+10x)(30-x)=6\\,160$.',
        'Multiplica y ordena: $x^{2}-10x+16=0$, es decir, $(x-2)(x-8)=0$.',
        'Sirven 2 u 8 aumentos: rentas de S/ 220 o de S/ 280. Otra condición decide.',
      ],
    },
    cuidado: 'La solución $x$ es el número de aumentos, no la renta. Falta calcularla.',
  },
};
