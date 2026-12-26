import type { Tema } from './temas.ts';

export type CarreraEjercicio = 'derecho' | 'psicologia';
export type Dificultad = 'basico' | 'intermedio' | 'avanzado' | 'reto';

export const NOMBRE_DIFICULTAD: Record<Dificultad, string> = {
  basico: 'Básico',
  intermedio: 'Intermedio',
  avanzado: 'Avanzado',
  reto: 'Reto',
};

/** Respuesta de referencia para calificar. El estudiante nunca la recibe. */
export interface Clave {
  datos: string;
  variables: string;
  resolucion: string;
  interpretacion: string;
}

export const NOMBRE_CLAVE: Record<keyof Clave, string> = {
  datos: 'Datos',
  variables: 'Variables',
  resolucion: 'Ecuación y resolución',
  interpretacion: 'Interpretación',
};

export interface ContenidoEjercicio {
  tema: number;
  /** Vacío: para ambas carreras. */
  carrera: CarreraEjercicio | null;
  dificultad: Dificultad;
  titulo: string;
  referencia: string;
  enunciado: string;
  preguntas: string[];
  clave: Clave;
}

export interface Ejercicio extends ContenidoEjercicio {
  id: string;
  /** Vacío: banco base. */
  docente_id: string | null;
  /** Ejercicio del banco base que esta versión sustituye. */
  reemplaza: string | null;
}

export const CLAVE_VACIA: Clave = { datos: '', variables: '', resolucion: '', interpretacion: '' };

export function nombreCarreraEjercicio(c: CarreraEjercicio | null): string {
  return c === 'derecho' ? 'Derecho' : c === 'psicologia' ? 'Psicología' : 'Ambas carreras';
}

/** Lo que verían las secciones del docente (visibles) y lo que ocultó. Los originales reemplazados no se listan. */
export function separarBanco(
  todos: readonly Ejercicio[],
  ocultos: ReadonlySet<string>,
): { visibles: Ejercicio[]; ocultos: Ejercicio[] } {
  const reemplazados = new Set(todos.map((e) => e.reemplaza).filter((id) => id !== null));
  const vigentes = todos
    .filter((e) => !reemplazados.has(e.id))
    .sort((a, b) => a.tema - b.tema || a.titulo.localeCompare(b.titulo, 'es'));
  return {
    visibles: vigentes.filter((e) => !ocultos.has(e.id)),
    ocultos: vigentes.filter((e) => ocultos.has(e.id)),
  };
}

/** `propio`: lo agregó el docente. `version`: su cambio a uno del banco base. */
export type Origen = 'base' | 'propio' | 'version';

export const NOMBRE_ORIGEN: Record<Origen, string> = {
  base: 'Banco base',
  propio: 'Tuyo',
  version: 'Tu versión',
};

export function origenDe(e: Ejercicio): Origen {
  if (e.docente_id === null) return 'base';
  return e.reemplaza ? 'version' : 'propio';
}

/** Lo que el docente debe saber antes de borrar. `entregas`: las que puede ver de ese ejercicio. */
export function avisoDeEliminar(e: Ejercicio, entregas: number): string {
  const partes = [`Vas a eliminar «${e.titulo}» y su clave de respuestas. No se puede deshacer.`];
  if (e.docente_id === null) partes.push('Es del banco base: desaparecerá para todos los docentes.');
  if (entregas > 0)
    partes.push(
      `Ya tiene ${entregas === 1 ? '1 entrega, que se conserva' : `${entregas} entregas, que se conservan`} con su nota, pero calificarás sin la clave. Si solo quieres retirarlo, usa «Ocultar».`,
    );
  return [...partes, '¿Eliminar?'].join('\n\n');
}

