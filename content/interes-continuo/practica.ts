import { num, soles } from '../formato.ts';
import type { GeneradorPractica } from '../tipos.ts';

// Mismos tipos de ejercicio que los retos, con números al azar. Pendiente de revisión de la responsable.

const decimal = (p: number) => String(Number((p / 100).toFixed(4)));
/** `r·t`, con la tasa en porcentaje. */
const exponente = (p: number, t: number) => String(Number(((p * t) / 100).toFixed(4)));
const continuo = (c: number, p: number, t: number) => c * Math.exp((p * t) / 100);

const cadaHora: GeneradorPractica = (azar) => {
  const [c, p, t] = [azar(1, 5) * 100000, azar(5, 12), azar(3, 8)];
  const m = (n: number) => c * (1 + p / 100 / n) ** (n * t);
  const techo = continuo(c, p, t);
  return {
    titulo: 'Entre el día y el techo',
    relato: `${soles(c, 0)} al ${p}\u00a0% anual durante ${t} años dan ${soles(m(12))} si capitaliza cada mes y ${soles(m(360))} si capitaliza cada día. El techo es ${soles(techo)}.`,
    enunciado: '¿Cuál puede ser el monto si capitaliza cada hora?',
    respuesta: {
      tipo: 'opciones',
      correcta: soles(m(8640)),
      otras: [soles(techo + (techo - m(12))), soles(m(12) - 100), soles(techo * 24)],
      mensajes: [
        'Pasa del techo. Ninguna frecuencia lo supera.',
        'Es menos que capitalizando cada mes. Más seguido nunca da menos.',
        'Capitalizar 24 veces más no multiplica el dinero por 24.',
      ],
    },
    pista: 'Debe dar más que cada día, pero no más que el techo.',
    explicacion: `Está entre ${soles(m(360))} y ${soles(techo)}: casi no hay diferencia con capitalizar cada día.`,
  };
};

const calculaTecho =
  (relato: (c: string, p: number, t: number) => string, pide: 'monto' | 'interes'): GeneradorPractica =>
  (azar) => {
    const [c, p, t] = [azar(2, 60) * 1000, azar(3, 12), azar(2, 8)];
    const [m, x] = [continuo(c, p, t), exponente(p, t)];
    const esMonto = pide === 'monto';
    return {
      titulo: esMonto ? 'El monto máximo' : 'El interés ganado',
      relato: relato(soles(c, 0), p, t),
      enunciado: esMonto ? '¿Cuál es el monto final? Usa 2 decimales.' : '¿Cuánto interés se gana? Usa 2 decimales.',
      respuesta: {
        tipo: 'numero',
        campo: esMonto ? 'Monto (S/)' : 'Interés (S/)',
        valor: esMonto ? m : m - c,
        decimales: 2,
      },
      errores: [
        esMonto
          ? { valor: m - c, mensaje: 'Ese es el interés. El monto incluye el capital.' }
          : { valor: m, mensaje: 'Ese es el monto. Resta el capital.' },
        {
          valor: c * (1 + p / 100) ** t - (esMonto ? 0 : c),
          mensaje: 'Así capitaliza una vez al año. «Continuamente» se calcula con $e$.',
        },
        { valor: c * (1 + (p * t) / 100) - (esMonto ? 0 : c), mensaje: 'Eso es interés simple.' },
      ],
      pista: `Calcula primero el exponente: la tasa en decimal por los años.`,
      guia: [`Exponente: $${decimal(p)}\\cdot${t}=${x}$.`, `$M=${num(c)}\\,e^{${x}}$.`],
      explicacion: `$M=${num(c)}\\,e^{${x}}\\approx${num(m, 2)}$ soles${esMonto ? '.' : `, y el interés es $${num(m - c, 2)}$.`}`,
    };
  };

const porCuanto: GeneradorPractica = (azar) => {
  const [p, t] = [azar(3, 12), azar(2, 8)];
  const x = exponente(p, t);
  return {
    titulo: 'Por cuánto se multiplica',
    relato: `Una financiera ofrece ${p}\u00a0% anual, capitalizado continuamente, durante ${t} años.`,
    enunciado: '¿Por cuánto se multiplica tu dinero?',
    respuesta: {
      tipo: 'opciones',
      correcta: `Por $e^{${x}}$, un número fijo`,
      otras: [
        `Por $e^{${p * t}}$, un número enorme`,
        `Por $e^{${decimal(p)}}$, sin importar los años`,
        'No hay máximo: crece sin límite',
      ],
      mensajes: [
        'La tasa va en decimal.',
        `Falta multiplicar por los ${t} años.`,
        'Capitalizar a cada instante tiene un techo.',
      ],
    },
    pista: 'El exponente es la tasa en decimal por los años.',
    explicacion: `$${decimal(p)}\\cdot${t}=${x}$. El dinero se multiplica por $e^{${x}}\\approx${Math.exp((p * t) / 100).toFixed(3)}$.`,
  };
};

