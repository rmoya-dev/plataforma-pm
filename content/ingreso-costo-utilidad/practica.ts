import { num, soles } from '../formato.ts';
import type { GeneradorPractica } from '../tipos.ts';

// Mismos tipos de ejercicio que los retos, con números al azar. Pendiente de revisión de la responsable.

const escribeCosto: GeneradorPractica = (azar) => {
  const v = azar(20, 90, 5);
  const p = v + azar(10, 60, 5);
  const f = azar(500, 4000, 100);
  return {
    titulo: 'Escribe la función costo',
    relato: `Un centro cobra ${soles(p, 0)} por paciente. Gasta ${soles(v, 0)} en cada uno y ${soles(f, 0)} fijos al mes.`,
    enunciado: '¿Cuál es la función costo para $n$ pacientes?',
    respuesta: {
      tipo: 'opciones',
      correcta: `$C=${v}n+${num(f)}$`,
      otras: [`$C=${num(v + f)}n$`, `$C=${v}+${num(f)}n$`, `$C=${p}n-${num(f)}$`],
      mensajes: [
        `Así los ${soles(f, 0)} se pagan por cada paciente. Son un gasto del mes completo.`,
        `Están al revés: por cada paciente gasta ${soles(v, 0)}.`,
        'El precio es lo que cobra. Te piden lo que gasta.',
      ],
    },
    pista: '¿Cuánto gasta sin pacientes? ¿Y cuánto agrega cada uno?',
    explicacion: `Sin pacientes gasta ${soles(f, 0)}, y cada uno agrega ${soles(v, 0)}. El precio no es un gasto.`,
  };
};

const escribeUtilidad: GeneradorPractica = (azar) => {
  const v = azar(20, 90, 5);
  const m = azar(10, 60, 5);
  const f = azar(500, 4000, 100);
  return {
    titulo: 'Escribe la función utilidad',
    relato: `Un curso tiene ingreso $I=${v + m}n$ y costo $C=${v}n+${num(f)}$.`,
    enunciado: '¿Cuál es la función utilidad?',
    respuesta: {
      tipo: 'opciones',
      correcta: `$U=${m}n-${num(f)}$`,
      otras: [`$U=${m}n+${num(f)}$`, `$U=${2 * v + m}n-${num(f)}$`, `$U=${m}n$`],
      mensajes: [
        'Pruébala con 0 personas: daría ganancia. El costo fijo también se resta.',
        'El costo por persona se resta, no se suma.',
        'Falta restar el costo fijo.',
      ],
    },
    pista: 'Resta el costo completo. Escríbelo entre paréntesis.',
    explicacion: `$U=${v + m}n-(${v}n+${num(f)})=${m}n-${num(f)}$.`,
  };
};

const ganaOPierde: GeneradorPractica = (azar) => {
  const [m, v, cruce] = [azar(10, 50, 10), azar(10, 60, 10), azar(20, 50, 5)];
  const gana = azar(0, 1) === 1;
  const dif = azar(2, 9);
  const n = cruce + (gana ? dif : -dif);
  const [ingreso, costo] = [(m + v) * n, v * n + m * cruce];
  const [si, no] = [`Gana ${soles(m * dif, 0)}`, `Pierde ${soles(m * dif, 0)}`];
  return {
    titulo: '¿Gana o pierde?',
    relato: `Un taller cobra ${soles(m + v, 0)} por persona. Gasta ${soles(v, 0)} en cada una y ${soles(m * cruce, 0)} fijos. Asisten ${n}.`,
    enunciado: '¿Qué resultado tiene?',
    respuesta: {
      tipo: 'opciones',
      correcta: gana ? si : no,
      otras: [gana ? no : si, `Gana ${soles(ingreso, 0)}`, 'No gana ni pierde'],
      mensajes: [
        'Compara lo que entra con todo lo que se gasta. ¿Cuál es mayor?',
        'Eso es todo lo que entra. Falta restar los gastos.',
        'Eso pasa solo si lo que entra es igual a lo que se gasta. Calcula los dos.',
      ],
    },
    pista: 'Calcula por separado lo que entra y todo lo que se gasta.',
    explicacion: `Entran $${m + v}\\cdot${n}=${num(ingreso)}$ soles y se gastan $${v}\\cdot${n}+${num(m * cruce)}=${num(costo)}$.`,
  };
};

