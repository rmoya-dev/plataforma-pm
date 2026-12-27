import { num, soles } from '../formato.ts';
import type { GeneradorPractica } from '../tipos.ts';

// Mismos tipos de ejercicio que los retos, con números al azar. Pendiente de revisión de la responsable.

const plantea: readonly GeneradorPractica[] = [
  (azar) => {
    const fijo = azar(100, 800, 50);
    const hora = azar(20, 95, 5);
    return {
      titulo: 'Honorarios con parte fija',
      relato: `Una abogada cobra ${soles(fijo, 0)} por revisar un expediente y ${soles(hora, 0)} por cada hora de audiencia. Asiste a $x$ horas.`,
      enunciado: '¿Qué expresión da su pago total?',
      respuesta: {
        tipo: 'opciones',
        correcta: `$${fijo}+${hora}x$`,
        otras: [`$${fijo + hora}x$`, `$${fijo}x+${hora}$`, `$${hora}(${fijo}+x)$`],
        mensajes: [
          `Así los ${fijo} se cobran en cada hora. ¿Se pagan una vez o muchas?`,
          `Así cobra ${fijo} por cada hora. ¿Qué monto se paga una sola vez?`,
          `Así los ${fijo} también se multiplican por ${hora}. Prueba con 2 horas: ¿tiene sentido?`,
        ],
      },
      pista: 'Prueba con 2 horas y mira qué número se repite.',
      explicacion: `Con 2 horas cobra $${fijo}+${hora}\\cdot2=${num(fijo + 2 * hora)}$ soles. Lo fijo se cobra una sola vez.`,
    };
  },
  (azar) => {
    const p = azar(5, 45, 5);
    const sube = azar(0, 1) === 1;
    const factor = num(1 + (sube ? p : -p) / 100, 2);
    const parte = num(p / 100, 2);
    return {
      titulo: 'Subir o bajar un porcentaje',
      relato: `Una terapia cuesta $x$ soles. El centro ${sube ? 'sube' : 'rebaja'} el precio en ${p}\u00a0%.`,
      enunciado: '¿Qué expresión da el precio nuevo?',
      respuesta: {
        tipo: 'opciones',
        correcta: `$${factor}x$`,
        otras: [`$${num(1 + (sube ? -p : p) / 100, 2)}x$`, `$${parte}x$`, `$x${sube ? '+' : '-'}${p}$`],
        mensajes: [
          sube
            ? 'El resultado es menor que $x$, pero el precio subió.'
            : 'El resultado es mayor que $x$, pero el precio bajó.',
          `Eso es solo ${sube ? 'el aumento' : 'la rebaja'}. ¿Cuánto se paga en total?`,
          `${p}\u00a0% no son ${p} soles: es una parte del precio.`,
        ],
      },
      pista: 'El precio completo es el 100 % de sí mismo. ¿Qué porcentaje se paga ahora?',
      explicacion: `Se paga el ${sube ? 100 + p : 100 - p}\u00a0% del precio: $x${sube ? '+' : '-'}${parte}x=${factor}x$.`,
    };
  },
  (azar) => {
    const largo = azar(30, 90, 5);
    const perimetro = 2 * (largo + azar(15, 60, 5));
    return {
      titulo: 'El ancho de un lote',
      relato: `En una partición de bienes, un lote rectangular tiene ${largo} m de largo y ${perimetro} m de perímetro.`,
      enunciado: 'Si $x$ es el ancho, ¿qué ecuación es correcta?',
      respuesta: {
        tipo: 'opciones',
        correcta: `$2x+${2 * largo}=${perimetro}$`,
        otras: [`$x+${largo}=${perimetro}$`, `$${largo}x=${perimetro}$`, `$2x+${largo}=${perimetro}$`],
        mensajes: [
          'Sumaste un ancho y un largo: es solo media vuelta.',
          'Largo por ancho da el área. Aquí te dan la vuelta completa.',
          'Contaste los dos anchos, pero un solo largo.',
        ],
      },
      pista: 'El perímetro da la vuelta completa. ¿Cuántos largos y cuántos anchos suma?',
      explicacion: `Suma dos anchos y dos largos: $2x+2\\cdot${largo}=${perimetro}$.`,
    };
  },
];

