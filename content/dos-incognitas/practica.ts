import { num, numero, soles } from '../formato.ts';
import type { GeneradorPractica } from '../tipos.ts';

// Mismos tipos de ejercicio que los retos, con números al azar. Pendiente de revisión de la responsable.

const VECES: Readonly<Record<number, string>> = { 2: 'doble', 3: 'triple', 4: 'cuádruple' };

const tantasVeces =
  (quien: string, uno: string, dos: string): GeneradorPractica =>
  (azar) => {
    const [k, total] = [azar(2, 4), azar(20, 60, 5)];
    return {
      titulo: 'Escribe la comparación',
      relato: `${quien} suma ${total} entre ${uno} ($x$) y ${dos} ($y$). Hay el ${VECES[k] ?? ''} de ${uno} que de ${dos}.`,
      enunciado: '¿Qué ecuación expresa la comparación?',
      respuesta: {
        tipo: 'opciones',
        correcta: `$x=${k}y$`,
        otras: [`$y=${k}x$`, `$x=y+${k}$`, `$${k}x+y=${total}$`],
        mensajes: [
          `Prueba con $x=1$: habría ${k} de ${dos}. ¿Cuál debía ser mayor?`,
          `«${VECES[k] ?? ''}» multiplica, no suma.`,
          'Mezclaste la comparación con el total. Son dos ecuaciones distintas.',
        ],
      },
      pista: '¿Cuál de las dos cantidades es mayor? Prueba con números.',
      explicacion: `Si $y=2$, entonces $x=${2 * k}$: $x=${k}y$.`,
    };
  };

const eligeSistema =
  (relato: string, uno: string, dos: string): GeneradorPractica =>
  (azar) => {
    const [p, q] = [azar(5, 20, 5), azar(25, 50, 5)];
    const y = azar(10, 50);
    const x = y + azar(3, 20);
    const [n, t] = [x + y, p * x + q * y];
    return {
      titulo: 'Elige el sistema',
      relato: `${relato} ${n} personas: ${uno} ($x$) a ${soles(p, 0)} y ${dos} ($y$) a ${soles(q, 0)}. Se recaudó ${soles(t, 0)}.`,
      enunciado: '¿Qué sistema representa el problema?',
      respuesta: {
        tipo: 'opciones',
        correcta: `$x+y=${n}$, $\\;${p}x+${q}y=${num(t)}$`,
        otras: [
          `$x+y=${num(t)}$, $\\;${p}x+${q}y=${n}$`,
          `$x+y=${n}$, $\\;${q}x+${p}y=${num(t)}$`,
          `$x+y=${n}$, $\\;${p + q}(x+y)=${num(t)}$`,
        ],
        mensajes: [
          'Los totales están intercambiados: una ecuación cuenta personas y la otra, soles.',
          'Los precios están intercambiados. Mira cuál corresponde a $x$.',
          'Cada grupo paga su propio precio: no se suman los precios.',
        ],
      },
      pista: 'Una condición cuenta personas y la otra cuenta dinero.',
      explicacion: `Personas: $x+y=${n}$. Dinero: cada $x$ aporta ${p} soles y cada $y$, ${q}.`,
    };
  };

const traduce: GeneradorPractica = (azar) => {
  const [k, d, mas] = [azar(2, 4), azar(5, 30, 5), azar(0, 1)];
  const [signo, otro] = mas ? ['+', '-'] : ['-', '+'];
  return {
    titulo: 'Traduce la frase',
    relato: `En un registro, $x$ son las llamadas de hoy e $y$, las de ayer. Hoy hubo ${d} ${mas ? 'más' : 'menos'} que el ${VECES[k] ?? ''} de ayer.`,
    enunciado: '¿Qué ecuación corresponde?',
    respuesta: {
      tipo: 'opciones',
      correcta: `$x=${k}y${signo}${d}$`,
      otras: [`$x=${k}y${otro}${d}$`, `$y=${k}x${signo}${d}$`, `$x=${k}(y${signo}${d})$`],
      mensajes: [
        `La frase dice «${mas ? 'más' : 'menos'}»: revisa el signo.`,
        'Intercambiaste hoy y ayer. El doble, triple o cuádruple es de lo de ayer.',
        `Primero se multiplica lo de ayer y después se ${mas ? 'suma' : 'resta'}: el paréntesis cambia el resultado.`,
      ],
    },
    pista: `Escribe primero «el ${VECES[k] ?? ''} de ayer».`,
    explicacion: `El ${VECES[k] ?? ''} de ayer es $${k}y$. ${d} ${mas ? 'más' : 'menos'}: $${k}y${signo}${d}$.`,
  };
};