const niGanaNiPierde: GeneradorPractica = (azar) => {
  const [m, v, n] = [azar(10, 80, 5), azar(20, 90, 5), azar(12, 60)];
  return {
    titulo: 'Ni gana ni pierde',
    relato: `Un curso tiene ingreso $I=${m + v}n$ y costo $C=${v}n+${num(m * n)}$.`,
    enunciado: '¿Con cuántas personas no gana ni pierde?',
    respuesta: { tipo: 'numero', campo: 'Personas', valor: n },
    errores: [
      {
        valor: (m * n) / (m + v),
        mensaje: 'Dividiste entre lo que cobra. Una parte se va en el gasto de esa persona.',
      },
      { valor: (m * n) / (m + 2 * v), mensaje: 'El gasto por persona pasa restando al otro lado.' },
    ],
    pista: 'Iguala el ingreso y el costo.',
    guia: [`$${m + v}n=${v}n+${num(m * n)}$.`, `$${m}n=${num(m * n)}$.`, `Divide entre ${m}.`],
    explicacion: `$${m}n=${num(m * n)}$, entonces $n=${n}$ personas.`,
  };
};

const llegaGanancia: GeneradorPractica = (azar) => {
  const [m, cruce, extra] = [azar(20, 90, 10), azar(10, 50, 5), azar(5, 40, 5)];
  return {
    titulo: 'Llega a una ganancia',
    relato: `La utilidad de un taller es $U=${m}n-${num(m * cruce)}$. Quiere ganar ${soles(m * extra, 0)}.`,
    enunciado: '¿Cuántas personas necesita?',
    respuesta: { tipo: 'numero', campo: 'Personas', valor: cruce + extra },
    errores: [
      { valor: extra, mensaje: 'Falta cubrir también el gasto fijo.' },
      { valor: cruce, mensaje: 'Con esa cantidad no gana ni pierde.' },
    ],
    pista: 'Iguala la utilidad a la ganancia que quiere.',
    guia: [
      `$${m}n-${num(m * cruce)}=${num(m * extra)}$.`,
      `$${m}n=${num(m * (cruce + extra))}$.`,
      `Divide entre ${m}.`,
    ],
    explicacion: `$${m}n=${num(m * (cruce + extra))}$, entonces $n=${cruce + extra}$ personas.`,
  };
};

const precioLocal: GeneradorPractica = (azar) => {
  const [m, v, cupo] = [azar(10, 80, 10), azar(10, 60, 10), azar(10, 40, 5)];
  return {
    titulo: 'El precio para un local pequeño',
    relato: `En un local entran ${cupo} personas. El taller gasta ${soles(v, 0)} en cada una y ${soles(m * cupo, 0)} fijos.`,
    enunciado: 'Con el local lleno, ¿qué precio en soles hace que no gane ni pierda?',
    respuesta: { tipo: 'numero', campo: 'Precio en soles', valor: m + v },
    errores: [
      { valor: m, mensaje: 'Falta sumar lo que se gasta en cada persona.' },
      { valor: m - v, mensaje: 'Lo que se gasta en cada persona se suma al precio, no se resta.' },
    ],
    pista: 'Reparte el costo fijo entre las personas y suma lo que cuesta cada una.',
    guia: [
      `Lo fijo por persona: $\\dfrac{${num(m * cupo)}}{${cupo}}=${m}$ soles.`,
      `Suma lo que se gasta en cada una: $${m}+${v}$.`,
    ],
    explicacion: `Cada persona debe pagar $${m}+${v}=${m + v}$ soles.`,
  };
};

