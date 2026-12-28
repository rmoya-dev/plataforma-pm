import { dinero, num, soles } from '../formato.ts';
import type { Laboratorio } from '../tipos.ts';

const enSoles = (v: number) => soles(v, 0);
const enMetros = (v: number) => `${v}\u00a0m`;
const enPorcentaje = (v: number) => `${v}\u00a0%`;
const enAnios = (v: number) => (v === 1 ? '1 año' : `${v}\u00a0años`);
/** Una cantidad que no es exacta se anuncia: «cerca de». */
const aproximado = (v: number) => (Math.abs(Number(v.toFixed(2)) - v) < 1e-6 ? dinero(v) : `cerca de ${soles(v)}`);

export const honorarios: Laboratorio = {
  titulo: 'monto fijo y pago por hora',
  caso: {
    situacion:
      'Una psicóloga cobra S/ 300 por preparar un taller y S/ 40 por cada hora que lo dicta. Hoy dictó 5 horas.',
    meta: 'halla cuántas horas debe dictar para cobrar S/ 900.',
    mueve: ['x'],
    cumple: ({ b, m, x }) => b === 300 && m === 40 && x === 15,
    logro: 'Con 15 horas cobra $300+40\\cdot15=900$ soles.',
  },
  contexto: 'Una psicóloga cobra S/ 300 fijos por preparar un taller y S/ 40 por cada hora que lo dicta.',
  apuestas: [
    {
      situacion:
        'Por un taller de 10 horas cobraba S/ 700. Ahora duplica su pago por hora, de S/ 40 a S/ 80. Los S/ 300 fijos no cambian.',
      pregunta: '¿Cuánto cobrará por esas 10 horas?',
      opciones: [
        { clave: 'a', texto: 'S/ 1 400, el doble' },
        { clave: 'b', texto: 'S/ 1 100' },
        { clave: 'c', texto: 'S/ 740' },
      ],
      correcta: 'b',
      valores: { m: 80, x: 10 },
      explicacion:
        'Solo se duplica la parte de las horas, de 400 a 800 soles: $300+80\\cdot10=1\\,100$. En la gráfica, la recta empieza en el mismo punto y sube más rápido.',
    },
    {
      situacion: 'Sube solo el monto fijo, de S/ 300 a S/ 1 000. La hora sigue en S/ 40.',
      pregunta: '¿Quién paga más que antes?',
      opciones: [
        { clave: 'a', texto: 'Todos pagan S/ 700 más' },
        { clave: 'b', texto: 'Solo quien contrata muchas horas' },
        { clave: 'c', texto: 'Solo quien contrata pocas horas' },
      ],
      correcta: 'a',
      valores: { b: 1000 },
      explicacion:
        'Lo fijo se paga siempre, así que la diferencia es la misma para todos. En la gráfica, toda la recta sube sin inclinarse más.',
    },
  ],
  parametros: [
    {
      clave: 'b',
      nombre: 'Monto fijo',
      simbolo: '',
      escribir: enSoles,
      minimo: 0,
      maximo: 1000,
      paso: 100,
      inicial: 300,
    },
    {
      clave: 'm',
      nombre: 'Pago por hora',
      simbolo: '',
      escribir: enSoles,
      minimo: 0,
      maximo: 100,
      paso: 10,
      inicial: 40,
    },
    { clave: 'x', nombre: 'Horas', simbolo: '', escribir: String, minimo: 0, maximo: 20, paso: 1, inicial: 5 },
  ],
  dibujo: ({ b = 0, m = 0, x = 0 }) => ({
    trazos: [{ funcion: { tipo: 'recta', m, b } }],
    puntos: [[x, m * x + b]],
    x: [0, 22],
    y: [-300, 3200],
    ejes: { x: 'Horas', y: 'Soles' },
    desdeCero: true,
  }),
  tiradores: ({ b = 0, m = 0, x = 0 }) => [
    { x: 0, y: b, eje: 'y', mover: (_, py) => ({ b: py }) },
    { x: x, y: m * x + b, eje: 'x', mover: (px) => ({ x: px }) },
  ],
  lectura: ({ b = 0, m = 0, x = 0 }) =>
    `$${num(b)}+${m}\\cdot${x}=${num(m * x + b)}$ soles. El monto fijo sube toda la recta; el pago por hora la inclina.`,
};

