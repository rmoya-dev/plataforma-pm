import { conSigno, num, soles } from '../formato.ts';
import type { GeneradorPractica } from '../tipos.ts';

// Mismos tipos de ejercicio que los retos, con números al azar. Pendiente de revisión de la responsable.

const verticeDeTabla: GeneradorPractica = (azar) => {
  const [h, k, sube] = [azar(3, 8), azar(1, 9), azar(0, 1)];
  const valor = (d: number) => k + (sube ? -1 : 1) * d * d + (sube ? 5 : 0);
  const centro = valor(0);
  return {
    titulo: 'Halla el vértice en los valores',
    relato: `Para $x=${h - 2},${h - 1},${h},${h + 1},${h + 2}$, una función cuadrática vale $${valor(2)},${valor(1)},${centro},${valor(1)},${valor(2)}$, en ese orden.`,
    enunciado: '¿Cuál es el vértice?',
    respuesta: {
      tipo: 'opciones',
      correcta: `$x=${h}$, con valor ${centro}`,
      otras: [
        `$x=${h - 1}$, con valor ${valor(1)}`,
        `$x=${h - 2}$, con valor ${valor(2)}`,
        `$x=${h + 1}$, con valor ${valor(1)}`,
      ],
      mensajes: [
        'Ese valor se repite al otro lado. El vértice queda en el centro.',
        'Ese es el primer punto de la lista. Busca el centro de la simetría.',
        'Ese valor se repite al otro lado. El vértice queda en el centro.',
      ],
    },
    pista: 'Los valores se repiten a ambos lados del vértice.',
    explicacion: `Los valores se repiten a ambos lados de $x=${h}$. Ahí está el ${sube ? 'más alto' : 'más bajo'}: ${centro}.`,
  };
};

const tipoDeVertice: GeneradorPractica = (azar) => {
  const [n, b, c] = [azar(2, 9), azar(2, 20), azar(1, 30)];
  const [negativo, menosB] = [azar(0, 1) === 1, azar(0, 1) === 1];
  const [max, min] = ['Un máximo, porque se abre hacia abajo', 'Un mínimo, porque se abre hacia arriba'];
  return {
    titulo: '¿Máximo o mínimo?',
    relato: `Mira la función $f(x)=${negativo ? '-' : ''}${n}x^{2}${menosB ? '-' : '+'}${b}x+${c}$.`,
    enunciado: '¿Qué tiene?',
    respuesta: {
      tipo: 'opciones',
      correcta: negativo ? max : min,
      otras: [negativo ? min : max, 'Un máximo y un mínimo a la vez', 'No se sabe sin graficarla'],
      mensajes: [
        'Mira solo el signo del número que acompaña a $x^{2}$.',
        'Una parábola tiene un solo vértice.',
        'El signo del número que acompaña a $x^{2}$ ya lo dice.',
      ],
    },
    pista: 'Fíjate en el número que acompaña a $x^{2}$.',
    explicacion: `$a=${negativo ? '-' : ''}${n}$ es ${negativo ? 'negativo: se abre hacia abajo y tiene un máximo' : 'positivo: se abre hacia arriba y tiene un mínimo'}.`,
  };
};

const verticeDeForma: GeneradorPractica = (azar) => {
  const h = (azar(0, 1) ? 1 : -1) * azar(1, 4);
  const k = (azar(0, 1) ? 1 : -1) * azar(5, 9);
  return {
    titulo: 'Léelo en la fórmula',
    relato: `Un modelo está escrito así: $f(x)=(x${conSigno(-h)})^{2}${conSigno(k)}$.`,
    enunciado: '¿Cuál es su vértice?',
    respuesta: {
      tipo: 'opciones',
      correcta: `$(${h},${k})$`,
      otras: [`$(${-h},${k})$`, `$(${h},${-k})$`, `$(${k},${h})$`],
      mensajes: [
        'Dentro del paréntesis el signo se ve al revés: ¿qué valor hace cero el cuadrado?',
        'El número de afuera conserva su signo.',
        'Los números están intercambiados: primero va el valor de $x$.',
      ],
    },
    pista: '¿Qué valor de $x$ hace que el cuadrado valga 0?',
    explicacion: `Con $x=${h}$ el cuadrado vale 0 y queda ${k}. El vértice es $(${h},${k})$.`,
  };
};