const reparte =
  (quien: string, uno: string, dos: string): GeneradorPractica =>
  (azar) => {
    const [k, y] = [azar(2, 4), azar(3, 12)];
    const total = (k + 1) * y;
    return {
      titulo: 'Reparte el tiempo',
      relato: `${quien} trabaja ${total} horas. Dedica a ${uno} el ${VECES[k] ?? ''} de horas que a ${dos}.`,
      enunciado: `¿Cuántas horas dedica a ${dos}?`,
      respuesta: { tipo: 'numero', campo: 'Horas', valor: y },
      errores: [
        { valor: k * y, mensaje: `Esas son las horas de ${uno}. Te piden las de ${dos}.` },
        { valor: total / k, mensaje: `Son ${k} partes de ${uno} más 1 parte de ${dos}: en total, ${k + 1}.` },
        { valor: total / 2, mensaje: 'Eso sería repartir en partes iguales.' },
      ],
      pista: `Si $y$ son las horas de ${dos}, las de ${uno} son $${k}y$.`,
      guia: [`$${k}y+y=${total}$.`, `$${k + 1}y=${total}$.`],
      explicacion: `$${k + 1}y=${total}$, entonces $y=${y}$ horas. A ${uno} le dedica ${k * y}.`,
    };
  };

const dosPrecios =
  (
    titulo: string,
    vende: string,
    que: string,
    uno: string,
    dos: string,
    precios: readonly [number, number, number, number, number],
  ): GeneradorPractica =>
  (azar) => {
    const [pMin, pMax, difMin, difMax, paso] = precios;
    const p = azar(pMin, pMax, paso);
    const dif = azar(difMin, difMax, paso);
    const q = p + dif;
    const [x, y] = [azar(6, 40), azar(4, 30)];
    const [n, t] = [x + y, p * x + q * y];
    return {
      titulo,
      relato: `${vende} ${n} ${que}: ${uno} a ${soles(p, 0)} y ${dos} a ${soles(q, 0)}. Ingresaron ${soles(t, 0)}.`,
      enunciado: `¿Cuántos fueron de ${dos}?`,
      respuesta: { tipo: 'numero', campo: `Cantidad de ${dos}`, valor: y },
      errores: [
        { valor: x, mensaje: `Esos son los de ${uno}. Te piden los de ${dos}.` },
        { valor: t / (p + q), mensaje: 'No se suman los precios: cada grupo tiene su propia cantidad.' },
        { valor: t / q, mensaje: `Así supones que todos fueron de ${dos}.` },
      ],
      pista: `Si $y$ son los de ${dos}, los de ${uno} son $${n}-y$.`,
      guia: [
        `$${num(p)}(${n}-y)+${num(q)}y=${num(t)}$.`,
        `$${num(p * n)}+${num(dif)}y=${num(t)}$.`,
        `$${num(dif)}y=${num(dif * y)}$.`,
      ],
      explicacion: `$y=${y}$ de ${dos} y $${n}-${y}=${x}$ de ${uno}.`,
    };
  };