/** Antes de borrar varios. `excluidos`: los elegidos que no se pueden borrar así. */
export function avisoDeEliminarVarios(cuantos: number, conEntregas: number, excluidos: number): string {
  const partes = [
    `Vas a eliminar ${cuantos === 1 ? '1 ejercicio tuyo' : `${cuantos} ejercicios tuyos`} con su clave de respuestas. No se puede deshacer.`,
  ];
  if (conEntregas > 0)
    partes.push(
      `${conEntregas === 1 ? '1 ya tiene' : `${conEntregas} ya tienen`} entregas: se conservan con su nota, pero calificarás sin la clave.`,
    );
  if (excluidos > 0)
    partes.push(
      `${excluidos === 1 ? '1 no se eliminará' : `${excluidos} no se eliminarán`} porque no los agregaste tú.`,
    );
  return [...partes, '¿Eliminar?'].join('\n\n');
}

const PARECIDO_MINIMO = 0.85;

function palabrasDe(e: ContenidoEjercicio): Set<string> {
  return new Set(normalizar(e.enunciado).match(/[\p{L}\p{N}]+/gu) ?? []);
}

/**
 * Para cada ejercicio nuevo, el título de otro casi igual, del banco o de los nuevos anteriores.
 * Es solo un aviso: una variante con otros datos también se parece.
 */
export function buscarRepetidos(
  nuevos: readonly ContenidoEjercicio[],
  existentes: readonly ContenidoEjercicio[],
): (string | null)[] {
  const vistos = existentes.map((e) => ({ titulo: e.titulo, clave: normalizar(e.titulo), palabras: palabrasDe(e) }));
  return nuevos.map((e) => {
    const clave = normalizar(e.titulo);
    const palabras = palabrasDe(e);
    const igual = vistos.find((v) => {
      if (clave && v.clave === clave) return true;
      const menor = Math.min(v.palabras.size, palabras.size);
      const mayor = Math.max(v.palabras.size, palabras.size);
      if (menor === 0 || menor / mayor < PARECIDO_MINIMO) return false;
      let comunes = 0;
      for (const p of palabras) if (v.palabras.has(p)) comunes++;
      return comunes / (v.palabras.size + palabras.size - comunes) >= PARECIDO_MINIMO;
    });
    vistos.push({ titulo: e.titulo, clave, palabras });
    return igual ? igual.titulo || 'Sin título' : null;
  });
}

/** Busca todas las palabras, sin importar tildes ni mayúsculas, en lo que lee el estudiante. */
export function coincideBusqueda(e: ContenidoEjercicio, busqueda: string): boolean {
  const texto = normalizar([e.titulo, e.enunciado, ...e.preguntas, e.referencia].join('\n'));
  return normalizar(busqueda)
    .split(/\s+/)
    .every((palabra) => texto.includes(palabra));
}

/** Copia para crear una variante. Es un ejercicio nuevo: no reemplaza al original. */
export function copiaDeEjercicio(e: ContenidoEjercicio): ContenidoEjercicio {
  const { tema, carrera, dificultad, referencia, enunciado, preguntas, clave } = e;
  return {
    tema,
    carrera,
    dificultad,
    referencia,
    enunciado,
    preguntas,
    clave,
    titulo: `${e.titulo.slice(0, 190)} (copia)`,
  };
}

/** Problemas que impiden guardar. */
export function erroresDeEjercicio(e: ContenidoEjercicio): string[] {
  const errores: string[] = [];
  if (!e.titulo.trim()) errores.push('Falta el título.');
  if (e.titulo.trim().length > 200) errores.push('El título tiene más de 200 caracteres.');
  if (!e.enunciado.trim()) errores.push('Falta el enunciado.');
  if (e.enunciado.trim().length > 10_000) errores.push('El enunciado es demasiado largo.');
  const preguntas = e.preguntas.filter((p) => p.trim()).length;
  if (preguntas === 0) errores.push('Falta al menos una pregunta.');
  if (preguntas > 20) errores.push('Hay más de 20 preguntas.');
  // El prompt pide esta marca a la IA cuando el material no se lee o le falta un dato.
  if (textosDeEjercicio(e).some((t) => t.includes('[REVISAR]')))
    errores.push('La IA dejó la marca [REVISAR]: completa ese dato y bórrala.');
  return errores;
}

