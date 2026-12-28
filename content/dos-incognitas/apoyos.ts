import type { Apoyo } from '../tipos.ts';

// Ayuda por reto, con ejemplos de otros datos. Pendiente de revisión de la responsable.

export const apoyos: Readonly<Record<string, Apoyo>> = {
  triple: {
    titulo: '¿Quién es el mayor?',
    parrafos: [
      'En «A es el doble de B», A es la cantidad mayor. Para escribirlo, hay que multiplicar la menor.',
      'Si dudas, prueba con números fáciles y mira si la ecuación se cumple.',
    ],
    ejemplo: {
      situacion:
        'Un psicólogo atiende $x$ adultos e $y$ niños. Atiende el doble de adultos que de niños. Escribe la ecuación.',
      pasos: [
        'Prueba: si hay 4 niños, hay 8 adultos. Los adultos son más.',
        'Para llegar de 4 a 8 multiplicas los niños por 2.',
        'Entonces $x=2y$. Comprueba: $8=2\\cdot4$.',
      ],
    },
    cuidado: 'El número no va junto a la cantidad mayor, aunque la frase lo ponga cerca. Va junto a la menor.',
  },
  entradas: {
    titulo: 'Una ecuación cuenta cosas; la otra, dinero',
    parrafos: [
      'Cuando hay dos productos con precios distintos, casi siempre hay dos [[condiciones|condición]]: cuántos son en total y cuánto dinero suman.',
      'Una tabla ayuda a ordenar el [[planteo]].',
    ],
    ejemplo: {
      situacion: 'En un congreso hay 50 inscritos: estudiantes a S/ 20 y profesionales a S/ 60. Se recaudó S/ 1 800.',
      pasos: [
        'Estudiantes: $x$ personas, S/ 20 cada una, aportan $20x$.',
        'Profesionales: $y$ personas, S/ 60 cada una, aportan $60y$.',
        'Personas: $x+y=50$.',
        'Dinero: $20x+60y=1\\,800$.',
      ],
    },
    cuidado: 'No mezcles unidades: personas con personas y soles con soles.',
  },
  frases: {
    titulo: 'De la frase a la ecuación',
    parrafos: [
      'Lee la frase por partes. «El doble de» multiplica; «más que» suma; «supera en» habla de una diferencia.',
    ],
    ejemplo: {
      situacion: 'Hoy hubo $x$ denuncias y ayer, $y$. Escribe: «hoy hubo 5 más que el triple de ayer».',
      pasos: [
        'El triple de ayer: $3y$.',
        '5 más que eso: $3y+5$.',
        'Eso es lo de hoy: $x=3y+5$.',
        'Prueba: si ayer hubo 10, hoy hubo $3\\cdot10+5=35$.',
      ],
    },
    cuidado: '«5 más que el triple» no es lo mismo que «el triple de 5 más». Primero se multiplica y después se suma.',
  },
  horas: {
    titulo: 'Reemplazar una comparación',
    parrafos: [
      'Si una ecuación ya dice cuánto vale $x$, escribe esa expresión en la otra. Queda una sola incógnita.',
      'Al terminar, vuelve a lo que significa cada letra.',
    ],
    ejemplo: {
      situacion:
        'Un practicante dedica 24 horas a la semana: $x$ a atención e $y$ a informes. $x=2y$. ¿Cuánto a cada tarea?',
      pasos: [
        'El total es $x+y=24$. Reemplaza $x$: $2y+y=24$.',
        'Junta: $3y=24$, entonces $y=8$ horas de informes.',
        'Vuelve: $x=2\\cdot8=16$ horas de atención.',
        'Comprueba: $16+8=24$.',
      ],
      completar: [
        'Reemplaza y junta: {{3}} $y=24$.',
        'Informes: $y=$ {{8}} horas.',
        'Atención: $x=2\\cdot8=$ {{16}} horas.',
      ],
    },
    cuidado: 'Antes de responder, mira qué letra es la que te piden.',
  },
  feria: {
    titulo: 'Cantidad total y dinero total',
    parrafos: [
      'Despeja una cantidad en la ecuación más simple, la de las cantidades, y reemplázala en la del dinero.',
      'Usa paréntesis: el precio multiplica a toda la expresión.',
    ],
    ejemplo: {
      situacion: 'Resuelve $x+y=50$, $20x+60y=1\\,800$: inscritos estudiantes ($x$) y profesionales ($y$).',
      pasos: [
        'Despeja: $x=50-y$.',
        'Reemplaza: $20(50-y)+60y=1\\,800$.',
        'Multiplica y junta: $1\\,000+40y=1\\,800$, entonces $40y=800$ y $y=20$ profesionales.',
        'Vuelve: $x=50-20=30$ estudiantes. Comprueba: $600+1\\,200=1\\,800$.',
      ],
      completar: [
        'Al multiplicar: {{1000}} $-20y+60y=1\\,800$.',
        'Junta: {{40}} $y=$ {{800}}.',
        'Profesionales: {{20}}. Estudiantes: {{30}}.',
      ],
    },
    cuidado: 'Al multiplicar el paréntesis, el signo menos se conserva: $20\\cdot(-y)=-20y$.',
  },
  dieta: {
    titulo: 'Decir qué significa un par',
    parrafos: [
      'Un par ordenado no es la respuesta completa. Vuelve al texto, mira qué es $x$, qué es $y$ y en qué unidad se miden.',
    ],
    ejemplo: {
      situacion:
        'En una biblioteca, $x$ son los préstamos por un día e $y$, los préstamos por una semana. La solución es $(18,7)$. ¿Qué significa?',
      pasos: [
        'El primer número es $x$: 18 préstamos por un día.',
        'El segundo es $y$: 7 préstamos por una semana.',
        'Se cuentan préstamos, no días ni libros.',
      ],
    },
    cuidado: 'Los gramos, los soles o las horas pueden aparecer en el texto sin ser la unidad de $x$.',
  },
  mezcla: {
    titulo: 'Contar solo la parte pura',
    parrafos: [
      'En una mezcla se cuentan dos cosas: los litros totales y los litros de sustancia pura. La [[concentración]] dice qué parte es pura.',
      'La cantidad pura se halla multiplicando la concentración por los litros.',
    ],
    formulas: [
      {
        tex: '\\text{pura}=\\text{concentración}\\cdot\\text{litros}',
        lectura: 'La concentración se escribe en decimal.',
      },
    ],
    ejemplo: {
      situacion:
        'Se mezclan $x$ litros al $10\\,\\%$ con $y$ litros al $40\\,\\%$ para tener 30 litros al $20\\,\\%$. Plantea.',
      pasos: [
        'Litros en total: $x+y=30$.',
        'Pura que aporta cada una: $0.10x$ y $0.40y$.',
        'Pura al final: $0.20\\cdot30=6$ litros.',
        'La segunda ecuación es $0.10x+0.40y=6$.',
      ],
    },
    cuidado: 'Los porcentajes no se suman. Se suman los litros de sustancia pura.',
  },
  edades: {
    titulo: 'El tiempo pasa para todos',
    parrafos: [
      'Escribe primero las edades de hoy. Después, las del otro momento: a cada una se le suman los mismos años.',
      'La comparación del texto se escribe con las edades de ese momento, no con las de hoy.',
    ],
    ejemplo: {
      situacion: 'Una madre y su hija suman 44 años. Dentro de 5 años, la madre tendrá el doble que la hija.',
      pasos: [
        'Hoy: $m+h=44$.',
        'Dentro de 5 años: $m+5$ y $h+5$. La madre será el doble: $m+5=2(h+5)$.',
        'Reemplaza $m=44-h$: $49-h=2h+10$, entonces $39=3h$ y $h=13$ años.',
        'Comprueba: hoy tienen 31 y 13. Dentro de 5 años, 36 y 18: el doble.',
      ],
    },
    cuidado: 'El doble multiplica toda la edad futura: hace falta el paréntesis.',
  },
  paquetes: {
    titulo: 'De la venta al informe',
    parrafos: [
      'Un informe responde qué pasó y qué conviene hacer. Primero resuelve el sistema; después calcula la alternativa y compara.',
    ],
    pistas: [
      '¿Qué dato cuenta paquetes y qué dato cuenta soles?',
      'Es el mismo tipo de sistema que el de las entradas de la feria. ¿Qué letra despejaste ahí?',
    ],
    ejemplo: {
      situacion:
        'Una clínica vendió 10 planes: Simple a S/ 300 y Completo a S/ 800. Ingresaron S/ 4 500. ¿Qué pasaría con 5 y 5?',
      pasos: [
        'Plantea: $x+y=10$ y $300x+800y=4\\,500$.',
        'Reemplaza $x=10-y$: $3\\,000+500y=4\\,500$, entonces $y=3$ planes Completo y $x=7$ Simple.',
        'Con 5 y 5: $300\\cdot5+800\\cdot5=5\\,500$ soles.',
        'Son S/ 1 000 más con los mismos 10 planes.',
      ],
    },
    cuidado: 'Que ingrese más no significa que se pueda atender: el informe debe decirlo.',
  },
};
