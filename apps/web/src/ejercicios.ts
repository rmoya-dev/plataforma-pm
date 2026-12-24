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

// Mismas etiquetas que usa el Tutor PM actual, para poder pegar lo que ya está escrito.
const ETIQUETAS: Record<string, Etiqueta> = {
  semana: 'semana',
  tema: 'tema',
  carrera: 'carrera',
  dificultad: 'dificultad',
  titulo: 'titulo',
  referencia: 'referencia',
  escenario: 'enunciado',
  enunciado: 'enunciado',
  preguntas: 'preguntas',
  datos: 'datos',
  variables: 'variables',
  ecuacion: 'resolucion',
  resolucion: 'resolucion',
  interpretacion: 'interpretacion',
  starterprompt: 'omitir',
  prompt: 'omitir',
};

const DIFICULTADES: Record<string, Dificultad> = {
  basico: 'basico',
  intermedio: 'intermedio',
  avanzado: 'avanzado',
  reto: 'reto',
  madness: 'reto',
};

const CARRERAS: Record<string, CarreraEjercicio | null> = {
  derecho: 'derecho',
  psicologia: 'psicologia',
  ambas: null,
  'ambas carreras': null,
};

function normalizar(t: string): string {
  return t
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()
    .toLowerCase();
}

export interface LecturaPegado {
  ejercicios: ContenidoEjercicio[];
  problemas: { bloque: number; titulo: string; motivos: string[] }[];
}

/** Lee varios ejercicios separados por una línea «===», cada uno con líneas «Etiqueta: valor». */
export function leerEjerciciosPegados(texto: string, temas: readonly Tema[]): LecturaPegado {
  const lectura: LecturaPegado = { ejercicios: [], problemas: [] };
  const bloques = texto
    .replace(/\r\n?/g, '\n')
    .split(/^[ \t]*={3,}[ \t]*$/m)
    .map((b) => b.trim())
    .filter(Boolean);

  bloques.forEach((bloque, i) => {
    const campos = new Map<Etiqueta, string[]>();
    let actual: Etiqueta | null = null;
    for (const linea of bloque.split('\n')) {
      const m = /^\s*([\p{L} ]+):\s*(.*)$/u.exec(linea);
      const etiqueta = m?.[1] ? ETIQUETAS[normalizar(m[1])] : undefined;
      if (etiqueta) {
        actual = etiqueta;
        campos.set(etiqueta, [m?.[2] ?? '']);
      } else if (actual) {
        campos.get(actual)?.push(linea.trim());
      }
    }
    const valor = (c: Etiqueta) => (campos.get(c) ?? []).join('\n').trim();

    const motivos: string[] = [];
    let tema: Tema | undefined;
    if (valor('tema')) {
      tema = temas.find((t) => t.numero === Number(valor('tema')));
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

    const ejercicio: ContenidoEjercicio = {
      tema: tema?.numero ?? 0,
      carrera: carrera ?? null,
      dificultad: dificultad ?? 'basico',
      titulo: valor('titulo'),
      referencia: valor('referencia'),
      enunciado: valor('enunciado'),
      preguntas: (campos.get('preguntas') ?? []).map((p) => p.trim()).filter(Boolean),
      clave: {
        datos: valor('datos'),
        variables: valor('variables'),
        resolucion: valor('resolucion'),
        interpretacion: valor('interpretacion'),
      },
    };
    motivos.push(...erroresDeEjercicio(ejercicio));
    if (motivos.length > 0) lectura.problemas.push({ bloque: i + 1, titulo: ejercicio.titulo, motivos });
    else lectura.ejercicios.push(ejercicio);
  });
  return lectura;
}
