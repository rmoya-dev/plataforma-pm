import { num, soles } from '../formato.ts';
import type { Laboratorio } from '../tipos.ts';

export const honorarios: Laboratorio = {
  titulo: 'monto fijo y pago por hora',
  caso: {
    situacion:
      'Una psicóloga cobra S/ 300 por preparar un taller y S/ 40 por cada hora que lo dicta. Hoy dictó 5 horas.',
    meta: 'sin cambiar su tarifa, halla cuántas horas debe dictar para cobrar S/ 900.',
    cumple: ({ b, m, x }) => b === 300 && m === 40 && x === 15,
    logro: 'Con 15 horas cobra $300+40\\cdot15=900$ soles.',
  },
  apuestas: [
    {
      situacion:
        'Por un taller de 10 horas la psicóloga cobraba S/ 700. Ahora duplica su pago por hora, de S/ 40 a S/ 80. Los S/ 300 fijos no cambian.',
      pregunta: '¿Cuánto cobrará por esas 10 horas?',
      opciones: [
        { clave: 'a', texto: 'S/ 1 400, el doble' },
        { clave: 'b', texto: 'S/ 1 100' },
        { clave: 'c', texto: 'S/ 740' },
      ],
      correcta: 'b',
      valores: { m: 80, x: 10 },
      explicacion:
        'Solo se duplica la parte de las horas, de 400 a 800 soles: $300+80\\cdot10=1\\,100$. En la gráfica, la recta empieza en el mismo punto y sube más rápido.',
    },
    {
      situacion: 'Ahora sube solo el monto fijo, de S/ 300 a S/ 1 000. La hora sigue en S/ 40.',
      pregunta: '¿Quién paga más que antes?',
      opciones: [
        { clave: 'a', texto: 'Todos pagan S/ 700 más' },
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
    { clave: 'b', nombre: 'Monto fijo', simbolo: 'b', minimo: 0, maximo: 1000, paso: 100, inicial: 300 },
    { clave: 'm', nombre: 'Pago por hora', simbolo: 'm', minimo: 0, maximo: 100, paso: 10, inicial: 40 },
    { clave: 'x', nombre: 'Horas', simbolo: 'x', minimo: 0, maximo: 20, paso: 1, inicial: 5 },
  ],
  dibujo: ({ b = 0, m = 0, x = 0 }) => ({
    trazos: [{ funcion: { tipo: 'recta', m, b } }],
    puntos: [[x, m * x + b]],
    x: [-2.5, 22],
    y: [-300, 3200],
    ejes: { x: 'horas', y: 'soles' },
  }),
  tiradores: ({ b = 0, m = 0, x = 0 }) => [
    { x: 0, y: b, eje: 'y', mover: (_, py) => ({ b: py }) },
    { x: x, y: m * x + b, eje: 'x', mover: (px) => ({ x: px }) },
  ],
  lectura: ({ b = 0, m = 0, x = 0 }) =>
    `$${num(b)}+${m}\\cdot${x}=${num(m * x + b)}$ soles. El monto fijo sube toda la recta; el pago por hora la inclina.`,
};

export const balanza: Laboratorio = {
  titulo: '¿dónde cuesta lo mismo?',
  caso: {
    situacion:
      'Un estudio jurídico manda copiar expedientes. En la imprenta A paga S/ 4 por expediente y le descuentan S/ 3 del total. En la B paga S/ 2 por expediente más S/ 9 fijos.',
    meta: 'halla con cuántos expedientes da lo mismo ir a una u otra.',
    cumple: ({ x }) => x === 6,
    logro: 'Con 6 expedientes las dos cobran S/ 21. Ese valor resuelve $4x-3=2x+9$.',
  },
  apuestas: [
    {
      situacion:
        'El estudio debe copiar 3 expedientes. En A: S/ 4 cada uno, menos S/ 3. En B: S/ 2 cada uno, más S/ 9.',
      pregunta: '¿Dónde paga menos?',
      opciones: [
        { clave: 'a', texto: 'En la imprenta A' },
        { clave: 'b', texto: 'En la imprenta B' },
        { clave: 'c', texto: 'Paga lo mismo' },
      ],
      correcta: 'a',
      valores: { x: 3 },
      explicacion:
        'En A paga $4\\cdot3-3=9$ soles y en B, $2\\cdot3+9=15$. Con pocos expedientes pesa más lo fijo de B.',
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
        'En A paga $4\\cdot10-3=37$ soles y en B, $2\\cdot10+9=29$. Las rectas se cruzan en 6: desde ahí conviene B.',
    },
  ],
  parametros: [{ clave: 'x', nombre: 'Expedientes', simbolo: 'x', minimo: 1, maximo: 12, paso: 1, inicial: 2 }],
  dibujo: ({ x = 0 }) => ({
    trazos: [
      { nombre: 'Imprenta A: 4x − 3', funcion: { tipo: 'recta', m: 4, b: -3 } },
      { nombre: 'Imprenta B: 2x + 9', funcion: { tipo: 'recta', m: 2, b: 9 } },
    ],
    puntos: [
      [x, 4 * x - 3],
      [x, 2 * x + 9],
    ],
    x: [-1.5, 13],
    y: [-8, 48],
  }),
  tiradores: ({ x = 0 }) => [{ x: x, y: 4 * x - 3, eje: 'x', mover: (px) => ({ x: px }) }],
  lectura: ({ x = 0 }) => {
    const a = 4 * x - 3;
    const b = 2 * x + 9;
    const inicio = `Con $x=${x}$: $4x-3=${a}$ y $2x+9=${b}$.`;
    if (a === b) return `${inicio} ¡Cuestan lo mismo! Esa es la solución.`;
    return `${inicio} ${a < b ? 'Conviene A. Para igualarlas, prueba con más expedientes.' : 'Conviene B. Para igualarlas, prueba con menos expedientes.'}`;
  },
};

export const porcentaje: Laboratorio = {
  titulo: 'subir y bajar un precio',
  caso: {
    situacion: 'Una consulta legal cuesta S/ 200. El estudio quiere cambiar su tarifa y prueba varios porcentajes.',
    meta: 'desde S/ 200, haz que la consulta cueste S/ 150.',
    cumple: ({ p, c }) => p === 200 && c === -25,
    logro: 'Una rebaja de $25\\,\\%$ quita S/ 50. Se multiplica por $0.75$.',
  },
  apuestas: [
    {
      situacion: 'El estudio rebaja $30\\,\\%$ la consulta de S/ 200.',
      pregunta: '¿Cuánto paga el cliente?',
      opciones: [
        { clave: 'a', texto: 'S/ 60' },
        { clave: 'b', texto: 'S/ 170' },
        { clave: 'c', texto: 'S/ 140' },
      ],
      correcta: 'c',
      valores: { c: -30 },
      explicacion: 'La rebaja es de 60 soles, y lo que se paga es el resto: $200\\cdot0.70=140$ soles.',
    },
    {
      situacion: 'Al año siguiente, la consulta de S/ 200 sube $50\\,\\%$.',
      pregunta: '¿Cuánto cuesta ahora?',
      opciones: [
        { clave: 'a', texto: 'S/ 250' },
        { clave: 'b', texto: 'S/ 300' },
        { clave: 'c', texto: 'S/ 100' },
      ],
      correcta: 'b',
      valores: { c: 50 },
      explicacion:
        'La mitad de 200 es 100, y se suma: $200\\cdot1.50=300$ soles. Un porcentaje no es una cantidad de soles.',
    },
  ],
  parametros: [
    { clave: 'p', nombre: 'Precio inicial', simbolo: 'x', minimo: 100, maximo: 500, paso: 50, inicial: 200 },
    { clave: 'c', nombre: 'Cambio en porcentaje', simbolo: 'c', minimo: -50, maximo: 50, paso: 5, inicial: 10 },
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
    if (c === 0) return 'Sin cambio, el precio se multiplica por $1$.';
    const parte = num(Math.abs(c) / 100, 2);
    return `$x${c > 0 ? '+' : '-'}${parte}x=${factor}x$: se multiplica por $${factor}$ y queda en ${soles((p * (100 + c)) / 100)}.`;
  },
};

export const terreno: Laboratorio = {
  titulo: 'mide un terreno',
  caso: {
    situacion: 'Dos hermanos heredan un terreno de 80 m de largo y 45 m de ancho. Antes de dividirlo quieren cercarlo.',
    meta: 'tienen 300 m de malla. Sin cambiar el largo, halla el ancho que la usa toda.',
    cumple: ({ l, a }) => l === 80 && a === 70,
    logro: 'Dos largos y dos anchos: $2\\cdot80+2\\cdot70=300$ m.',
  },
  apuestas: [
    {
      situacion: 'Los hermanos amplían 10 m solo el ancho: de 45 a 55 m. El largo sigue en 80 m.',
      pregunta: '¿Cuánta malla más necesitan?',
      opciones: [
        { clave: 'a', texto: '10 m más' },
        { clave: 'b', texto: '20 m más' },
        { clave: 'c', texto: '40 m más' },
      ],
      correcta: 'b',
      valores: { a: 55 },
      explicacion: 'El terreno tiene dos anchos, y cada uno crece 10 m. El perímetro pasa de 250 a 270 m.',
    },
    {
      situacion: 'Les ofrecen cambiarlo por otro terreno, de 40 m de largo y 85 m de ancho.',
      pregunta: '¿Cuál necesita más malla?',
      opciones: [
        { clave: 'a', texto: 'El que tienen ahora' },
        { clave: 'b', texto: 'El que les ofrecen' },
        { clave: 'c', texto: 'Los dos necesitan la misma' },
      ],
      correcta: 'c',
      valores: { l: 40, a: 85 },
      explicacion:
        'Los dos tienen 250 m de perímetro, pero no la misma área: el actual mide 3 600 m² y el otro, 3 400 m². Con la misma malla recibirían menos terreno.',
    },
  ],
  parametros: [
    { clave: 'l', nombre: 'Largo en metros', simbolo: 'l', minimo: 20, maximo: 100, paso: 5, inicial: 80 },
    { clave: 'a', nombre: 'Ancho en metros', simbolo: 'a', minimo: 20, maximo: 100, paso: 5, inicial: 45 },
  ],
  rectangulo: ({ l = 0, a = 0 }) => ({ largo: l, ancho: a }),
  lectura: ({ l = 0, a = 0 }) =>
    `Perímetro, la vuelta completa: $2\\cdot${l}+2\\cdot${a}=${num(2 * l + 2 * a)}$ m. Área, lo de adentro: $${l}\\cdot${a}=${num(l * a)}$ m².`,
};

export const factura: Laboratorio = {
  titulo: 'poner y quitar un impuesto',
  caso: {
    situacion:
      'Una psicóloga emite un recibo por un informe de S/ 400 más $18\\,\\%$ de impuesto. Su cliente cree que, si quita $18\\,\\%$ al total, recupera los S/ 400.',
    meta: 'sin cambiar los S/ 400, busca un impuesto con el que falten más de S/ 30.',
    cumple: ({ v = 0, i = 0 }) => v === 400 && (v * i * i) / 10000 > 30,
    logro: 'Mientras más alto es el impuesto, más grande es el error de quitar el mismo porcentaje.',
  },
  apuestas: [
    {
      situacion: 'Otro informe cuesta S/ 1 000. Con el impuesto de $18\\,\\%$, el total es S/ 1 180.',
      pregunta: 'Si al total le quitas $18\\,\\%$, ¿cuánto queda?',
      opciones: [
        { clave: 'a', texto: 'S/ 1 000 exactos' },
        { clave: 'b', texto: 'Menos de S/ 1 000' },
        { clave: 'c', texto: 'Más de S/ 1 000' },
      ],
      correcta: 'b',
      valores: { v: 1000 },
      explicacion:
        'Quedan S/ 967.60. El $18\\,\\%$ de 1 180 es más que el $18\\,\\%$ de 1 000, así que quitas más de lo que se agregó.',
    },
    {
      situacion: 'En el recibo de S/ 400, el impuesto sube de $18\\,\\%$ a $30\\,\\%$. El cliente repite su cálculo.',
      pregunta: '¿Qué pasa con lo que le falta para llegar a S/ 400?',
      opciones: [
        { clave: 'a', texto: 'Le falta más' },
        { clave: 'b', texto: 'Le falta lo mismo' },
        { clave: 'c', texto: 'Le falta menos' },
      ],
      correcta: 'a',
      valores: { i: 30 },
      explicacion: 'Antes le faltaban S/ 12.96 y ahora, S/ 36: $520\\cdot0.70=364$ soles.',
    },
  ],
  parametros: [
    { clave: 'v', nombre: 'Valor sin impuesto', simbolo: 'x', minimo: 100, maximo: 1000, paso: 150, inicial: 400 },
    { clave: 'i', nombre: 'Impuesto en porcentaje', simbolo: 'i', minimo: 5, maximo: 30, paso: 1, inicial: 18 },
  ],
  barras: ({ v = 0, i = 0 }) => {
    const total = v * (1 + i / 100);
    return [
      {
        nombre: 'Así se armó el total',
        partes: [
          { nombre: 'Valor', valor: v, tono: 'base' },
          { nombre: 'Impuesto', valor: total - v, tono: 'extra' },
        ],
      },
      {
        nombre: `Si le quitas ${i} % al total`,
        partes: [
          { nombre: 'Queda', valor: total * (1 - i / 100), tono: 'base' },
          { nombre: 'Quitas', valor: (total * i) / 100, tono: 'resta' },
        ],
      },
    ];
  },
  lectura: ({ v = 0, i = 0 }) => {
    const total = v * (1 + i / 100);
    return `El total es ${soles(total)}. Al quitarle ${i} % quedan ${soles(total * (1 - i / 100))}, no ${soles(v)}: quitas de más, porque el porcentaje sale de una cantidad mayor.`;
  },
};

export const margen: Laboratorio = {
  titulo: '¿ganar sobre el costo o sobre la venta?',
  caso: {
    situacion:
      'Una librería jurídica compra un libro a S/ 60 y quiere ganar $25\\,\\%$. Sus dos socios discuten: ¿$25\\,\\%$ del costo o de la venta?',
    meta: 'sin cambiar el costo, halla la ganancia sobre la venta con la que el libro se vende a S/ 100.',
    cumple: ({ c, g }) => c === 60 && g === 40,
    logro: 'Gana S/ 40, que es el $40\\,\\%$ de 100. Sobre el costo sería otro porcentaje.',
  },
  apuestas: [
    {
      situacion: 'Los socios suben la ganancia a $50\\,\\%$. Uno la calcula sobre el costo y el otro, sobre la venta.',
      pregunta: '¿Con cuál venden más caro el libro de S/ 60?',
      opciones: [
        { clave: 'a', texto: 'Con el costo' },
        { clave: 'b', texto: 'Con la venta' },
        { clave: 'c', texto: 'El precio es el mismo' },
      ],
      correcta: 'b',
      valores: { g: 50 },
      explicacion:
        'Sobre el costo venden a S/ 90. Sobre la venta, a S/ 120: la mitad del precio es ganancia y la otra mitad es el costo.',
    },
    {
      situacion: 'Compran otro libro a S/ 100 y quieren ganar $20\\,\\%$ de la venta.',
      pregunta: '¿A cuánto lo venden?',
      opciones: [
        { clave: 'a', texto: 'S/ 120' },
        { clave: 'b', texto: 'S/ 125' },
        { clave: 'c', texto: 'S/ 150' },
      ],
      correcta: 'b',
      valores: { c: 100, g: 20 },
      explicacion:
        'El costo es el $80\\,\\%$ del precio: $\\dfrac{100}{0.80}=125$ soles. Gana 25, que es el $20\\,\\%$ de 125.',
    },
  ],
  parametros: [
    { clave: 'c', nombre: 'Costo en soles', simbolo: 'c', minimo: 10, maximo: 100, paso: 10, inicial: 60 },
    { clave: 'g', nombre: 'Ganancia en porcentaje', simbolo: 'g', minimo: 5, maximo: 50, paso: 5, inicial: 25 },
  ],
  barras: ({ c = 0, g = 0 }) => [
    {
      nombre: `Gana ${g} % del costo`,
      partes: [
        { nombre: 'Costo', valor: c, tono: 'base' },
        { nombre: 'Ganancia', valor: (c * g) / 100, tono: 'extra' },
      ],
    },
    {
      nombre: `Gana ${g} % de la venta`,
      partes: [
        { nombre: 'Costo', valor: c, tono: 'base' },
        { nombre: 'Ganancia', valor: c / (1 - g / 100) - c, tono: 'extra' },
      ],
    },
  ],
  lectura: ({ c = 0, g = 0 }) =>
    `Sobre el costo, vende a ${soles(c * (1 + g / 100))}. Sobre la venta, a ${soles(c / (1 - g / 100))}: el costo es el ${100 - g} % del precio.`,
};

export const depreciacion: Laboratorio = {
  titulo: 'un bien que pierde valor',
  caso: {
    situacion:
      'Un consultorio compró una computadora a S/ 3 200 y espera usarla 8 años. Al cerrar la sociedad, los socios deben ponerle un valor.',
    meta: 'sin cambiar el precio ni la vida útil, halla en qué año vale la mitad.',
    cumple: ({ p, u, t }) => p === 3200 && u === 8 && t === 4,
    logro: 'A los 4 años vale S/ 1 600. Como pierde lo mismo cada año, a la mitad del tiempo vale la mitad.',
  },
  apuestas: [
    {
      situacion: 'El técnico dice que la computadora de S/ 3 200 durará solo 4 años, no 8.',
      pregunta: '¿Cuánto valor pierde cada año?',
      opciones: [
        { clave: 'a', texto: 'S/ 200' },
        { clave: 'b', texto: 'S/ 400' },
        { clave: 'c', texto: 'S/ 800' },
      ],
      correcta: 'c',
      valores: { u: 4 },
      explicacion:
        'Antes perdía 400 soles al año. Con la mitad de tiempo pierde el doble: $\\dfrac{3\\,200}{4}=800$. En la gráfica, la recta baja más rápido.',
    },
    {
      situacion: 'La computadora sí dura 8 años. Los socios se separan cuando tiene 6.',
      pregunta: '¿Cuánto vale ese día?',
      opciones: [
        { clave: 'a', texto: 'S/ 800' },
        { clave: 'b', texto: 'S/ 1 600' },
        { clave: 'c', texto: 'S/ 2 400' },
      ],
      correcta: 'a',
      valores: { t: 6 },
      explicacion: 'Ya perdió $400\\cdot6=2\\,400$ soles. Quedan $3\\,200-2\\,400=800$.',
    },
  ],
  parametros: [
    { clave: 'p', nombre: 'Precio inicial', simbolo: 'P', minimo: 800, maximo: 3200, paso: 400, inicial: 3200 },
    { clave: 'u', nombre: 'Vida útil en años', simbolo: 'U', minimo: 4, maximo: 12, paso: 1, inicial: 8 },
    { clave: 't', nombre: 'Años de uso', simbolo: 't', minimo: 0, maximo: 12, paso: 1, inicial: 3 },
  ],
  dibujo: ({ p = 0, u = 8, t = 3 }) => ({
    trazos: [{ funcion: { tipo: 'recta', m: -p / u, b: p } }],
    puntos: [[Math.min(t, u), Math.max(0, p * (1 - t / u))]],
    x: [-1.5, 13],
    y: [-400, 3700],
    ejes: { x: 'años', y: 'soles' },
  }),
  tiradores: ({ p = 0, u = 8, t = 3 }) => [
    { x: 0, y: p, eje: 'y', mover: (_, py) => ({ p: py }) },
    { x: Math.min(t, u), y: Math.max(0, p * (1 - t / u)), eje: 'x', mover: (px) => ({ t: px }) },
  ],
  lectura: ({ p = 0, u = 8, t = 3 }) =>
    t >= u
      ? `Con una vida útil de ${u} años, a los ${t} años el bien ya no tiene valor contable.`
      : `Un bien de ${soles(p, 0)} pierde ${soles(p / u)} cada año. A los ${t} años vale $${num(p)}\\left(1-\\dfrac{${t}}{${u}}\\right)\\approx${num(p * (1 - t / u), 2)}$ soles.`,
};