const cruceContratos: GeneradorPractica = (azar) => {
  const [dif, hora, x] = [azar(10, 50, 5), azar(20, 90, 10), azar(5, 30)];
  return {
    titulo: 'Dos contratos que cuestan lo mismo',
    relato: `Plan A: ${soles(dif * x, 0)} fijos más ${soles(hora, 0)} por hora. Plan B: ${soles(hora + dif, 0)} por hora, sin monto fijo.`,
    enunciado: '¿Con cuántas horas cuestan lo mismo?',
    respuesta: { tipo: 'numero', campo: 'Horas', valor: x },
    errores: [
      { valor: (dif * x) / hora, mensaje: 'Iguala los dos costos completos antes de dividir.' },
      { valor: (dif * x) / (hora + dif), mensaje: 'En el Plan A también se paga por hora: resta las dos tarifas.' },
    ],
    pista: 'Escribe el costo de cada plan e iguálalos.',
    guia: [`$${num(dif * x)}+${hora}x=${hora + dif}x$.`, `$${num(dif * x)}=${dif}x$.`, `Divide entre ${dif}.`],
    explicacion: `$x=\\dfrac{${num(dif * x)}}{${dif}}=${x}$ horas.`,
  };
};

const recomienda: GeneradorPractica = (azar) => {
  const [dif, hora, cruce] = [azar(10, 50, 10), azar(20, 90, 10), azar(10, 25)];
  const x = cruce + (azar(0, 1) === 1 ? 1 : -1) * azar(2, 8);
  const [a, b] = [dif * cruce + hora * x, (hora + dif) * x];
  const [planA, planB] = ['El Plan A', 'El Plan B'];
  return {
    titulo: 'Recomienda un contrato',
    relato: `Plan A: ${soles(dif * cruce, 0)} fijos más ${soles(hora, 0)} por hora. Plan B: ${soles(hora + dif, 0)} por hora, sin monto fijo. Un cliente necesita ${x} horas.`,
    enunciado: '¿Qué plan le conviene?',
    respuesta: {
      tipo: 'opciones',
      correcta: a < b ? planA : planB,
      otras: [a < b ? planB : planA, 'Cualquiera: cuestan lo mismo', 'No se puede saber con estos datos'],
      mensajes: [
        'Calcula lo que pagaría con cada plan y compara.',
        'Con esas horas los montos son distintos. Calcúlalos.',
        'Tienes las tarifas y las horas: puedes calcular los dos montos.',
      ],
    },
    pista: 'Calcula cuánto pagaría con cada plan.',
    explicacion: `Plan A: $${num(dif * cruce)}+${hora}\\cdot${x}=${num(a)}$ soles. Plan B: $${hora + dif}\\cdot${x}=${num(b)}$ soles.`,
  };
};

const ventasMeta: GeneradorPractica = (azar) => {
  const [m, v] = [azar(10, 60, 10), azar(10, 80, 10)];
  const [cruce, extra] = [azar(50, 200, 10), azar(20, 150, 10)];
  return {
    titulo: 'Ventas para una meta',
    relato: `Una asociación vende guías legales a ${soles(m + v, 0)}. Imprimir cada una cuesta ${soles(v, 0)} y los costos fijos son ${soles(m * cruce, 0)}. Quiere ganar ${soles(m * extra, 0)}.`,
    enunciado: '¿Cuántas guías debe vender?',
    respuesta: { tipo: 'numero', campo: 'Guías', valor: cruce + extra },
    errores: [
      { valor: extra, mensaje: 'Falta cubrir también los costos fijos.' },
      { valor: cruce, mensaje: 'Con esa cantidad no gana ni pierde.' },
      { valor: (m * (cruce + extra)) / (m + v), mensaje: 'Dividiste entre el precio. Usa lo que deja cada guía.' },
    ],
    pista: 'Debe cubrir los costos fijos y además la ganancia.',
    guia: [
      `Cada guía deja $${m + v}-${v}=${m}$ soles.`,
      `Debe cubrir $${num(m * cruce)}+${num(m * extra)}=${num(m * (cruce + extra))}$ soles.`,
      `Divide entre ${m}.`,
    ],
    explicacion: `$x=\\dfrac{${num(m * (cruce + extra))}}{${m}}=${cruce + extra}$ guías.`,
  };
};