/** Solo predicción (reto 2.1): lo que se explora es la ecuación, en «Despeja». */
export const horasExtra: Laboratorio = {
  titulo: 'más horas, más pago',
  sinExplorar: true,
  contexto:
    'Un investigador cobra S/ 500 fijos por un estudio y S/ 60 por cada hora de entrevistas. Por el último recibió S/ 1 400.',
  apuestas: [
    {
      situacion: 'Por el siguiente estudio, con las mismas tarifas, recibe S/ 2 000 en vez de S/ 1 400.',
      pregunta: '¿Cuántas horas más de entrevistas hizo?',
      opciones: [
        { clave: 'a', texto: '10 horas más' },
        { clave: 'b', texto: '20 horas más' },
        { clave: 'c', texto: '33 horas más' },
      ],
      correcta: 'a',
      valores: { x: 25 },
      explicacion:
        'Son S/ 600 más y cada hora vale 60: $600\\div60=10$. El monto fijo ya estaba pagado, así que no cambia.',
    },
  ],
  parametros: [
    { clave: 'x', nombre: 'Horas', simbolo: '', escribir: String, minimo: 0, maximo: 30, paso: 1, inicial: 0 },
  ],
  dibujo: ({ x = 0 }) => ({
    trazos: [{ funcion: { tipo: 'recta', m: 60, b: 500 } }],
    guias: [{ y: 1400 }, { y: 2000 }],
    nombreGuia: 'S/ 1 400 y S/ 2 000',
    puntos: [[x, 60 * x + 500]],
    x: [0, 32],
    y: [-250, 2500],
    ejes: { x: 'Horas', y: 'Soles' },
    desdeCero: true,
  }),
  lectura: ({ x = 0 }) => `Con ${x} horas recibe $500+60\\cdot${x}=${num(500 + 60 * x)}$ soles.`,
};

/** Solo predicción (reto 2.2), con otro terreno para no adelantar la respuesta. */
export const otroAncho: Laboratorio = {
  titulo: 'crece el perímetro',
  sinExplorar: true,
  contexto: 'Un terreno rectangular mide 80 m de largo y 45 m de ancho. Su perímetro es de 250 m.',
  apuestas: [
    {
      situacion: 'El perímetro aumenta 20 m y el largo no cambia.',
      pregunta: '¿Cuánto aumenta el ancho?',
      opciones: [
        { clave: 'a', texto: '10 m' },
        { clave: 'b', texto: '20 m' },
        { clave: 'c', texto: '5 m' },
      ],
      correcta: 'a',
      valores: { a: 55 },
      explicacion: 'El aumento se reparte entre los dos anchos: $20\\div2=10$ m. El ancho pasa de 45 a 55 m.',
    },
  ],
  parametros: [
    { clave: 'l', nombre: 'Largo', simbolo: '', escribir: enMetros, minimo: 20, maximo: 100, paso: 5, inicial: 80 },
    { clave: 'a', nombre: 'Ancho', simbolo: '', escribir: enMetros, minimo: 20, maximo: 100, paso: 5, inicial: 45 },
  ],
  rectangulo: ({ l = 0, a = 0 }) => ({ largo: l, ancho: a }),
  lectura: ({ l = 0, a = 0 }) => `Perímetro: $2\\cdot${l}+2\\cdot${a}=${num(2 * l + 2 * a)}$\u00a0m.`,
};