const interpreta =
  (relato: string, uno: string, dos: string, unidad: string): GeneradorPractica =>
  (azar) => {
    const [x, y] = [azar(2, 9), azar(10, 18)];
    return {
      titulo: 'Di qué significa el par',
      relato: `${relato} La solución del sistema es $(${x},${y})$.`,
      enunciado: '¿Qué significa?',
      respuesta: {
        tipo: 'opciones',
        correcta: `${x} ${uno} y ${y} ${dos}`,
        otras: [
          `${y} ${uno} y ${x} ${dos}`,
          `${x + y} ${uno} y ${x + y} ${dos}`,
          `${x} ${unidad} de lo primero y ${y} ${unidad} de lo segundo`,
        ],
        mensajes: [
          'Los números están intercambiados: el primero es $x$.',
          'Esa es la suma de los dos. Cada letra cuenta lo suyo.',
          'Esa no es la unidad: vuelve a leer qué cuentan $x$ e $y$.',
        ],
      },
      pista: 'El primer número es $x$. ¿Qué cuenta $x$?',
      explicacion: `$x=${x}$ y $y=${y}$: ${x} ${uno} y ${y} ${dos}.`,
    };
  };

const parteApura: GeneradorPractica = (azar) => {
  const [n, p] = [azar(10, 60, 10), azar(10, 90, 10)];
  return {
    titulo: 'Halla la parte pura',
    relato: `Un laboratorio necesita ${n} litros de alcohol al ${p}\u00a0%.`,
    enunciado: '¿Cuántos litros de alcohol puro habrá en la mezcla?',
    respuesta: { tipo: 'numero', campo: 'Litros de alcohol puro', valor: (n * p) / 100 },
    errores: [
      { valor: n * p, mensaje: 'Falta pasar el porcentaje a decimal: divide entre 100.' },
      { valor: n - (n * p) / 100, mensaje: 'Eso es lo que no es alcohol.' },
      { valor: p / 100, mensaje: 'Esa es la concentración. Falta multiplicarla por los litros.' },
    ],
    pista: 'Escribe el porcentaje en decimal y multiplica por los litros.',
    guia: [`${p}\u00a0% es $${p / 100}$.`, `$${p / 100}\\cdot${n}$.`],
    explicacion: `$${p / 100}\\cdot${n}=${(n * p) / 100}$ litros.`,
  };
};

const mezclaDos: GeneradorPractica = (azar) => {
  // a % y b % dan c %: las cantidades salen en la proporción (b − c) : (c − a).
  const [a, u, v, k] = [azar(5, 20, 5), azar(1, 3), azar(1, 3), azar(2, 6)];
  const [c, b] = [a + 5 * u, a + 5 * u + 5 * v];
  const [x, y] = [v * k, u * k];
  const n = x + y;
  const m = 100 * n;
  return {
    titulo: 'Prepara la mezcla',
    relato: `Para una prueba se mezclan una solución al ${a}\u00a0% y otra al ${b}\u00a0%. Se quiere obtener ${numero(m)} mililitros al ${c}\u00a0%.`,
    enunciado: `¿Cuántos mililitros de la solución al ${b}\u00a0% se usan?`,
    respuesta: { tipo: 'numero', campo: 'Mililitros', valor: 100 * y },
    errores: [
      { valor: 100 * x, mensaje: `Esa es la cantidad de la solución al ${a}\u00a0%.` },
      { valor: m / 2, mensaje: 'Mitad y mitad daría el promedio de los dos porcentajes.' },
      { valor: (m * c) / 100, mensaje: 'Esa es la cantidad de sustancia pura al final.' },
    ],
    pista: `Si $y$ es lo que se usa al ${b}\u00a0%, de la otra se usa $${num(m)}-y$.`,
    guia: [
      `Pura al final: $${c / 100}\\cdot${num(m)}=${num((m * c) / 100)}$.`,
      `$${a / 100}(${num(m)}-y)+${b / 100}y=${num((m * c) / 100)}$.`,
      `$${num(b - a) === '0' ? '' : (b - a) / 100}y=${num((m * (c - a)) / 100)}$.`,
    ],
    explicacion: `$y=${num(100 * y)}$ mililitros al ${b}\u00a0% y ${numero(100 * x)} al ${a}\u00a0%.`,
  };
};