const resuelve: readonly GeneradorPractica[] = [
  (azar) => {
    const [a, x, b] = [azar(2, 9), azar(2, 15), azar(3, 40)];
    return {
      titulo: 'Deja sola la incógnita',
      relato: `Resuelve $${a}x+${b}=${a * x + b}$.`,
      enunciado: '¿Cuánto vale $x$?',
      respuesta: { tipo: 'numero', campo: 'Valor de x', valor: x },
      errores: [
        { valor: (a * x + b) / a, mensaje: `Dividiste antes de restar ${b}.` },
        { valor: (a * x + 2 * b) / a, mensaje: `Sumaste ${b}. Para deshacer una suma, se resta.` },
        { valor: a * x, mensaje: `Ese es el valor de $${a}x$. Falta dividir entre ${a}.` },
      ],
      pista: `Primero quita el ${b} de los dos lados.`,
      guia: [`$${a}x=${a * x + b}-${b}$.`, `$${a}x=${a * x}$.`, `Divide entre ${a}.`],
      explicacion: `$x=\\dfrac{${a * x}}{${a}}=${x}$. Comprobación: $${a}\\cdot${x}+${b}=${a * x + b}$.`,
    };
  },
  (azar) => {
    const [c, dif, x, b] = [azar(2, 5), azar(2, 6), azar(2, 12), azar(1, 9)];
    const a = c + dif;
    const d = dif * x - b;
    // Así el lado derecho siempre se escribe con un número que suma o resta, nunca con cero.
    const derecha = d === 0 ? `${c}x` : `${c}x${d > 0 ? '+' : '-'}${Math.abs(d)}`;
    return {
      titulo: 'La incógnita está en los dos lados',
      relato: `Resuelve $${a}x-${b}=${derecha}$.`,
      enunciado: '¿Cuánto vale $x$?',
      respuesta: { tipo: 'numero', campo: 'Valor de x', valor: x },
      errores: [
        { valor: dif * x, mensaje: `Ese es el valor de $${dif}x$. Falta dividir entre ${dif}.` },
        {
          valor: (d + b) / (a + c),
          mensaje: `Sumaste $${c}x$. A la derecha está sumando, así que se quita restando.`,
        },
      ],
      pista: 'Junta los términos con $x$ en un lado y los números en el otro.',
      guia: [`$${a}x-${c}x=${d}+${b}$.`, `$${dif}x=${dif * x}$.`, `Divide entre ${dif}.`],
      explicacion: `$${dif}x=${dif * x}$, entonces $x=${x}$. En los dos lados queda ${a * x - b}.`,
    };
  },
  (azar) => {
    const [fijo, hora, x] = [azar(100, 600, 50), azar(30, 90, 10), azar(3, 20)];
    const total = fijo + hora * x;
    return {
      titulo: '¿Cuántas sesiones fueron?',
      relato: `Un psicólogo cobra ${soles(fijo, 0)} por la evaluación inicial y ${soles(hora, 0)} por sesión. Una familia pagó ${soles(total, 0)}.`,
      enunciado: '¿Cuántas sesiones hubo?',
      respuesta: { tipo: 'numero', campo: 'Sesiones', valor: x },
      errores: [
        { valor: total / hora, mensaje: `Dividiste el total completo. Primero quita los ${fijo} de la evaluación.` },
        {
          valor: (total + fijo) / hora,
          mensaje: `Sumaste los ${fijo}. Como ya están incluidos en el total, se restan.`,
        },
        { valor: total - fijo, mensaje: `Vas bien: es lo que se pagó por las sesiones. Falta dividir entre ${hora}.` },
      ],
      pista: 'Descuenta primero lo que se paga una sola vez.',
      guia: [`$${fijo}+${hora}x=${num(total)}$.`, `$${hora}x=${num(total - fijo)}$.`, `Divide entre ${hora}.`],
      explicacion: `$${hora}x=${num(total - fijo)}$, entonces $x=${x}$ sesiones.`,
    };
  },
];