const depositoDeHoy =
  (relato: (m: string, t: number) => string): GeneradorPractica =>
  (azar) => {
    const [m, p, t] = [azar(3, 60) * 1000, azar(3, 12), azar(2, 8)];
    const x = exponente(p, t);
    const valor = continuo(m, -p, t);
    return {
      titulo: 'Cuánto depositar hoy',
      relato: `${relato(soles(m, 0), t)} El banco paga ${p}\u00a0% anual, capitalizado continuamente.`,
      enunciado: '¿Cuánto debe depositar hoy? Usa 2 decimales.',
      respuesta: { tipo: 'numero', campo: 'Depósito de hoy (S/)', valor, decimales: 2 },
      errores: [
        {
          valor: continuo(m, p, t),
          mensaje: 'Sale más que la meta: avanzaste en el tiempo. Para retroceder, el exponente es negativo.',
        },
        { valor: m / (1 + p / 100) ** t, mensaje: 'Así capitaliza una vez al año. Aquí es continuo.' },
        { valor: m * (1 - (p * t) / 100), mensaje: 'No se resta el porcentaje: se divide entre la potencia.' },
      ],
      pista: 'El depósito debe ser menor que la meta.',
      guia: [`Exponente: $${decimal(p)}\\cdot${t}=${x}$.`, `$C=${num(m)}\\,e^{-${x}}$.`],
      explicacion: `$C=${num(m)}\\,e^{-${x}}\\approx${num(valor, 2)}$ soles.`,
    };
  };

const haciaAtras: GeneradorPractica = (azar) => {
  const [m, p, t] = [azar(3, 60) * 1000, azar(3, 12), azar(2, 8)];
  const [M, x] = [num(m), exponente(p, t)];
  return {
    titulo: 'Avanzar o retroceder',
    relato: `Quieres tener ${soles(m, 0)} dentro de ${t} años. La tasa es ${p}\u00a0% anual, continua.`,
    enunciado: '¿Qué expresión da el depósito de hoy?',
    respuesta: {
      tipo: 'opciones',
      correcta: `$${M}\\,e^{-${x}}$`,
      otras: [`$${M}\\,e^{${x}}$`, `$-${M}\\,e^{${x}}$`, `$${M}-e^{${x}}$`],
      mensajes: [
        'Da más que la meta: avanza en el tiempo.',
        'Un depósito no puede ser negativo. El signo va en el exponente.',
        'Restar un número tan pequeño casi no cambia la meta. Hay que dividir entre la potencia.',
      ],
    },
    pista: '¿El depósito de hoy es mayor o menor que la meta?',
    explicacion: `Se divide entre $e^{${x}}$, que es multiplicar por $e^{-${x}}$.`,
  };
};

const esPosible: GeneradorPractica = (azar) => {
  const [c, p, t, si] = [azar(1, 9) * 1000, azar(3, 12), azar(2, 8), azar(0, 1) === 1];
  const techo = continuo(c, p, t);
  const promesa = Math.round((techo * (si ? 0.96 : 1.12)) / 10) * 10;
  const textos = ['Es posible: no pasa del techo', 'Es exagerada: pasa del techo'];
  return {
    titulo: 'Revisa la promesa',
    relato: `«Con ${p}\u00a0% anual, ${soles(c, 0)} se convierten en ${soles(promesa, 0)} en ${t} años».`,
    enunciado: '¿Qué dices de este anuncio?',
    respuesta: {
      tipo: 'opciones',
      correcta: textos[si ? 0 : 1] ?? '',
      otras: [
        textos[si ? 1 : 0] ?? '',
        'Es posible: con capitalización continua no hay techo',
        'No se puede saber sin conocer el banco',
      ],
      mensajes: [
        'Calcula el techo con esa tasa y ese plazo, y compáralo con la promesa.',
        'Capitalizar a cada instante tiene un máximo.',
        'La tasa, el capital y el plazo bastan para calcular el máximo.',
      ],
    },
    pista: 'Calcula el techo: capital por $e$ elevado a la tasa por los años.',
    explicacion: `El techo es $${num(c)}\\,e^{${exponente(p, t)}}\\approx${num(techo, 2)}$ soles, y promete ${soles(promesa, 0)}.`,
  };
};