export const balanza: Laboratorio = {
  titulo: '¿dónde cuesta lo mismo?',
  caso: {
    situacion:
      'Un estudio jurídico manda copiar expedientes. La imprenta A cobra S/ 5 por expediente. La B cobra S/ 2 por expediente más S/ 18 fijos.',
    meta: 'halla con cuántos expedientes pagas lo mismo.',
    cumple: ({ x }) => x === 6,
    logro: 'Con 6 expedientes las dos cobran S/ 30. Ese valor resuelve $5x=2x+18$.',
  },
  contexto: 'La imprenta A cobra S/ 5 por expediente. La imprenta B cobra S/ 2 por expediente más S/ 18 fijos.',
  apuestas: [
    {
      situacion: 'Un estudio jurídico debe copiar 3 expedientes.',
      pregunta: '¿Dónde paga menos?',
      opciones: [
        { clave: 'a', texto: 'En la imprenta A' },
        { clave: 'b', texto: 'En la imprenta B' },
        { clave: 'c', texto: 'Paga lo mismo' },
      ],
      correcta: 'a',
      valores: { x: 3 },
      explicacion:
        'En A paga $5\\cdot3=15$ soles y en B, $2\\cdot3+18=24$. Con pocos expedientes pesa más lo fijo de B.',
    },
    {
      situacion: 'Otro día debe copiar 10 expedientes, con los mismos precios.',
      pregunta: '¿Dónde paga menos?',
      opciones: [
        { clave: 'a', texto: 'En la imprenta A' },
        { clave: 'b', texto: 'En la imprenta B' },
        { clave: 'c', texto: 'Paga lo mismo' },
      ],
      correcta: 'b',
      valores: { x: 10 },
      explicacion:
        'En A paga $5\\cdot10=50$ soles y en B, $2\\cdot10+18=38$. Entre 3 y 10 las rectas se cruzan. Explora en qué punto.',
    },
  ],
  parametros: [
    { clave: 'x', nombre: 'Expedientes', simbolo: '', escribir: String, minimo: 1, maximo: 12, paso: 1, inicial: 2 },
  ],
  dibujo: ({ x = 0 }) => ({
    trazos: [
      { nombre: 'Imprenta A: 5x', funcion: { tipo: 'recta', m: 5, b: 0 } },
      { nombre: 'Imprenta B: 2x + 18', funcion: { tipo: 'recta', m: 2, b: 18 } },
    ],
    puntos: [
      [x, 5 * x],
      [x, 2 * x + 18],
    ],
    x: [0, 13],
    y: [-7, 66],
    ejes: { x: 'Expedientes', y: 'Soles' },
    desdeCero: true,
  }),
  tiradores: ({ x = 0 }) => [{ x: x, y: 5 * x, eje: 'x', mover: (px) => ({ x: px }) }],
  lectura: ({ x = 0 }) => {
    const a = 5 * x;
    const b = 2 * x + 18;
    const inicio = `Con ${x} ${x === 1 ? 'expediente' : 'expedientes'}, A cobra $5\\cdot${x}=${a}$ soles y B, $2\\cdot${x}+18=${b}$.`;
    if (a === b) return `${inicio} Cuestan lo mismo: esa es la solución.`;
    return `${inicio} ${a < b ? 'Conviene A. Para igualarlas, prueba con más.' : 'Conviene B. Para igualarlas, prueba con menos.'}`;
  },
};

