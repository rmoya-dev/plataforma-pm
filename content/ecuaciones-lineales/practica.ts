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
      relato: `Una terapia cuesta $x$ soles. El centro ${sube ? 'sube' : 'rebaja'} el precio en $${p}\\,\\%$.`,
      enunciado: '¿Qué expresión da el precio nuevo?',
      respuesta: {
        tipo: 'opciones',
        correcta: `$${factor}x$`,
        otras: [`$${num(1 + (sube ? -p : p) / 100, 2)}x$`, `$${parte}x$`, `$x${sube ? '+' : '-'}${p}$`],
      },
      pista: 'El precio completo es el 100 % de sí mismo. ¿Qué porcentaje se paga ahora?',
      explicacion: `Se paga el $${sube ? 100 + p : 100 - p}\\,\\%$ del precio: $x${sube ? '+' : '-'}${parte}x=${factor}x$.`,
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
      relato: `Un recibo por ${soles(total, 0)} ya incluye el impuesto de $18\\,\\%$.`,
      enunciado: '¿Cuál es el valor sin impuesto, en soles?',
      respuesta: { tipo: 'numero', campo: 'Valor sin impuesto', valor },
      pista: 'El total es el valor más su $18\\,\\%$. No restes el $18\\,\\%$ del total.',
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
      relato: `Una librería compra un código comentado a ${soles(costo, 0)} y quiere ganar $${g}\\,\\%$ del precio de venta.`,
      enunciado: '¿A cuánto debe venderlo, en soles?',
      respuesta: { tipo: 'numero', campo: 'Precio de venta', valor: precio },
      pista: `Si la ganancia es el ${g} % de la venta, ¿qué porcentaje de la venta es el costo?`,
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
      pista: 'Calcula primero cuánto pierde cada año.',
      guia: [
        `Pierde $\\dfrac{${num(inicial)}}{${vida}}=${anual}$ soles cada año.`,
        `$F=${num(inicial)}-${anual}\\cdot${t}$.`,
      ],
      explicacion: `$F=${num(inicial)}-${anual}\\cdot${t}=${num(anual * (vida - t))}$ soles.`,
    };
  },
];

export const practica = { plantea, resuelve, aplica };