const efectiva: GeneradorPractica = (azar) => {
  const p = azar(30, 240, 5) / 10;
  const valor = (Math.exp(p / 100) - 1) * 100;
  return {
    titulo: 'Tasa efectiva',
    relato: `Un préstamo cobra ${p}\u00a0% anual, capitalizado continuamente.`,
    enunciado: '¿Cuál es su tasa efectiva anual, en porcentaje? Usa 2 decimales.',
    respuesta: { tipo: 'numero', campo: 'TEA (%)', valor, decimales: 2 },
    errores: [
      { valor: valor + 100, mensaje: 'Falta restar 1, que es el dinero que ya tenías.' },
      { valor: valor / 100, mensaje: 'Está en decimal. Multiplica por 100 para tener el porcentaje.' },
      { valor: p, mensaje: 'Esa es la tasa del anuncio. La efectiva cuenta también el interés sobre el interés.' },
    ],
    pista: `¿En cuánto se convierte S/\u00a01 en un año?`,
    guia: [`$e^{${decimal(p)}}\\approx${Math.exp(p / 100).toFixed(6)}$.`, 'Resta 1 y multiplica por 100.'],
    explicacion: `$e^{${decimal(p)}}-1\\approx${(valor / 100).toFixed(4)}$: es $${valor.toFixed(2)}$ % anual.`,
  };
};

const siempreGana: GeneradorPractica = (azar) => {
  const [c, p, extra, t] = [azar(1, 9) * 10000, azar(40, 90, 5) / 10, azar(1, 8) / 20, azar(4, 10)];
  const q = Number((p + extra).toFixed(2));
  const [mc, ma] = [continuo(c, p, t), c * (1 + q / 100) ** t];
  const textos = ['El Banco Continuo', 'El Banco Anual'];
  const gana = mc > ma ? 0 : 1;
  return {
    titulo: 'Continuo contra anual',
    relato: `Vas a invertir ${soles(c, 0)} durante ${t} años. El Banco Continuo paga ${p}\u00a0% capitalizado continuamente. El Banco Anual paga ${q}\u00a0% y capitaliza una vez al año.`,
    enunciado: '¿Con cuál terminas con más dinero?',
    respuesta: {
      tipo: 'opciones',
      correcta: textos[gana] ?? '',
      otras: [textos[1 - gana] ?? '', 'Con los dos igual', 'Depende de cuánto inviertas'],
      mensajes: [
        'Calcula los dos montos. Ni la frecuencia ni la tasa deciden solas.',
        'Los montos no coinciden. Calcúlalos con 2 decimales.',
        'Con otro capital cambia la diferencia, pero no cuál gana.',
      ],
    },
    pista: 'Calcula el monto de cada banco con su fórmula y compara.',
    explicacion: `Continuo: ${soles(mc)}. Anual: ${soles(ma)}. La diferencia es ${soles(Math.abs(mc - ma))}.`,
  };
};

/** Clave de reto → ejercicios de su mismo tipo. */
export const practicaReto: Readonly<Record<string, readonly GeneradorPractica[]>> = {
  'tabla-n': [cadaHora],
  techo: [
    calculaTecho(
      (c, p, t) => `Una cooperativa paga ${p}\u00a0% anual, capitalizado continuamente. Dejas ${c} durante ${t} años.`,
      'monto',
    ),
  ],
  publicidad: [porCuanto],
  reparacion: [
    calculaTecho(
      (c, p, t) =>
        `Un juzgado ordena guardar ${c} de una indemnización durante ${t} años, al ${p}\u00a0% anual capitalizado continuamente.`,
      'interes',
    ),
    calculaTecho(
      (c, p, t) =>
        `Un centro de psicología guarda ${c} durante ${t} años, al ${p}\u00a0% anual capitalizado continuamente.`,
      'interes',
    ),
  ],
  maestria: [
    depositoDeHoy((m, t) => `Una psicóloga necesita ${m} dentro de ${t} años para una especialización.`),
    depositoDeHoy((m, t) => `Un estudio jurídico deberá pagar ${m} dentro de ${t} años.`),
  ],
  mariana: [haciaAtras],
  detector: [esPosible],
  tea: [efectiva],
  defensoria: [siempreGana],
};