const dondeMaximo =
  (relato: (f: string) => string, pregunta: string, campo: string): GeneradorPractica =>
  (azar) => {
    const [h, c] = [azar(2, 9), azar(2, 30)];
    const b = 2 * h;
    return {
      titulo: 'Halla dónde ocurre el máximo',
      relato: relato(`$f(x)=-x^{2}+${b}x+${c}$`),
      enunciado: pregunta,
      respuesta: { tipo: 'numero', campo, valor: h },
      errores: [
        { valor: -h, mensaje: 'Hay dos signos menos: el resultado es positivo.' },
        { valor: b, mensaje: 'Falta dividir entre el doble de $a$.' },
        { valor: h * h + c, mensaje: 'Ese es el valor máximo. Te piden con qué valor de $x$ ocurre.' },
      ],
      pista: `Usa $h=-\\dfrac{b}{2a}$ con $a=-1$ y $b=${b}$.`,
      guia: [`$h=-\\dfrac{${b}}{2\\cdot(-1)}$.`, `$h=-\\dfrac{${b}}{-2}$.`],
      explicacion: `$h=${h}$. Ahí la función vale $f(${h})=${h * h + c}$.`,
    };
  };

const costoMinimo: GeneradorPractica = (azar) => {
  const [a, h, k] = [azar(2, 5), azar(2, 6), azar(5, 40)];
  const [b, c] = [2 * a * h, a * h * h + k];
  return {
    titulo: 'Halla el costo mínimo',
    relato: `El costo de un servicio, en soles, es $f(x)=${a}x^{2}-${b}x+${c}$. Ocurre su mínimo con $x=${h}$ horas.`,
    enunciado: '¿Cuál es el costo mínimo, en soles?',
    respuesta: { tipo: 'numero', campo: 'Costo mínimo en soles', valor: k },
    errores: [
      { valor: c, mensaje: `Ese es el costo con $x=0$. Reemplaza $x=${h}$.` },
      { valor: h, mensaje: 'Esas son las horas. Te piden el costo.' },
      { valor: a * h * h + b * h + c, mensaje: `Revisa el signo de $${b}x$: se resta.` },
    ],
    pista: `Escribe ${h} en lugar de $x$. Primero el cuadrado.`,
    guia: [`$f(${h})=${a}\\cdot${h * h}-${b}\\cdot${h}+${c}$.`, `$f(${h})=${a * h * h}-${b * h}+${c}$.`],
    explicacion: `$f(${h})=${a * h * h}-${b * h}+${c}=${k}$ soles.`,
  };
};

const verticeCompleto: GeneradorPractica = (azar) => {
  const [h, k] = [azar(2, 6), azar(-9, -1)];
  const c = h * h + k;
  const [b, corte] = [2 * h, c === 0 ? 1 : c];
  const y = h * h - b * h + corte;
  return {
    titulo: 'Corrige el vértice',
    relato: `Para $f(x)=x^{2}-${b}x${conSigno(corte)}$, alguien dice que el vértice es $(-${h},${corte})$.`,
    enunciado: '¿Cuál es el vértice correcto?',
    respuesta: {
      tipo: 'opciones',
      correcta: `$(${h},${y})$`,
      otras: [`$(${h},${corte})$`, `$(-${h},${y})$`, `$(${b},${corte})$`],
      mensajes: [
        `${corte} es la altura con $x=0$. Calcula $f(${h})$.`,
        `Revisa el signo: $h=-\\dfrac{-${b}}{2}$.`,
        `Falta dividir entre 2: $h=\\dfrac{${b}}{2}$.`,
      ],
    },
    pista: 'Halla primero $h$ y después reemplaza ese valor en la función.',
    explicacion: `$h=\\dfrac{${b}}{2}=${h}$ y $f(${h})=${h * h}-${b * h}${conSigno(corte)}=${y}$.`,
  };
};

const interpreta =
  (relato: string, entrada: string, salida: string): GeneradorPractica =>
  (azar) => {
    const [h, k] = [azar(3, 9), azar(20, 60, 5)];
    return {
      titulo: 'Di qué significa el vértice',
      relato: `${relato} El modelo es una parábola que se abre hacia abajo, con vértice $(${h},${k})$.`,
      enunciado: '¿Qué significa ese punto?',
      respuesta: {
        tipo: 'opciones',
        correcta: `Con ${h} ${entrada} se llega al máximo: ${k} ${salida}`,
        otras: [
          `Con ${k} ${entrada} se llega al máximo: ${h} ${salida}`,
          `Con ${h} ${entrada} se llega al mínimo: ${k} ${salida}`,
          `Con ${h} ${entrada} se obtiene lo mismo que con ninguna: ${k} ${salida}`,
        ],
        mensajes: [
          'Los números están intercambiados. El primero es el valor de $x$.',
          'Se abre hacia abajo: ese punto es el más alto.',
          'El vértice es el único punto con ese valor: no se repite.',
        ],
      },
      pista: 'El primer número es el valor de $x$. ¿Qué mide $x$?',
      explicacion: `$x=${h}$ y el resultado es ${k}, el más alto porque la curva se abre hacia abajo.`,
    };
  };