/** Detalles de fórmulas que conviene corregir, pero que no impiden guardar. */
export function avisosDeFormulas(textos: readonly string[]): string[] {
  const avisos = new Set<string>();
  for (const t of textos) {
    if ((t.match(/\$/g) ?? []).length % 2 === 1)
      avisos.add('Hay un signo $ sin cerrar: cada fórmula va entre dos signos $.');
    if (/\^|\\[a-zA-Z]/.test(t.replace(/\$[^$]*\$/g, '')))
      avisos.add('Hay una fórmula fuera de los signos $. Por ejemplo, escribe $x^2$ para que se vea como potencia.');
  }
  return [...avisos];
}

export function textosDeEjercicio(e: ContenidoEjercicio): string[] {
  return [e.titulo, e.enunciado, ...e.preguntas, ...Object.values(e.clave)];
}

// ---------------------------------------------------------------- Pegar varios

type Campo = 'semana' | 'tema' | 'carrera' | 'dificultad' | 'titulo' | 'referencia' | 'enunciado' | 'preguntas';
type Etiqueta = Campo | keyof Clave | 'omitir';

// Etiquetas del Tutor PM anterior y las que pide el prompt para la IA (prompt.ts).
const ETIQUETAS: Record<string, Etiqueta> = {
  semana: 'semana',
  tema: 'tema',
  carrera: 'carrera',
  dificultad: 'dificultad',
  titulo: 'titulo',
  referencia: 'referencia',
  escenario: 'enunciado',
  enunciado: 'enunciado',
  pregunta: 'preguntas',
  preguntas: 'preguntas',
  clave: 'omitir',
  'clave de respuestas': 'omitir',
  datos: 'datos',
  variables: 'variables',
  ecuacion: 'resolucion',
  resolucion: 'resolucion',
  'ecuacion y resolucion': 'resolucion',
  interpretacion: 'interpretacion',
  starterprompt: 'omitir',
  prompt: 'omitir',
};

/** Si una de estas se repite, empezó otro ejercicio aunque falte la línea «===». */
const DE_CABECERA: ReadonlySet<Etiqueta> = new Set<Etiqueta>(['semana', 'tema', 'carrera', 'dificultad', 'titulo']);

const DIFICULTADES: Record<string, Dificultad> = {
  basico: 'basico',
  basica: 'basico',
  intermedio: 'intermedio',
  intermedia: 'intermedio',
  avanzado: 'avanzado',
  avanzada: 'avanzado',
  reto: 'reto',
  madness: 'reto',
};

const CARRERAS: Record<string, CarreraEjercicio | null> = {
  derecho: 'derecho',
  psicologia: 'psicologia',
  ambas: null,
  'ambas carreras': null,
  'derecho y psicologia': null,
};

function normalizar(t: string): string {
  return t
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()
    .replace(/\.$/, '')
    .toLowerCase();
}

