import { num } from '../formato.ts';
import type { GeneradorPractica } from '../tipos.ts';

// Mismos tipos de ejercicio que los retos, con números al azar. Pendiente de revisión de la responsable.

const cualCrece: GeneradorPractica = (azar) => {
  const [n, m] = [azar(2, 9), azar(2, 9)];
  return {
    titulo: '¿Cuál crece?',
    relato: 'Cuatro funciones describen cómo cambia una deuda, mes a mes.',
    enunciado: '¿Con cuál la deuda crece?',
    respuesta: {
      tipo: 'opciones',
      correcta: `$f(x)=1.0${n}^{x}$`,
      otras: [`$f(x)=0.9${m}^{x}$`, `$f(x)=0.${n}^{x}$`, '$f(x)=1^{x}$'],
      mensajes: [
        'Está cerca de 1, pero por debajo: cada mes queda un poco menos.',
        'La base es menor que 1: cada mes queda solo una parte.',
        'Multiplicar por 1 no cambia nada: siempre vale 1.',
      ],
    },
    pista: 'Compara cada base con 1.',
    explicacion: `Solo $1.0${n}$ es mayor que 1. Cada mes la deuda se multiplica por ese número.`,
  };
};

const cuantoQueda =
  (relato: string, unidad: string): GeneradorPractica =>
  (azar) => {
    const p = azar(60, 90, 10);
    return {
      titulo: 'Queda una parte',
      relato: `${relato} Cada ${unidad} queda el ${p}\u00a0% de lo que había en la anterior. Al inicio es el 100\u00a0%.`,
      enunciado: `¿Qué porcentaje queda después de 2 ${unidad}s?`,
      respuesta: { tipo: 'numero', campo: 'Porcentaje', valor: (p * p) / 100 },
      errores: [
        {
          valor: 100 - 2 * (100 - p),
          mensaje: `La segunda ${unidad} se pierde una parte de lo que quedaba, no del total.`,
        },
        { valor: p, mensaje: `Eso queda después de una ${unidad}. Falta otra.` },
        { valor: 2 * p, mensaje: 'No se suman los porcentajes: se multiplica dos veces.' },
      ],
      pista: `Multiplica dos veces por $0.${p / 10}$.`,
      guia: [`Primera: $100\\cdot0.${p / 10}=${p}$.`, `Segunda: $${p}\\cdot0.${p / 10}$.`],
      explicacion: `$100\\cdot0.${p / 10}\\cdot0.${p / 10}=${(p * p) / 100}$. Queda el ${(p * p) / 100}\u00a0%.`,
    };
  };

const enCero: GeneradorPractica = (azar) => {
  const [a, k] = [azar(3, 9), azar(2, 9)];
  return {
    titulo: 'La altura en cero',
    relato: `Una curva sigue $f(x)=${a}^{x}+${k}$.`,
    enunciado: '¿A qué altura corta el eje vertical? Calcula $f(0)$.',
    respuesta: { tipo: 'numero', campo: 'f(0)', valor: 1 + k },
    errores: [
      { valor: k, mensaje: `$${a}^{0}$ no es 0: es 1.` },
      { valor: a + k, mensaje: 'Eso es $f(1)$. En el eje vertical, $x=0$.' },
    ],
    pista: `¿Cuánto vale $${a}^{0}$?`,
    guia: [`$${a}^{0}=1$.`, `$f(0)=1+${k}$.`],
    explicacion: `$${a}^{0}=1$, entonces $f(0)=1+${k}=${1 + k}$.`,
  };
};