export const porcentaje: Laboratorio = {
  titulo: 'subir y bajar un precio',
  caso: {
    situacion: 'Una consulta legal cuesta S/ 200. El estudio quiere cambiar su tarifa y prueba varios porcentajes.',
    meta: 'haz que la consulta de S/ 200 cueste S/ 150.',
    mueve: ['c'],
    cumple: ({ p, c }) => p === 200 && c === -25,
    logro: 'Una rebaja de 25 % quita S/ 50. Se multiplica por 0.75.',
  },
  contexto: 'Una consulta legal cuesta S/ 200.',
  apuestas: [
    {
      situacion: 'El estudio rebaja 30 % la consulta de S/ 200.',
      pregunta: '¿Cuánto paga el cliente?',
      opciones: [
        { clave: 'a', texto: 'S/ 60' },
        { clave: 'b', texto: 'S/ 170' },
        { clave: 'c', texto: 'S/ 140' },
      ],
      correcta: 'c',
      valores: { c: -30 },
      explicacion: 'La rebaja es de 60 soles, y lo que se paga es el resto: $200\\cdot0.70=140$ soles.',
    },
    {
      situacion: 'Al año siguiente, la consulta de S/ 200 sube 50 %.',
      pregunta: '¿Cuánto cuesta ahora?',
      opciones: [
        { clave: 'a', texto: 'S/ 250' },
        { clave: 'b', texto: 'S/ 300' },
        { clave: 'c', texto: 'S/ 100' },
      ],
      correcta: 'b',
      valores: { c: 50 },
      explicacion:
        'La mitad de 200 es 100, y se suma: $200\\cdot1.50=300$ soles. Un porcentaje no es una cantidad de soles.',
    },
  ],
  parametros: [
    {
      clave: 'p',
      nombre: 'Precio inicial',
      simbolo: '',
      escribir: enSoles,
      minimo: 100,
      maximo: 500,
      paso: 50,
      inicial: 200,
    },
    {
      clave: 'c',
      nombre: 'Porcentaje',
      simbolo: '',
      escribir: enPorcentaje,
      sentidos: { mas: 'Sube', menos: 'Baja' },
      minimo: -50,
      maximo: 50,
      paso: 5,
      inicial: 10,
    },
  ],
  barras: ({ p = 0, c = 0 }) => {
    const cambio = (p * Math.abs(c)) / 100;
    return [
      { nombre: 'Precio inicial', partes: [{ nombre: 'Precio', valor: p, tono: 'base' }] },
      {
        nombre: 'Precio final',
        partes: [
          { nombre: 'Queda', valor: c < 0 ? p - cambio : p, tono: 'base' },
          c < 0
            ? { nombre: 'Descuento', valor: cambio, tono: 'resta' }
            : { nombre: 'Aumento', valor: cambio, tono: 'extra' },
        ],
      },
    ];
  },
  lectura: ({ p = 0, c = 0 }) => {
    const factor = num(1 + c / 100, 2);
    if (c === 0) return 'Sin cambio, el precio se multiplica por 1.';
    const parte = num(Math.abs(c) / 100, 2);
    return `$x${c > 0 ? '+' : '-'}${parte}x=${factor}x$: se multiplica por ${factor} y queda en ${dinero((p * (100 + c)) / 100)}.`;
  },
};