const aplica: readonly GeneradorPractica[] = [
  (azar) => {
    const valor = azar(100, 2000, 50);
    const total = (valor * 118) / 100;
    return {
      titulo: 'Quita el impuesto',
      relato: `Un recibo por ${soles(total, 0)} ya incluye el impuesto de 18\u00a0%.`,
      enunciado: '¿Cuál es el valor sin impuesto, en soles?',
      respuesta: { tipo: 'numero', campo: 'Valor sin impuesto', valor },
      errores: [
        {
          valor: total * 0.82,
          mensaje: 'Restaste el 18 % del total. El impuesto se calculó sobre el valor sin impuesto.',
        },
        { valor: total * 1.18, mensaje: 'Agregaste el impuesto en vez de quitarlo.' },
      ],
      pista: 'El total es el valor más su 18 %. No restes el 18 % del total.',
      guia: [`$1.18x=${num(total)}$.`, `$x=\\dfrac{${num(total)}}{1.18}$.`],
      explicacion: `$x=\\dfrac{${num(total)}}{1.18}=${num(valor)}$ soles.`,
    };
  },
  (azar) => {
    const precio = azar(20, 200, 10);
    const g = azar(10, 40, 10);
    const costo = (precio * (100 - g)) / 100;
    const queda = num(1 - g / 100, 2);
    return {
      titulo: 'Ganancia sobre la venta',
      relato: `Una librería compra un código comentado a ${soles(costo, 0)} y quiere ganar ${g}\u00a0% del precio de venta.`,
      enunciado: '¿A cuánto debe venderlo, en soles?',
      respuesta: { tipo: 'numero', campo: 'Precio de venta', valor: precio },
      errores: [
        {
          valor: costo * (1 + g / 100),
          mensaje: `Eso es ganar ${g}\u00a0% del costo. Te piden ${g}\u00a0% del precio de venta.`,
        },
        { valor: costo * (1 - g / 100), mensaje: 'Así vendes por menos de lo que te costó.' },
        { valor: costo + g, mensaje: `Sumaste ${g} soles, no el ${g}\u00a0%.` },
      ],
      pista: `Si la ganancia es el ${g}\u00a0% de la venta, ¿qué porcentaje de la venta es el costo?`,
      guia: [`$p=${costo}+${num(g / 100, 2)}p$.`, `$${queda}p=${costo}$.`, `Divide entre ${queda}.`],
      explicacion: `$${queda}p=${costo}$, entonces $p=${precio}$ soles.`,
    };
  },
  (azar) => {
    const [anual, vida] = [azar(100, 900, 50), azar(5, 12)];
    const t = azar(1, vida - 1);
    const inicial = anual * vida;
    return {
      titulo: 'El valor de un bien usado',
      relato: `En una separación de bienes hay un equipo que costó ${soles(inicial, 0)}. Su vida útil es de ${vida} años y pierde lo mismo cada año.`,
      enunciado: `¿Cuántos soles vale después de ${t} ${t === 1 ? 'año' : 'años'}?`,
      respuesta: { tipo: 'numero', campo: 'Valor en soles', valor: anual * (vida - t) },
      errores: [
        { valor: anual * t, mensaje: 'Eso es lo que perdió. Réstalo del precio inicial.' },
        {
          valor: inicial - inicial / t,
          mensaje: 'Dividiste entre los años de uso. La pérdida se reparte en toda la vida útil.',
        },
      ],
      pista: 'Calcula primero cuánto pierde cada año.',
      guia: [
        `Pierde $\\dfrac{${num(inicial)}}{${vida}}=${anual}$ soles cada año.`,
        `$${num(inicial)}-${anual}\\cdot${t}$.`,
      ],
      explicacion: `$${num(inicial)}-${anual}\\cdot${t}=${num(anual * (vida - t))}$ soles.`,
    };
  },
  (azar) => {
    const costo = azar(20, 200, 20);
    const g = azar(10, 50, 5);
    const precio = (costo * (100 + g)) / 100;
    return {
      titulo: 'Ganancia sobre el costo',
      relato: `Una librería compra un manual de psicología a ${soles(costo, 0)} y quiere ganar ${g}\u00a0% del costo.`,
      enunciado: '¿A cuánto debe venderlo, en soles?',
      respuesta: { tipo: 'numero', campo: 'Precio de venta', valor: precio },
      errores: [
        { valor: (costo * g) / 100, mensaje: 'Esa es la ganancia. Falta sumarla al costo.' },
        { valor: costo + g, mensaje: `Sumaste ${g} soles, no el ${g}\u00a0%.` },
        {
          valor: costo / (1 - g / 100),
          mensaje: `Eso es ganar ${g}\u00a0% de la venta. Te piden ${g}\u00a0% del costo.`,
        },
      ],
      pista: 'Aquí el porcentaje sale del costo, que ya conoces.',
      guia: [
        `Ganancia: $${num(g / 100, 2)}\\cdot${costo}=${num((costo * g) / 100)}$ soles.`,
        'Suma la ganancia al costo.',
      ],
      explicacion: `$${num(1 + g / 100, 2)}\\cdot${costo}=${num(precio)}$ soles.`,
    };
  },
  (azar) => {
    const antes = azar(40, 400, 20);
    const p = azar(10, 40, 10);
    const ahora = (antes * (100 - p)) / 100;
    const queda = num(1 - p / 100, 2);
    return {
      titulo: '¿Cuántos eran antes?',
      relato: `Un centro de atención psicológica perdió el ${p}\u00a0% de sus pacientes. Ahora atiende a ${ahora}.`,
      enunciado: '¿A cuántos pacientes atendía antes?',
      respuesta: { tipo: 'numero', campo: 'Pacientes', valor: antes },
      errores: [
        {
          valor: ahora * (1 + p / 100),
          mensaje: `Calculaste el ${p}\u00a0% de los que quedan. La pérdida fue sobre los que había antes.`,
        },
        { valor: ahora * (1 - p / 100), mensaje: 'Restaste otra vez la pérdida. Antes había más pacientes, no menos.' },
      ],
      pista: `Los ${ahora} son el ${100 - p}\u00a0% de los que había. Llama $x$ a los de antes.`,
      guia: [`$${queda}x=${ahora}$.`, `Divide entre ${queda}.`],
      explicacion: `$${queda}x=${ahora}$, entonces $x=${antes}$ pacientes.`,
    };
  },
  (azar) => {
    const antes = azar(100, 800, 100);
    const p = azar(5, 40, 5);
    const ahora = (antes * (100 + p)) / 100;
    const sube = ahora - antes;
    return {
      titulo: '¿Qué porcentaje subió?',
      relato: `La tarifa de una asesoría legal pasó de ${soles(antes, 0)} a ${soles(ahora, 0)}.`,
      enunciado: '¿En qué porcentaje subió? Escribe solo el número.',
      respuesta: { tipo: 'numero', campo: 'Porcentaje', valor: p },
      errores: [
        { valor: sube, mensaje: `Ese es el aumento en soles. ¿Qué porcentaje es de ${antes}?` },
        {
          valor: (sube / ahora) * 100,
          mensaje: 'Dividiste entre la tarifa nueva. El aumento se compara con la anterior.',
        },
        { valor: 100 + p, mensaje: 'Eso es la tarifa nueva como porcentaje de la anterior. Te piden solo el aumento.' },
      ],
      pista: 'Compara el aumento con la tarifa de antes.',
      guia: [
        `Aumento: $${num(ahora)}-${num(antes)}=${num(sube)}$ soles.`,
        `$\\dfrac{${num(sube)}}{${num(antes)}}\\cdot100$.`,
      ],
      explicacion: `$\\dfrac{${num(sube)}}{${num(antes)}}=${num(p / 100, 2)}$, es decir, ${p}\u00a0%.`,
    };
  },
  (azar) => {
    const [anual, vida] = [azar(100, 900, 50), azar(5, 10)];
    const t = azar(1, vida - 2);
    const quedan = vida - t;
    const hoy = anual * quedan;
    return {
      titulo: '¿Cuánto costó cuando era nuevo?',
      relato: `En un inventario judicial figura un equipo con vida útil de ${vida} años, que pierde lo mismo cada año. Después de ${t} ${t === 1 ? 'año' : 'años'} vale ${soles(hoy, 0)}.`,
      enunciado: '¿Cuántos soles costó cuando era nuevo?',
      respuesta: { tipo: 'numero', campo: 'Precio inicial', valor: anual * vida },
      errores: [
        { valor: anual, mensaje: `Eso es lo que pierde cada año. Falta multiplicar por los ${vida} años.` },
        {
          valor: (hoy / t) * vida,
          mensaje: 'Dividiste entre los años ya usados. Lo que vale hoy cubre los años que le quedan.',
        },
      ],
      pista: `Le quedan ${quedan} de sus ${vida} años. Lo que vale hoy se reparte en esos ${quedan}.`,
      guia: [`Pierde $\\dfrac{${num(hoy)}}{${quedan}}=${anual}$ soles cada año.`, `Multiplica por ${vida} años.`],
      explicacion: `$${anual}\\cdot${vida}=${num(anual * vida)}$ soles. En ${t} ${t === 1 ? 'año' : 'años'} perdió ${num(anual * t).replace('\\,', '\u00a0')}.`,
    };
  },
];

export const practica = { plantea, resuelve, aplica };
