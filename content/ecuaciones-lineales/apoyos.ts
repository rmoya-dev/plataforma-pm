import type { Apoyo } from '../tipos.ts';

// Ayuda por reto, con ejemplos de otros datos. Pendiente de revisión de la responsable.

export const apoyos: Readonly<Record<string, Apoyo>> = {
  investigador: {
    titulo: 'Un pago con parte fija y parte variable',
    parrafos: [
      'Algunos pagos tienen dos partes. La [[parte fija|monto fijo]] se cobra una sola vez, trabajes mucho o poco. La parte variable se repite: se multiplica por las horas.',
      'Si no sabes cuántas horas son, usa una letra en su lugar, por ejemplo $x$.',
    ],
    formulas: [
      {
        tex: '\\text{total}=\\text{fijo}+h\\cdot x',
        lectura: '$h$ es el pago por hora. No hace falta memorizarla: sale de pensar cómo se cobra.',
      },
    ],
    ejemplo: {
      situacion: 'Una abogada cobra S/ 200 por abrir el expediente y S/ 90 por cada hora. ¿Cuánto cobra por $x$ horas?',
      pasos: [
        'Prueba con 1 hora: $200+90\\cdot1=290$ soles.',
        'Prueba con 3 horas: $200+90\\cdot3=470$ soles.',
        'Solo cambió el número de horas. En su lugar escribe $x$: $200+90x$.',
      ],
    },
    cuidado: 'Lo fijo no se multiplica por las horas, y lo que se cobra por hora no se suma suelto.',
  },
  terreno: {
    titulo: 'El perímetro de un rectángulo',
    parrafos: [
      'El [[perímetro]] es la vuelta completa al terreno: la suma de sus cuatro lados. Un rectángulo tiene dos largos y dos anchos.',
      'Si conoces el perímetro y el largo, la incógnita es el ancho.',
    ],
    formulas: [{ tex: 'P=2l+2a', lectura: 'El perímetro $P$ suma los cuatro lados: dos largos $l$ y dos anchos $a$.' }],
    ejemplo: {
      situacion:
        'Un salón rectangular mide 9 m de largo y tiene 30 m de perímetro. Escribe la ecuación para hallar su ancho.',
      pasos: [
        'Llama $x$ al ancho, en metros.',
        'Suma los cuatro lados: $x+x+9+9$.',
        'Esa suma es el perímetro: $2x+18=30$.',
      ],
    },
    cuidado: 'Largo por ancho da el área, no el perímetro. Y cada medida aparece dos veces en la vuelta.',
  },
  porcentajes: {
    titulo: 'Subir y bajar un porcentaje',
    parrafos: [
      'Todo precio es el 100 % de sí mismo, es decir, $1x$. Un aumento agrega una parte; un descuento quita una parte.',
      'Para pasar un porcentaje a decimal, divide entre 100: $25\\,\\%=0.25$.',
    ],
    ejemplo: {
      situacion: 'Un curso cuesta $x$ soles. ¿Cuánto cuesta si sube 5 %? ¿Y si baja 30 %?',
      pasos: [
        'Si sube 5 %, tienes el 100 % y agregas 5 %: pagas el 105 %, que es $1.05x$.',
        'Si baja 30 %, tienes el 100 % y quitas 30 %: pagas el 70 %, que es $0.70x$.',
        'El monto del descuento es otra cosa: solo la parte que se quitó, $0.30x$.',
      ],
    },
    cuidado: 'Lo que descuentas y lo que pagas son cantidades distintas. Fíjate en cuál te piden.',
  },
  horas: {
    titulo: 'Del total a la cantidad de horas',
    parrafos: [
      'Aquí conoces el pago total y buscas las horas. Primero aparta lo fijo: lo que queda se pagó por horas.',
      'En la gráfica, busca dónde la recta llega a la línea punteada y mira cuántas horas le corresponden abajo.',
    ],
    ejemplo: {
      situacion: 'Una abogada cobra $200+90x$ soles por $x$ horas y recibió S/ 920. ¿Cuántas horas trabajó?',
      pasos: [
        'Plantea la igualdad: $200+90x=920$.',
        'Resta lo fijo en los dos lados: $90x=720$.',
        'Divide entre 90: $x=8$ horas.',
        'Comprueba: $200+90\\cdot8=920$.',
      ],
    },
    cuidado: 'Si divides el total entre el pago por hora sin quitar lo fijo, obtienes horas de más.',
  },
  ancho: {
    titulo: 'Deshacer las operaciones, en orden',
    parrafos: [
      'La ecuación es una balanza: si haces lo mismo en los dos lados, sigue en equilibrio.',
      'Primero quita el número que suma o resta. Después divide entre el número que multiplica a $x$.',
    ],
    ejemplo: {
      situacion: 'Resuelve $2x+18=30$.',
      pasos: [
        'Resta 18 en los dos lados: $2x=12$.',
        'Divide los dos lados entre 2: $x=6$.',
        'Comprueba en la ecuación original: $2\\cdot6+18=30$.',
      ],
      completar: [
        'Resta {{18}} en los dos lados: $2x=$ {{12}}.',
        'Divide los dos lados entre {{2}}: $x=$ {{6}}.',
        'Comprueba: $2\\cdot$ {{6}} $+18=30$.',
      ],
    },
    cuidado: 'Si divides antes de restar, tienes que dividir todos los términos, no solo el de $x$.',
  },
  signo: {
    titulo: 'Cuando hay $x$ en los dos lados',
    parrafos: [
      'Junta los términos con $x$ en un lado y los números en el otro. «Pasar al otro lado» es un atajo: en realidad restas o sumas lo mismo en ambos lados.',
      'Por eso lo que suma pasa restando, y lo que resta pasa sumando.',
    ],
    ejemplo: {
      situacion: 'Resuelve $6x-5=4x+3$.',
      pasos: [
        'Resta $4x$ en los dos lados: $6x-4x-5=3$, es decir, $2x-5=3$.',
        'Suma 5 en los dos lados: $2x=8$.',
        'Divide entre 2: $x=4$.',
        'Comprueba: $6\\cdot4-5=19$ y $4\\cdot4+3=19$.',
      ],
    },
    cuidado: 'Al revisar un procedimiento ajeno, mira el signo de cada término que cambió de lado.',
  },
  factura: {
    titulo: 'Quitar un impuesto que ya está incluido',
    parrafos: [
      'El impuesto se calcula sobre el [[valor sin impuesto]] y después se suma. Si $x$ es ese valor, el total es $x$ más una parte de $x$.',
      'Para volver atrás se deshace la multiplicación: se divide.',
    ],
    formulas: [
      {
        tex: '\\text{total}=\\text{valor}+\\text{impuesto}',
        lectura: 'El impuesto es un porcentaje del valor, no del total.',
      },
    ],
    ejemplo: {
      situacion: 'Una consulta cuesta S/ 220 y ya incluye un recargo de 10 %. ¿Cuánto costaba sin el recargo?',
      pasos: [
        'Llama $x$ al precio sin recargo. El recargo es $0.10x$.',
        'El total es $x+0.10x=1.10x$. Plantea $1.10x=220$.',
        'Divide: $x=\\dfrac{220}{1.10}=200$ soles.',
        'Comprueba: el 10 % de 200 es 20, y $200+20=220$.',
      ],
    },
    cuidado: 'Quitar 10 % a 220 da 198, no 200: ese 10 % se calculó sobre otra cantidad.',
  },
  margen: {
    titulo: 'Ganancia: ¿porcentaje de qué?',
    parrafos: [
      'Precio de venta es costo más ganancia. Antes de calcular, pregunta de qué cantidad se toma el porcentaje: del costo o del precio de venta.',
      'Si es del precio de venta, el precio aparece en los dos lados de la ecuación.',
    ],
    formulas: [
      { tex: '\\text{precio}=\\text{costo}+\\text{ganancia}', lectura: 'Vale siempre, sea cual sea el porcentaje.' },
    ],
    ejemplo: {
      situacion: 'Una librería compra un libro a S/ 30 y quiere ganar 25 % del precio de venta. ¿A cuánto lo vende?',
      pasos: [
        'Llama $p$ al precio de venta. La ganancia es $0.25p$.',
        'Precio es costo más ganancia: $p=30+0.25p$.',
        'Resta $0.25p$ en los dos lados: $0.75p=30$.',
        'Divide entre 0.75: $p=40$ soles. Gana 10, que es el 25 % de 40.',
      ],
      completar: [
        'Precio es costo más ganancia: $p=30+$ {{0.25}} $p$.',
        'Resta la ganancia en los dos lados: {{0.75}} $p=30$.',
        'Divide: $p=$ {{40}} soles.',
        'Comprueba: gana {{10}}, que es el 25 % de 40.',
      ],
    },
    cuidado: 'Con el mismo porcentaje, ganar sobre la venta da un precio mayor que ganar sobre el costo.',
  },
  peritaje: {
    titulo: 'Un valor que baja lo mismo cada año',
    parrafos: [
      'Un equipo pierde valor con el uso. En la [[depreciación lineal]] pierde la misma cantidad cada año, hasta llegar a cero al final de su [[vida útil]].',
    ],
    pistas: [
      '¿Qué cantidad no cambia? ¿Qué se repite cada año?',
      'Recuerda al investigador: cobraba $500+60x$. Aquí el valor baja. ¿Qué signo usas?',
    ],
    ejemplo: {
      situacion:
        'Un escritorio costó S/ 2 000 y su vida útil es de 8 años. ¿Cuánto vale a los 3 años? ¿Cuándo valdrá S/ 500?',
      pasos: [
        'Pérdida por año: $\\dfrac{2\\,000}{8}=250$ soles.',
        'A los 3 años perdió $250\\cdot3=750$. Vale $2\\,000-750=1\\,250$ soles.',
        'Para llegar a 500 debe perder 1 500, y $1\\,500\\div250=6$ años.',
      ],
    },
    cuidado: 'Haber pasado de la mitad de la vida útil no significa valer la mitad: cuenta los años exactos.',
  },
};