export const terreno: Laboratorio = {
  titulo: 'mide un terreno',
  caso: {
    situacion: 'Dos hermanos heredan un terreno de 80 m de largo y 45 m de ancho. Antes de dividirlo quieren cercarlo.',
    meta: 'tienen 300 m de malla. Sin cambiar el largo, halla el ancho que la usa toda.',
    cumple: ({ l, a }) => l === 80 && a === 70,
    logro: 'Dos largos y dos anchos: $2\\cdot80+2\\cdot70=300$ m.',
  },
  contexto: 'Dos hermanos quieren cercar con malla un terreno de 80 m de largo y 45 m de ancho.',
  apuestas: [
    {
      situacion: 'Los hermanos amplían 10 m solo el ancho: de 45 a 55 m. El largo sigue en 80 m.',
      pregunta: '¿Cuánta malla más necesitan?',
      opciones: [
        { clave: 'a', texto: '10 m más' },
        { clave: 'b', texto: '20 m más' },
        { clave: 'c', texto: '40 m más' },
      ],
      correcta: 'b',
      valores: { a: 55 },
      explicacion: 'El terreno tiene dos anchos, y cada uno crece 10 m. El perímetro pasa de 250 a 270 m.',
    },
    {
      situacion: 'Les ofrecen cambiarlo por otro terreno, de 40 m de largo y 85 m de ancho.',
      pregunta: '¿Cuál necesita más malla?',
      opciones: [
        { clave: 'a', texto: 'El que tienen ahora' },
        { clave: 'b', texto: 'El que les ofrecen' },
        { clave: 'c', texto: 'Los dos necesitan la misma' },
      ],
      correcta: 'c',
      valores: { l: 40, a: 85 },
      explicacion:
        'Los dos tienen 250 m de perímetro, pero no la misma área: el actual mide 3 600 m² y el otro, 3 400 m². Con la misma malla recibirían menos terreno.',
    },
  ],
  parametros: [
    { clave: 'l', nombre: 'Largo', simbolo: '', escribir: enMetros, minimo: 20, maximo: 100, paso: 5, inicial: 80 },
    { clave: 'a', nombre: 'Ancho', simbolo: '', escribir: enMetros, minimo: 20, maximo: 100, paso: 5, inicial: 45 },
  ],
  rectangulo: ({ l = 0, a = 0 }) => ({ largo: l, ancho: a }),
  lectura: ({ l = 0, a = 0 }) =>
    `Perímetro, la vuelta completa: $2\\cdot${l}+2\\cdot${a}=${num(2 * l + 2 * a)}$ m. Área, lo de adentro: $${l}\\cdot${a}=${num(l * a)}$ m².`,
};

export const factura: Laboratorio = {
  titulo: 'poner y quitar un impuesto',
  caso: {
    situacion: 'Una psicóloga recibió S/ 826 por un informe. El total ya incluye 18 % de impuesto.',
    meta: 'halla el valor sin impuesto.',
    cumple: ({ v }) => v === 700,
    logro: 'El valor es S/ 700, porque $700\\cdot1.18=826$. Para volver atrás se divide: $826\\div1.18=700$.',
  },
  contexto: 'Un informe psicológico cuesta S/ 1 000. Con el impuesto de 18 %, el total es S/ 1 180.',
  apuestas: [
    {
      situacion: 'Alguien quiere volver al precio sin impuesto y le resta 18 % al total.',
      pregunta: '¿Cuánto queda?',
      opciones: [
        { clave: 'a', texto: 'S/ 1 000 exactos' },
        { clave: 'b', texto: 'Menos de S/ 1 000' },
        { clave: 'c', texto: 'Más de S/ 1 000' },
      ],
      correcta: 'b',
      valores: { v: 1000 },
      explicacion:
        'Quedan S/ 967.60. El 18 % de 1 180 es más que el 18 % de 1 000, así que quitas más de lo que se agregó.',
    },
    {
      situacion: 'Para poner el impuesto se multiplicó: $1\\,000\\cdot1.18=1\\,180$.',
      pregunta: '¿Con qué operación vuelves de S/ 1 180 a S/ 1 000?',
      opciones: [
        { clave: 'a', texto: '$1\\,180\\div1.18$' },
        { clave: 'b', texto: '$1\\,180\\cdot0.82$' },
        { clave: 'c', texto: '$1\\,180-18$' },
      ],
      correcta: 'a',
      valores: { v: 1000 },
      explicacion: 'La división deshace la multiplicación: $1\\,180\\div1.18=1\\,000$.',
    },
  ],
  parametros: [
    {
      clave: 'v',
      nombre: 'Valor sin impuesto',
      simbolo: '',
      escribir: enSoles,
      minimo: 100,
      maximo: 1000,
      paso: 50,
      inicial: 400,
    },
  ],
  barras: ({ v = 0 }) => {
    const total = v * 1.18;
    return [
      {
        nombre: `Así se arma el total: ${dinero(total)}`,
        partes: [
          { nombre: 'Valor', valor: v, tono: 'base' },
          { nombre: 'Impuesto', valor: total - v, tono: 'extra' },
        ],
      },
      {
        nombre: 'Si le quitas 18 % al total',
        partes: [
          { nombre: 'Queda', valor: total * 0.82, tono: 'base' },
          { nombre: 'Quitas', valor: total * 0.18, tono: 'resta' },
        ],
      },
    ];
  },
  lectura: ({ v = 0 }) => {
    const total = v * 1.18;
    return `Con un valor de ${dinero(v)}, el total es ${dinero(total)}. Si le quitas 18\u00a0% quedan ${dinero(total * 0.82)}, no ${dinero(v)}.`;
  },
};