/** Quita el formato que agregan las IA (negritas, bloques de código) y deja cada fórmula entre signos $. */
function limpiarPegado(texto: string): string {
  const enLinea = (_: string, tex: string) => `$${tex.trim().replace(/\s*\n\s*/g, ' ')}$`;
  return texto
    .replace(/\r\n?/g, '\n')
    .replace(/^[ \t]*```.*$/gm, '')
    .replace(/(?<!\\)\\\[([\s\S]+?)\\\]/g, enLinea)
    .replace(/(?<!\\)\\\(([\s\S]+?)\\\)/g, enLinea)
    .replace(/(?<!\S)\$\$([^$]+)\$\$/g, enLinea)
    .replace(/\*\*/g, '')
    .replace(/^[ \t]*(?:-{3,}|\*{3,}|_{3,})[ \t]*$/gm, '')
    .replace(/^[ \t#]*ejercicio[ \t]+(?:n\.?[º°][ \t]*)?\d+[ \t]*[:.]?[ \t]*$/gim, '');
}

type Campos = Map<Etiqueta, string[]>;

function separarEjercicios(texto: string): Campos[] {
  const bloques: Campos[] = [];
  for (const parte of limpiarPegado(texto).split(/^[ \t]*={3,}[ \t]*$/m)) {
    if (!parte.trim()) continue;
    let campos: Campos = new Map();
    let actual: Etiqueta | null = null;
    bloques.push(campos);
    for (const linea of parte.split('\n')) {
      const m = /^[\s#>]*([\p{L} ]+):\s*(.*)$/u.exec(linea);
      const etiqueta = m?.[1] ? ETIQUETAS[normalizar(m[1])] : undefined;
      if (etiqueta) {
        if (campos.has(etiqueta) && DE_CABECERA.has(etiqueta)) {
          campos = new Map();
          bloques.push(campos);
        }
        actual = etiqueta;
        campos.set(etiqueta, [...(campos.get(etiqueta) ?? []), m?.[2] ?? '']);
      } else if (actual) {
        campos.get(actual)?.push(linea.trim());
      }
    }
  }
  // Un saludo o una despedida de la IA, sin ninguna etiqueta, no es un ejercicio.
  return bloques.filter((c, _, todos) => c.size > 0 || todos.every((x) => x.size === 0));
}

function buscarTema(texto: string, temas: readonly Tema[]): Tema | undefined {
  const numero = /^(?:tema\s*)?(\d+)/i.exec(texto)?.[1];
  return numero
    ? temas.find((t) => t.numero === Number(numero))
    : temas.find((t) => normalizar(t.titulo) === normalizar(texto));
}

/** Un ejercicio leído del texto. Con motivos, falta corregirlo antes de guardar. */
export interface EjercicioLeido {
  contenido: ContenidoEjercicio;
  motivos: string[];
}

/** Lee varios ejercicios, cada uno con líneas «Etiqueta: valor» y separados, de preferencia, por «===». */
export function leerEjerciciosPegados(texto: string, temas: readonly Tema[]): EjercicioLeido[] {
  return separarEjercicios(texto).map((campos) => {
    const valor = (c: Etiqueta) =>
      (campos.get(c) ?? [])
        .join('\n')
        .replace(/\n{3,}/g, '\n\n')
        .trim();

    const motivos: string[] = [];
    let tema: Tema | undefined;
    if (valor('tema')) {
      tema = buscarTema(valor('tema'), temas);
      if (!tema) motivos.push(`No existe el tema «${valor('tema')}».`);
    } else if (valor('semana')) {
      tema = temas.find((t) => t.semana_presencial === Number(valor('semana')));
      if (!tema) motivos.push(`La semana «${valor('semana')}» no tiene un tema.`);
    } else {
      motivos.push('Falta la semana o el tema.');
    }

    const carrera = CARRERAS[normalizar(valor('carrera')) || 'ambas'];
    if (carrera === undefined) motivos.push(`Carrera no válida: «${valor('carrera')}».`);
    const dificultad = DIFICULTADES[normalizar(valor('dificultad')) || 'basico'];
    if (!dificultad) motivos.push(`Dificultad no válida: «${valor('dificultad')}».`);

    const contenido: ContenidoEjercicio = {
      tema: tema?.numero ?? 0,
      carrera: carrera ?? null,
      dificultad: dificultad ?? 'basico',
      titulo: valor('titulo'),
      referencia: valor('referencia'),
      enunciado: valor('enunciado'),
      preguntas: (campos.get('preguntas') ?? []).map((p) => p.replace(/^\s*[-*•]\s+/, '').trim()).filter(Boolean),
      clave: {
        datos: valor('datos'),
        variables: valor('variables'),
        resolucion: valor('resolucion'),
        interpretacion: valor('interpretacion'),
      },
    };
    return { contenido, motivos: [...motivos, ...erroresDeEjercicio(contenido)] };
  });
}