const leeRango: GeneradorPractica = (azar) => {
  const [a, k, s] = [azar(2, 6), azar(2, 9), azar(0, 1) ? '' : '-'];
  const signo = s ? '-' : '+';
  const opcion = (desde: string, y: string) => `Rango $${desde}$ · Asíntota $y=${y}$`;
  const otro = s ? '' : '-';
  return {
    titulo: 'Rango y asíntota',
    relato: `Observa la función $f(x)=${a}^{x}${signo}${k}$.`,
    enunciado: '¿Cuáles son su rango y su asíntota?',
    respuesta: {
      tipo: 'opciones',
      correcta: opcion(`(${s}${k},+\\infty)`, `${s}${k}`),
      otras: [
        opcion('(0,+\\infty)', '0'),
        opcion(`(${otro}${k},+\\infty)`, `${otro}${k}`),
        opcion(`(-\\infty,${s}${k})`, `${s}${k}`),
      ],
      mensajes: [
        `Eso sería sin el $${signo}${k}$, que mueve toda la curva.`,
        `Revisa el signo: $${signo}${k}$ ${s ? 'baja' : 'sube'} la curva.`,
        'La potencia siempre es positiva: la curva queda por encima de la asíntota.',
      ],
    },
    pista: `$${a}^{x}$ se acerca a 0. ¿A qué se acerca cuando ${s ? 'restas' : 'sumas'} ${k}?`,
    explicacion: `La asíntota pasa de $y=0$ a $y=${s}${k}$, y la curva queda por encima.`,
  };
};

const dominioRango: GeneradorPractica = (azar) => {
  const [a, k] = [azar(2, 6), azar(2, 9)];
  return {
    titulo: 'Dominio y rango',
    relato: `Analiza la función $f(x)=${a}^{-x}+${k}$.`,
    enunciado: '¿Cuáles son su dominio y su rango?',
    respuesta: {
      tipo: 'opciones',
      correcta: `Dominio $\\mathbb{R}$ · Rango $(${k},+\\infty)$`,
      otras: [
        `Dominio $(${k},+\\infty)$ · Rango $\\mathbb{R}$`,
        'Dominio $\\mathbb{R}$ · Rango $(0,+\\infty)$',
        `Dominio $\\mathbb{R}$ · Rango $(-\\infty,${k})$`,
      ],
      mensajes: [
        'Están al revés: el dominio son los valores de $x$.',
        `Falta considerar el $+${k}$, que sube la curva.`,
        'La potencia es siempre positiva: la curva queda por encima.',
      ],
    },
    pista: '¿Hay algún $x$ que no puedas usar? ¿Qué alturas salen?',
    explicacion: `Se puede usar cualquier $x$. Como $${a}^{-x}>0$, la función siempre es mayor que ${k}.`,
  };
};

const haciaDonde =
  (relato: string, letra: string, que: string): GeneradorPractica =>
  (azar) => {
    const [a, b, k] = [azar(10, 40, 5), azar(45, 60, 5), azar(1, 9)];
    return {
      titulo: 'Hacia dónde tiende',
      relato: `${relato} $${letra}(t)=${a}+${b}e^{-0.${k}t}$.`,
      enunciado: `¿Hacia qué valor tienden ${que} con el paso del tiempo?`,
      respuesta: { tipo: 'numero', campo: 'Valor', valor: a },
      errores: [
        { valor: b, mensaje: `$${b}$ es la parte que se pierde. Busca la que queda.` },
        { valor: a + b, mensaje: 'Ese es el valor al inicio, cuando $t=0$.' },
        { valor: 0, mensaje: `Solo la parte con $e$ se acerca a 0. El ${a} se queda.` },
      ],
      pista: `$e^{-0.${k}t}$ se acerca a 0. ¿Qué queda?`,
      guia: [`Con $t$ muy grande, $${b}e^{-0.${k}t}$ es casi 0.`, `Queda $${a}+0$.`],
      explicacion: `$${b}e^{-0.${k}t}$ se acerca a 0 y queda ${a}: la asíntota es $y=${a}$.`,
    };
  };

const alSegundo =
  (relato: string, letra: string, que: string, unidad: string): GeneradorPractica =>
  (azar) => {
    const [c, b] = [azar(20, 200, 20), azar(2, 5)];
    return {
      titulo: 'Evalúa el modelo',
      relato: `${relato} $${letra}(t)=${c}\\cdot${b}^{t}$, con $t$ en ${unidad}.`,
      enunciado: `¿Cuántas ${que} hay cuando $t=2$?`,
      respuesta: { tipo: 'numero', campo: 'Cantidad', valor: c * b * b },
      errores: [
        { valor: c * b * 2, mensaje: `$${b}^{2}$ es $${b}\\cdot${b}$, no $${b}\\cdot2$.` },
        {
          valor: (c * b) ** 2,
          mensaje: `Solo el ${b} está elevado. Primero la potencia y después multiplica por ${c}.`,
        },
        { valor: c * b, mensaje: 'Eso es para $t=1$.' },
      ],
      pista: 'Primero la potencia; después, la multiplicación.',
      guia: [`Potencia: $${b}^{2}=${b * b}$.`, `Multiplica: $${c}\\cdot${b * b}$.`],
      explicacion: `$${c}\\cdot${b}^{2}=${c}\\cdot${b * b}=${num(c * b * b)}$.`,
    };
  };