const despuesDelMaximo: GeneradorPractica = (azar) => {
  const [h, c, d] = [azar(2, 6), azar(3, 15), azar(1, 2)];
  const b = 2 * h;
  const x = h + d;
  const y = -x * x + b * x + c;
  return {
    titulo: 'Después del máximo',
    relato: `Un modelo de clase mide el bienestar con $f(x)=-x^{2}+${b}x+${c}$ puntos, para $x$ sesiones. El máximo está en $x=${h}$.`,
    enunciado: `¿Cuántos puntos da el modelo con ${x} sesiones?`,
    respuesta: { tipo: 'numero', campo: 'Puntos', valor: y },
    errores: [
      { valor: h * h + c, mensaje: `Ese es el máximo, con ${h} sesiones. Reemplaza ${x}.` },
      { valor: x * x + b * x + c, mensaje: 'Primero se eleva al cuadrado y después se pone el signo menos.' },
      { valor: -x * x + b * x, mensaje: `Falta sumar ${c}.` },
    ],
    pista: `Escribe ${x} en lugar de $x$.`,
    guia: [`$f(${x})=-(${x})^{2}+${b}\\cdot${x}+${c}$.`, `$f(${x})=-${x * x}+${b * x}+${c}$.`],
    explicacion: `$-${x * x}+${b * x}+${c}=${y}$, menos que el máximo de ${h * h + c}.`,
  };
};

const mejorPrecio =
  (servicio: string): GeneradorPractica =>
  (azar) => {
    const [h, p] = [azar(2, 5), azar(3, 8)];
    // Precio 10p, clientes 10(p + 2h), y por cada aumento de 10 se pierden 10.
    const clientes = 10 * (p + 2 * h);
    return {
      titulo: 'El precio que más ingresa',
      relato: `${servicio} cuesta ${soles(10 * p, 0)} y van ${clientes} personas. Por cada aumento de S/\u00a010 dejan de ir 10. Con $x$ aumentos, el ingreso es $I(x)=-100x^{2}+${num(200 * h)}x+${num(100 * p * (p + 2 * h))}$.`,
      enunciado: '¿Qué precio en soles da el ingreso máximo?',
      respuesta: { tipo: 'numero', campo: 'Precio en soles', valor: 10 * (p + h) },
      errores: [
        { valor: h, mensaje: 'Ese es el número de aumentos. Falta calcular el precio.' },
        { valor: 10 * h, mensaje: 'Eso es lo que sube. Súmalo al precio inicial.' },
        { valor: 10 * p + h, mensaje: 'Cada aumento es de 10 soles, no de 1.' },
      ],
      pista: 'Halla primero cuántos aumentos dan el máximo.',
      guia: [
        `$h=-\\dfrac{${num(200 * h)}}{2\\cdot(-100)}=${h}$ aumentos.`,
        `El precio sube $10\\cdot${h}=${10 * h}$ soles.`,
        `Súmalo a ${10 * p}.`,
      ],
      explicacion: `Con ${h} aumentos el precio es $${10 * p}+${10 * h}=${10 * (p + h)}$ soles.`,
    };
  };

/** Clave de reto → ejercicios de su mismo tipo. */
export const practicaReto: Readonly<Record<string, readonly GeneradorPractica[]>> = {
  tabla: [verticeDeTabla],
  signo: [tipoDeVertice],
  forma: [verticeDeForma],
  estudio: [
    dondeMaximo(
      (f) => `Una fiscalía registra las denuncias que resuelve al día con $x$ asistentes: ${f}.`,
      '¿Con cuántos asistentes resuelve más?',
      'Asistentes',
    ),
    dondeMaximo(
      (f) => `Un centro mide la atención de un grupo, en puntos, a los $x$ minutos: ${f}.`,
      '¿A los cuántos minutos la atención es máxima?',
      'Minutos',
    ),
    dondeMaximo(
      (f) => `Una consultora mide su ganancia, en cientos de soles, según el precio $x$: ${f}.`,
      '¿Con qué valor de $x$ gana más?',
      'Valor de x',
    ),
  ],
  defensoria: [costoMinimo],
  error: [verticeCompleto],
  memoria: [
    interpreta('Un test mide los aciertos según las horas de estudio.', 'horas', 'aciertos'),
    interpreta('Un estudio jurídico mide los acuerdos logrados según el número de reuniones.', 'reuniones', 'acuerdos'),
    interpreta('Una clínica mide el puntaje de calma según las semanas de práctica.', 'semanas', 'puntos'),
  ],
  terapia: [despuesDelMaximo],
  renta: [
    mejorPrecio('Un taller de oratoria'),
    mejorPrecio('Una charla de crianza'),
    mejorPrecio('Un curso de conciliación'),
  ],
};