export const margen: Laboratorio = {
  titulo: '¿ganar sobre el costo o sobre la venta?',
  caso: {
    situacion:
      'Una librería jurídica compra un libro a S/ 60 y quiere ganar 25 %. Sus dos socios discuten: ¿25 % del costo o de la venta?',
    meta: 'sin cambiar el costo, halla la ganancia sobre la venta con la que el libro se vende a S/ 100.',
    cumple: ({ c, g }) => c === 60 && g === 40,
    logro: 'Gana S/ 40, que es el 40 % de 100. Sobre el costo sería otro porcentaje.',
  },
  contexto:
    'Una librería jurídica compra un libro a S/ 60. Un socio calcula la ganancia como porcentaje del costo y el otro, como porcentaje del precio de venta.',
  apuestas: [
    {
      situacion: 'Los dos quieren ganar 50 %, cada uno con su cálculo.',
      pregunta: '¿Con cuál venden más caro el libro de S/ 60?',
      opciones: [
        { clave: 'a', texto: 'Con el costo' },
        { clave: 'b', texto: 'Con la venta' },
        { clave: 'c', texto: 'El precio es el mismo' },
      ],
      correcta: 'b',
      valores: { g: 50 },
      explicacion:
        'Sobre el costo venden a S/ 90. Sobre la venta, a S/ 120: la mitad del precio es ganancia y la otra mitad es el costo.',
    },
    {
      situacion: 'Compran otro libro a S/ 100 y quieren ganar 20 % de la venta.',
      pregunta: '¿A cuánto lo venden?',
      opciones: [
        { clave: 'a', texto: 'S/ 120' },
        { clave: 'b', texto: 'S/ 125' },
        { clave: 'c', texto: 'S/ 150' },
      ],
      correcta: 'b',
      valores: { c: 100, g: 20 },
      explicacion: 'El costo es el 80 % del precio: $\\dfrac{100}{0.80}=125$ soles. Gana 25, que es el 20 % de 125.',
    },
  ],
  parametros: [
    { clave: 'c', nombre: 'Costo', simbolo: '', escribir: enSoles, minimo: 10, maximo: 100, paso: 10, inicial: 60 },
    {
      clave: 'g',
      nombre: 'Ganancia',
      simbolo: '',
      escribir: enPorcentaje,
      minimo: 5,
      maximo: 50,
      paso: 5,
      inicial: 25,
    },
  ],
  barras: ({ c = 0, g = 0 }) => [
    {
      nombre: `Gana ${g}\u00a0% del costo`,
      partes: [
        { nombre: 'Costo', valor: c, tono: 'base' },
        { nombre: 'Ganancia', valor: (c * g) / 100, tono: 'extra' },
      ],
    },
    {
      nombre: `Gana ${g}\u00a0% de la venta`,
      partes: [
        { nombre: 'Costo', valor: c, tono: 'base' },
        { nombre: 'Ganancia', valor: c / (1 - g / 100) - c, tono: 'extra' },
      ],
    },
  ],
  lectura: ({ c = 0, g = 0 }) =>
    `Sobre el costo, vende a ${dinero(c * (1 + g / 100))}. Sobre la venta, a ${dinero(c / (1 - g / 100))}: el costo es el ${100 - g}\u00a0% del precio.`,
};

