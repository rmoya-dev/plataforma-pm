import type { Apoyo } from '../tipos.ts';

// Ayuda por reto, con ejemplos de otros datos. Pendiente de revisión de la responsable.

export const apoyos: Readonly<Record<string, Apoyo>> = {
  comparacion: {
    titulo: 'Una comparación también es una ecuación',
    parrafos: [
      'Escribe primero la frase con un signo igual. Después pasa las letras a la izquierda y los números a la derecha: así se ordena un [[sistema]].',
    ],
    ejemplo: {
      situacion:
        'En un estudio hay $x$ abogados, $y$ asistentes y $z$ practicantes. Hay 3 abogados más que practicantes.',
      pasos: [
        'Escribe la frase: los abogados son los practicantes más 3, $x=z+3$.',
        'Resta $z$ en los dos lados: $x-z=3$.',
        'Prueba: con 5 practicantes hay 8 abogados, y $8-5=3$.',
      ],
    },
    cuidado: 'Una comparación no da el total. Sumar las cantidades dice otra cosa.',
  },
  cultivos: {
    titulo: 'Qué cuenta cada ecuación',
    parrafos: [
      'Mira los números que acompañan a las letras. Si no hay ninguno, se cuentan unidades. Si son precios, se cuenta dinero.',
      'Si falta alguna letra y no hay un total, suele ser una comparación.',
    ],
    ejemplo: {
      situacion:
        'Una clínica compra $x$ sillas a S/ 80, $y$ mesas a S/ 200 y $z$ lámparas a S/ 50. ¿Qué dice $80x+200y+50z=3\\,000$?',
      pasos: [
        '$80x$ es lo que se paga por las sillas: precio por cantidad.',
        'Las otras partes son lo pagado por mesas y por lámparas.',
        'La suma es el dinero total: el presupuesto es de S/ 3 000.',
      ],
    },
    cuidado: 'La unidad del número de la derecha debe ser la misma que la de la izquierda.',
  },
  faltan: {
    titulo: '¿Cuántas condiciones hay?',
    parrafos: [
      'Cuenta las incógnitas y cuenta las [[condiciones|condición]] distintas. Para una única respuesta, deben ser tantas unas como otras.',
      'Si crees que faltan datos, busca dos respuestas diferentes que cumplan todo.',
    ],
    ejemplo: {
      situacion:
        'Un archivo guarda 12 cajas entre civiles, penales y laborales. Hay 4 penales. ¿Se sabe cuántas hay de cada una?',
      pasos: [
        'Incógnitas: tres. Condiciones: el total y las penales. Solo dos.',
        'Prueba: 3 civiles, 4 penales y 5 laborales suman 12.',
        'Prueba otra: 6 civiles, 4 penales y 2 laborales también suman 12.',
        'Hay más de una respuesta posible: los datos no alcanzan.',
      ],
    },
    cuidado: 'Que un ejemplo cumpla no prueba que sea la única respuesta.',
  },
  escalonado: {
    titulo: 'Subir la escalera',
    parrafos: [
      'En la [[forma escalonada]], la última ecuación tiene una sola letra. Empieza por ahí.',
      'Con ese valor sube a la segunda, y con los dos sube a la primera.',
    ],
    ejemplo: {
      situacion: 'Resuelve $x+y+2z=12$, $\\;y-z=1$, $\\;3z=9$.',
      pasos: [
        'Última: $3z=9$, entonces $z=3$.',
        'Segunda: $y-3=1$, entonces $y=4$.',
        'Primera: $x+4+2\\cdot3=12$, es decir, $x+10=12$. Entonces $x=2$.',
        'Comprueba la primera: $2+4+6=12$.',
      ],
      completar: [
        'Última: $z=$ {{3}}.',
        'Segunda: $y=1+3=$ {{4}}.',
        'Primera: $x+$ {{10}} $=12$, entonces $x=$ {{2}}.',
      ],
    },
    cuidado: 'Si una letra se resta, su valor también se resta al reemplazar.',
  },
  elimina: {
    titulo: 'Multiplicar y sumar por columnas',
    parrafos: [
      'Para [[eliminar]] la $x$, multiplica la primera ecuación por el número que la hace opuesta a la otra. Después suma columna por columna.',
    ],
    ejemplo: {
      situacion: 'Elimina la $x$ de $x+y+z=5$ y $3x+y-z=1$.',
      pasos: [
        'La segunda tiene $3x$. Multiplica la primera por $-3$: $-3x-3y-3z=-15$.',
        'Suma las $x$: $-3x+3x=0$. Suma las $y$: $-3y+y=-2y$.',
        'Suma las $z$: $-3z-z=-4z$. Suma los números: $-15+1=-14$.',
        'Queda $-2y-4z=-14$.',
      ],
    },
    cuidado: 'El error más común es no multiplicar el número de la derecha.',
  },
  cafe: {
    titulo: 'Reducir tres incógnitas a dos',
    parrafos: [
      'Si una [[condición]] dice que dos cantidades son iguales, usa una sola letra para las dos. Quedan dos ecuaciones con dos incógnitas.',
      'Desde ahí ya sabes el camino: despejar, reemplazar y volver.',
    ],
    ejemplo: {
      situacion:
        'Un taller suma 40 horas entre charlas, juegos y cierres. Hay tantas horas de juegos como de cierres. Al reemplazar queda $x+2y=40$ y $10x+25y=450$.',
      pasos: [
        'Despeja en la primera: $x=40-2y$.',
        'Reemplaza: $10(40-2y)+25y=450$, es decir, $400+5y=450$.',
        'Entonces $5y=50$ y $y=10$ horas de juegos. De cierres, también 10.',
        'Vuelve: $x=40-2\\cdot10=20$ horas de charlas. Comprueba: $20+10+10=40$.',
      ],
      completar: [
        'Al multiplicar: {{400}} $-20y+25y=450$.',
        'Junta: {{5}} $y=$ {{50}}, entonces $y=$ {{10}}.',
        'Charlas: $x=$ {{20}} horas.',
      ],
    },
    cuidado: 'Al reemplazar $z$ por $y$, la $y$ aparece dos veces: por eso queda $2y$ en el total.',
  },
  refrigerio: {
    titulo: 'Comprobar una propuesta',
    parrafos: [
      'Una [[terna]] es solución solo si cumple todas las ecuaciones. Comprobar es más rápido que resolver.',
      'Hazlo en orden y detente en la primera que falle.',
    ],
    ejemplo: {
      situacion: '¿Es $(1,3,2)$ solución de $x+y+z=6$, $2x+y=5$, $y-z=2$?',
      pasos: [
        'Primera: $1+3+2=6$. Se cumple.',
        'Segunda: $2\\cdot1+3=5$. Se cumple.',
        'Tercera: $3-2=1$, y debía dar 2. Falla.',
        'Basta una falla: no es solución.',
      ],
    },
    cuidado: 'Respeta el orden: el primer número es $x$; el segundo, $y$; el tercero, $z$.',
  },
  filas: {
    titulo: 'Leer la última ecuación',
    parrafos: [
      'Pregunta siempre lo mismo: ¿qué valores de $z$ hacen verdadera la igualdad? Puede ser uno, ninguno o todos.',
    ],
    ejemplo: {
      situacion: 'Un sistema termina en $5z=0$. ¿Cuántas soluciones hay?',
      pasos: [
        'Busca los valores de $z$ que cumplen: solo $z=0$.',
        'Hay un único valor posible para $z$.',
        'Al subir la escalera sale un único $y$ y un único $x$: hay una solución.',
      ],
    },
    cuidado: 'No confundas $5z=0$, que da $z=0$, con $0z=5$, que nunca se cumple.',
  },
  taquilla: {
    titulo: 'Usar un total dentro de otra condición',
    parrafos: [
      'A veces no hace falta eliminar: si conoces la suma de dos cantidades, puedes reemplazarla completa en otra [[condición]].',
      'Ordena el trabajo: plantea, halla la incógnita más fácil y vuelve al texto con ella.',
    ],
    pistas: [
      'La frase «el triple de la suma de A y B» necesita un paréntesis. ¿Qué queda adentro?',
      'Si todos son 720 y quitas los invitados, ¿cuántos quedan entre los otros dos grupos?',
    ],
    ejemplo: {
      situacion:
        'Un evento tuvo 100 asistentes: $x$ socios, $y$ visitantes y $z$ ponentes. El doble de la suma de socios y visitantes equivale a 8 veces los ponentes. Hubo 10 visitantes más que socios.',
      pasos: [
        'Plantea la segunda condición: $2(x+y)=8z$.',
        'Como $x+y=100-z$: $2(100-z)=8z$, es decir, $200=10z$. Entonces $z=20$ ponentes.',
        'Quedan 80 entre socios y visitantes: $x+x+10=80$, entonces $x=35$ socios.',
        'Visitantes: $35+10=45$. Comprueba: $35+45+20=100$.',
      ],
    },
    cuidado: 'La conclusión compara lo declarado con lo calculado: di la diferencia y qué falta sustentar.',
  },
};