const edades =
  (mayor: string, menor: string): GeneradorPractica =>
  (azar) => {
    const [h, t] = [azar(4, 14), azar(2, 10)];
    const p = 2 * (h + t) - t;
    return {
      titulo: 'Halla la edad',
      relato: `Las edades de ${mayor} y ${menor} suman ${p + h} años. Dentro de ${t} años, ${mayor} tendrá el doble de la edad de ${menor}.`,
      enunciado: `¿Cuántos años tiene hoy ${menor}?`,
      respuesta: { tipo: 'numero', campo: 'Edad en años', valor: h },
      errores: [
        { valor: p, mensaje: `Esa es la edad de ${mayor}.` },
        { valor: h + t, mensaje: `Esa es la edad que tendrá dentro de ${t} años.` },
        { valor: (p + h) / 3, mensaje: 'El doble se cumple en el futuro, no hoy.' },
      ],
      pista: `Los ${t} años pasan para las dos personas.`,
      guia: [
        `Si $h$ es la edad menor: $${p + h}-h+${t}=2(h+${t})$.`,
        `$${p + h + t}-h=2h+${2 * t}$.`,
        `$3h=${p + h - t}$.`,
      ],
      explicacion: `$h=${h}$ años. Dentro de ${t} tendrán ${h + t} y ${p + t}: el doble.`,
    };
  };

/** Clave de reto → ejercicios de su mismo tipo. */
export const practicaReto: Readonly<Record<string, readonly GeneradorPractica[]>> = {
  triple: [
    tantasVeces('Un juzgado', 'casos civiles', 'casos penales'),
    tantasVeces('Un consultorio', 'pacientes adultos', 'pacientes adolescentes'),
    tantasVeces('Una biblioteca', 'libros de Derecho', 'libros de Psicología'),
  ],
  entradas: [
    eligeSistema('A un congreso de Derecho asisten', 'estudiantes', 'profesionales'),
    eligeSistema('En un taller de manejo del estrés hay', 'alumnos', 'visitantes'),
    eligeSistema('A una charla sobre crianza llegan', 'socios', 'no socios'),
  ],
  frases: [traduce],
  horas: [
    reparte('Un practicante', 'entrevistas', 'informes'),
    reparte('Una conciliadora', 'audiencias', 'actas'),
    reparte('Un estudiante', 'lectura', 'ejercicios'),
  ],
  feria: [
    dosPrecios('Cuenta por tipo de entrada', 'Se vendieron', 'boletos', 'platea', 'palco', [10, 20, 5, 15, 5]),
    dosPrecios('Cuenta por tipo de entrada', 'Un museo vendió', 'boletos', 'escolares', 'adultos', [4, 8, 4, 8, 2]),
    dosPrecios(
      'Cuenta por tipo de entrada',
      'En una función benéfica se vendieron',
      'pases',
      'general',
      'preferencia',
      [15, 30, 10, 20, 5],
    ),
  ],
  dieta: [
    interpreta(
      'En un centro, $x$ son las terapias grupales de la semana e $y$, las terapias individuales. Cada una dura 1 hora.',
      'terapias grupales',
      'terapias individuales',
      'horas',
    ),
    interpreta(
      'En una notaría, $x$ son las escrituras del día e $y$, las cartas notariales. Cada una se cobra en soles.',
      'escrituras',
      'cartas notariales',
      'soles',
    ),
    interpreta(
      'En un estudio de memoria, $x$ son las listas cortas e $y$, las listas largas. Cada una tiene varias palabras.',
      'listas cortas',
      'listas largas',
      'palabras',
    ),
  ],
  mezcla: [parteApura, mezclaDos],
  edades: [edades('una madre', 'su hija'), edades('un tutor', 'su sobrino'), edades('un padre', 'su hijo')],
  paquetes: [
    dosPrecios(
      'Cuenta por tipo de servicio',
      'Un estudio jurídico vendió',
      'servicios',
      'asesoría',
      'defensa',
      [300, 600, 200, 600, 100],
    ),
    dosPrecios(
      'Cuenta por tipo de servicio',
      'Una clínica vendió',
      'planes',
      'control',
      'tratamiento',
      [150, 300, 100, 300, 50],
    ),
    dosPrecios(
      'Cuenta por tipo de servicio',
      'Una consultora vendió',
      'cursos',
      'nivel inicial',
      'nivel avanzado',
      [200, 400, 100, 400, 100],
    ),
  ],
};