const expresion: GeneradorPractica = (azar) => {
  const [c, k, t] = [azar(30, 90, 5), azar(1, 4), azar(3, 9)];
  const e = ((k * t) / 10).toFixed(1);
  return {
    titulo: 'Reemplaza en el exponente',
    relato: `La cantidad de un fármaco, en mg, sigue $R(t)=${c}e^{-0.${k}t}$.`,
    enunciado: `¿Cuál es $R(${t})$?`,
    respuesta: {
      tipo: 'opciones',
      correcta: `$${c}e^{-${e}}$`,
      otras: [`$${c}\\cdot(-${e})\\cdot e$`, `$${c}e^{${e}}$`, `$-${c}e^{${e}}$`],
      mensajes: [
        'El exponente no es un factor. Además, un fármaco no puede ser negativo.',
        'Falta el signo del exponente: así el fármaco aumentaría.',
        'El signo menos es del exponente, no de toda la expresión.',
      ],
    },
    pista: `Multiplica $-0.${k}\\cdot${t}$ y deja el resultado arriba.`,
    explicacion: `El exponente es $-0.${k}\\cdot${t}=-${e}$. Queda $${c}e^{-${e}}$, un número positivo.`,
  };
};

const evalua: GeneradorPractica = (azar) => {
  const [c, k, t] = [azar(40, 90, 5), azar(1, 3), azar(3, 8)];
  const e = ((k * t) / 10).toFixed(1);
  const valor = c * Math.exp((-k * t) / 10);
  return {
    titulo: 'Cuánto queda',
    relato: `Un sedante sigue $R(t)=${c}e^{-0.${k}t}$, en mg, con $t$ en horas.`,
    enunciado: `¿Cuántos mg quedan a las ${t} horas? Usa 2 decimales.`,
    respuesta: { tipo: 'numero', campo: 'Cantidad (mg)', valor, decimales: 2 },
    errores: [
      { valor: c * Math.exp((k * t) / 10), mensaje: 'El exponente es negativo. El fármaco debe disminuir.' },
      {
        valor: c * Math.exp(-k / 10),
        mensaje: `Eso queda a la primera hora. Falta multiplicar por ${t} en el exponente.`,
      },
    ],
    pista: 'Calcula primero el exponente, con su signo.',
    guia: [`Exponente: $-0.${k}\\cdot${t}=-${e}$.`, `Con la tecla $e^{x}$: $${c}e^{-${e}}$.`],
    explicacion: `$${c}e^{-${e}}\\approx${valor.toFixed(2)}$ mg.`,
  };
};

/** Clave de reto → ejercicios de su mismo tipo. */
export const practicaReto: Readonly<Record<string, readonly GeneradorPractica[]>> = {
  multa: [cualCrece],
  olvido: [
    cuantoQueda('Un grupo recuerda cada vez menos una lista de palabras.', 'semana'),
    cuantoQueda('Un testigo pierde detalles de lo que vio.', 'semana'),
  ],
  'punto-comun': [enCero],
  'rango-abajo': [leeRango],
  'dominio-rango': [dominioRango],
  testigo: [
    haciaDonde('Los puntos de ansiedad de un grupo en terapia siguen', 'A', 'los puntos'),
    haciaDonde('Los casos pendientes de un juzgado siguen', 'C', 'los casos'),
  ],
  rumor: [
    alSegundo('Un rumor sobre una compañera se comparte. Las vistas siguen', 'V', 'vistas', 'horas'),
    alSegundo('Las firmas de una petición ciudadana siguen', 'F', 'firmas', 'días'),
  ],
  practicante: [expresion],
  peritaje: [evalua],
};