export const depreciacion: Laboratorio = {
  titulo: 'un bien que pierde valor',
  caso: {
    situacion:
      'Un consultorio compró una computadora a S/ 3 200 y espera usarla 8 años. Al cerrar la sociedad, los socios deben ponerle un valor.',
    meta: 'halla después de cuántos años la computadora vale S/ 800.',
    mueve: ['t'],
    cumple: ({ p, u, t }) => p === 3200 && u === 8 && t === 6,
    logro: 'Pierde S/ 400 cada año. A los 6 años vale $3\\,200-400\\cdot6=800$ soles.',
  },
  contexto: 'Un consultorio compró una computadora a S/ 3 200 y espera usarla 8 años. Pierde el mismo valor cada año.',
  apuestas: [
    {
      situacion: 'El técnico dice que la computadora de S/ 3 200 durará solo 4 años, no 8.',
      pregunta: '¿Cuánto valor pierde cada año?',
      opciones: [
        { clave: 'a', texto: 'S/ 200' },
        { clave: 'b', texto: 'S/ 400' },
        { clave: 'c', texto: 'S/ 800' },
      ],
      correcta: 'c',
      valores: { u: 4 },
      explicacion:
        'Antes perdía 400 soles al año. Con la mitad de tiempo pierde el doble: $\\dfrac{3\\,200}{4}=800$. En la gráfica, la recta baja más rápido.',
    },
    {
      situacion: 'La computadora sí dura 8 años. Los socios se separan cuando tiene 5.',
      pregunta: '¿Cuánto vale ese día?',
      opciones: [
        { clave: 'a', texto: 'S/ 1 200' },
        { clave: 'b', texto: 'S/ 1 600' },
        { clave: 'c', texto: 'S/ 2 000' },
      ],
      correcta: 'a',
      valores: { t: 5 },
      explicacion: 'Ya perdió $400\\cdot5=2\\,000$ soles. Quedan $3\\,200-2\\,000=1\\,200$.',
    },
  ],
  parametros: [
    {
      clave: 'p',
      nombre: 'Precio inicial',
      simbolo: '',
      escribir: enSoles,
      minimo: 800,
      maximo: 3200,
      paso: 400,
      inicial: 3200,
    },
    { clave: 'u', nombre: 'Vida útil', simbolo: '', escribir: enAnios, minimo: 4, maximo: 12, paso: 1, inicial: 8 },
    {
      clave: 't',
      nombre: 'Años de uso',
      simbolo: '',
      escribir: String,
      minimo: 0,
      maximo: 12,
      maximoDe: ({ u = 12 }) => u,
      paso: 1,
      inicial: 3,
    },
  ],
  dibujo: ({ p = 0, u = 8, t = 3 }) => ({
    trazos: [{ funcion: { tipo: 'recta', m: -p / u, b: p }, hasta: u }],
    puntos: [[Math.min(t, u), Math.max(0, p * (1 - t / u))]],
    x: [0, 13],
    y: [-400, 3700],
    ejes: { x: 'Años', y: 'Soles' },
    desdeCero: true,
  }),
  tiradores: ({ p = 0, u = 8, t = 3 }) => [
    { x: 0, y: p, eje: 'y', mover: (_, py) => ({ p: py }) },
    { x: Math.min(t, u), y: Math.max(0, p * (1 - t / u)), eje: 'x', mover: (px) => ({ t: px }) },
  ],
  lectura: ({ p = 0, u = 8, t = 3 }) =>
    t >= u
      ? `Con una vida útil de ${enAnios(u)}, a los ${enAnios(t)} el bien ya no tiene valor contable.`
      : `Un bien de ${soles(p, 0)} pierde ${aproximado(p / u)} cada año. ${t === 0 ? 'Recién comprado' : t === 1 ? 'Al año' : `A los ${enAnios(t)}`} vale ${aproximado(p * (1 - t / u))}.`,
};