const esVariable =
  (lugar: string, variable: string, fijos: readonly string[], razones: readonly string[]): GeneradorPractica =>
  (azar) => {
    const [pocos, muchos] = [azar(5, 20), azar(30, 60)];
    return {
      titulo: 'Encuentra el costo variable',
      relato: `${lugar} atendió a ${pocos} personas en enero y a ${muchos} en marzo.`,
      enunciado: '¿Qué gasto fue mayor en marzo solo porque llegaron más personas?',
      respuesta: { tipo: 'opciones', correcta: variable, otras: fijos, mensajes: razones },
      pista: 'Pregúntate: si llega una persona más, ¿este gasto aumenta?',
      explicacion: `Con ${muchos} personas se paga más veces que con ${pocos}: es un costo variable. Los otros se pagan igual.`,
    };
  };

const cuantoPierde: GeneradorPractica = (azar) => {
  const [m, v, cruce] = [azar(10, 30, 5), azar(10, 30, 5), azar(200, 600, 50)];
  const falta = azar(20, 100, 10);
  const x = cruce - falta;
  return {
    titulo: 'Cuánto se pierde',
    relato: `Una editorial vende un libro a ${soles(m + v, 0)}. Imprimir cada uno cuesta ${soles(v, 0)} y los costos fijos son ${soles(m * cruce, 0)}. Solo vendió ${x}.`,
    enunciado: '¿Cuántos soles perdió?',
    respuesta: { tipo: 'numero', campo: 'Pérdida en soles', valor: m * falta },
    errores: [
      { valor: m * x, mensaje: 'Eso dejaron los libros vendidos. Compáralo con los costos fijos.' },
      { valor: m * cruce, mensaje: 'Perdería todo eso si no hubiera vendido ninguno.' },
      { valor: (m + v) * falta, mensaje: 'Usa lo que deja cada libro, no el precio.' },
    ],
    pista: 'Calcula cuánto dejaron los libros vendidos y cuánto faltó para cubrir los costos fijos.',
    guia: [
      `Cada libro deja $${m + v}-${v}=${m}$ soles.`,
      `Los ${x} dejaron $${m}\\cdot${x}=${num(m * x)}$ soles.`,
      `Falta: $${num(m * cruce)}-${num(m * x)}$.`,
    ],
    explicacion: `$${num(m * cruce)}-${num(m * x)}=${num(m * falta)}$ soles de pérdida.`,
  };
};

/** Clave de reto → ejercicios de su mismo tipo. */
export const practicaReto: Readonly<Record<string, readonly GeneradorPractica[]>> = {
  costos: [
    esVariable(
      'Un consultorio psicológico',
      'Las hojas de evaluación de cada paciente',
      ['El alquiler del consultorio', 'El sueldo de la recepcionista', 'La licencia anual del programa de citas'],
      [
        'El alquiler del mes no cambia con el número de pacientes.',
        'Su sueldo del mes no cambia con el número de pacientes.',
        'La licencia se paga una vez al año, atienda a pocos o a muchos.',
      ],
    ),
    esVariable(
      'Un estudio jurídico',
      'Las copias de cada expediente',
      ['El internet del mes', 'El alquiler de la oficina', 'La cuota mensual de la base de datos legal'],
      [
        'El plan de internet cuesta lo mismo con pocos o con muchos clientes.',
        'El alquiler del mes no cambia con el número de clientes.',
        'La cuota es mensual y no depende de cuántos clientes lleguen.',
      ],
    ),
    esVariable(
      'Un centro de conciliación',
      'Las invitaciones notariales de cada caso',
      ['El sueldo mensual del conciliador', 'La vigilancia del local', 'El seguro anual del local'],
      [
        'Es un sueldo mensual: no depende de cuántos casos atienda.',
        'El local se vigila igual con pocos o con muchos casos.',
        'El seguro se paga una vez al año, haya pocos o muchos casos.',
      ],
    ),
  ],
  jardin: [escribeCosto],
  grafica: [ganaOPierde],
  equilibrio: [niGanaNiPierde],
  signo: [escribeUtilidad],
  meta: [llegaGanancia],
  contratos: [cruceContratos, recomienda],
  calzado: [ventasMeta, precioLocal],
  editorial: [cuantoPierde],
};
