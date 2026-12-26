import type { SupabaseClient } from '@supabase/supabase-js';
import type { Modalidad } from './temas.ts';

export interface SeccionCurso {
  id: string;
  nombre: string;
  modalidad: Modalidad;
  docente: string;
  correo: string;
  soy_yo: boolean;
  estudiantes: number;
  ingresaron: number;
  /** Hicieron algo en los últimos 7 días: una tarea, una certificación o un reto en vivo. */
  activos: number;
  /** Hicieron algo alguna vez en el periodo. */
  participaron: number;
  /** Abiertos alguna vez, aunque después hayan cerrado. */
  temas_abiertos: number[];
  por_calificar: number;
  espera_desde: string | null;
}

export interface TemaCurso {
  numero: number;
  titulo: string;
  semana_presencial: number;
  semana_semipresencial: number;
  respondieron: number;
  /** Porcentaje de respuestas correctas en vivo. Vacío con menos de 10 estudiantes. */
  aciertos: number | null;
  tareas_alcance: number;
  tareas_uso: number;
  certificacion_alcance: number;
  certificacion_uso: number;
}

export interface PeriodoCurso {
  id: string;
  nombre: string;
  inicio: string;
  fin: string;
}

export interface Curso {
  /** Día de hoy en Lima, según el servidor. */
  hoy: string;
  periodo: PeriodoCurso | null;
  periodos: { id: string; nombre: string }[];
  secciones: SeccionCurso[];
  temas: TemaCurso[];
}

export async function cargarCurso(sb: SupabaseClient, periodoId: string | null): Promise<Curso> {
  const { data, error } = await sb.rpc('como_va_el_curso', { p_periodo: periodoId });
  if (error) throw new Error(error.message);
  return data as Curso;
}

const DIA_MS = 86_400_000;
const diasEntre = (desde: string, hasta: string) => Math.round((Date.parse(hasta) - Date.parse(desde)) / DIA_MS);
const SEMANAS: Record<Modalidad, number> = { presencial: 16, semipresencial: 8 };

export type Momento = 'antes' | 'en_curso' | 'terminado';

export function momentoDe(p: PeriodoCurso, hoy: string): Momento {
  if (hoy < p.inicio) return 'antes';
  return hoy > p.fin ? 'terminado' : 'en_curso';
}

/** Semana del periodo, contando desde 1. */
export const semanaDe = (p: PeriodoCurso, hoy: string) => Math.floor(diasEntre(p.inicio, hoy) / 7) + 1;
export const semanasDe = (p: PeriodoCurso) => Math.ceil((diasEntre(p.inicio, p.fin) + 1) / 7);

export type Ritmo =
  | { estado: 'al_dia' | 'atrasado'; semana: number; semanas: number; faltan: number[] }
  /** El periodo dura mucho más o menos que la modalidad: no se sabe en qué semana del curso va. */
  | { estado: 'sin_calculo' };

/**
 * Compara los temas que la sección ya abrió con el calendario del curso. El tema de la semana en curso
 * todavía no cuenta como atraso: el docente puede abrirlo cualquier día de esa semana.
 */
export function ritmoDe(
  s: Pick<SeccionCurso, 'modalidad' | 'temas_abiertos'>,
  temas: readonly TemaCurso[],
  p: PeriodoCurso,
  hoy: string,
): Ritmo {
  const semanas = SEMANAS[s.modalidad];
  const duracion = semanasDe(p);
  if (duracion < semanas - 1 || duracion > semanas + 3) return { estado: 'sin_calculo' };
  const semana = semanaDe(p, hoy);
  const faltan = temas
    .filter((t) => (s.modalidad === 'presencial' ? t.semana_presencial : t.semana_semipresencial) < semana)
    .map((t) => t.numero)
    .filter((n) => !s.temas_abiertos.includes(n));
  return { estado: faltan.length > 0 ? 'atrasado' : 'al_dia', semana: Math.min(semana, semanas), semanas, faltan };
}

/** «el tema 4», «los temas 4 y 5», «los temas 4, 5 y 6». */
export function listaDeTemas(temas: readonly number[]): string {
  if (temas.length === 1) return `el tema ${temas[0]}`;
  return `los temas ${temas.slice(0, -1).join(', ')} y ${temas.at(-1)}`;
}

/** Días de espera a partir de los cuales conviene recordar una calificación. */
export const DIAS_PARA_CALIFICAR = 7;

export interface Atencion {
  tipo: 'calificar' | 'ritmo' | 'ingreso' | 'lista';
  seccion: SeccionCurso;
  texto: string;
}

const contar = (n: number, uno: string, varios: string) => `${n} ${n === 1 ? uno : varios}`;

/** Lo que conviene atender hoy, primero lo que más afecta a los estudiantes. Solo con el periodo en curso. */
export function atenciones(c: Curso): Atencion[] {
  const p = c.periodo;
  if (!p || momentoDe(p, c.hoy) !== 'en_curso') return [];
  const semana = semanaDe(p, c.hoy);
  const lista: (Atencion & { peso: number })[] = [];
  for (const seccion of c.secciones) {
    if (seccion.estudiantes === 0) {
      lista.push({ tipo: 'lista', seccion, texto: 'Todavía no tiene estudiantes en su lista.', peso: 300 });
      continue; // sin estudiantes, lo demás no afecta a nadie
    }
    // El instante se pasa a día de Lima (UTC−5) para restar días completos.
    const envio = seccion.espera_desde && new Date(Date.parse(seccion.espera_desde) - 5 * 3_600_000).toISOString();
    const espera = envio ? diasEntre(envio.slice(0, 10), c.hoy) : 0;
    if (espera > DIAS_PARA_CALIFICAR)
      lista.push({
        tipo: 'calificar',
        seccion,
        texto: `${contar(seccion.por_calificar, 'tarea espera', 'tareas esperan')} nota; la más antigua, hace ${espera} días.`,
        peso: 200 + espera,
      });
    const ritmo = ritmoDe(seccion, c.temas, p, c.hoy);
    if (ritmo.estado === 'atrasado')
      lista.push({
        tipo: 'ritmo',
        seccion,
        texto: `Va en la semana ${ritmo.semana} y falta abrir ${listaDeTemas(ritmo.faltan)}.`,
        peso: 100 + ritmo.faltan.length,
      });
    const sinIngresar = seccion.estudiantes - seccion.ingresaron;
    if (semana >= 2 && sinIngresar * 2 >= seccion.estudiantes)
      lista.push({
        tipo: 'ingreso',
        seccion,
        texto: `${sinIngresar} de ${contar(seccion.estudiantes, 'estudiante', 'estudiantes')} aún no ingresan a la plataforma.`,
        peso: 0,
      });
  }
  return lista.sort((a, b) => b.peso - a.peso).map(({ tipo, seccion, texto }) => ({ tipo, seccion, texto }));
}

/** El tema con menos aciertos en vivo, si ya hay al menos dos para comparar. */
export function temaMasDificil(temas: readonly TemaCurso[]): TemaCurso | null {
  const medidos = temas.filter((t) => t.aciertos !== null);
  if (medidos.length < 2) return null;
  return medidos.reduce((a, b) => ((b.aciertos ?? 0) < (a.aciertos ?? 0) ? b : a));
}

/** Temas con algo que mostrar: alguna sección los abrió o alguien respondió en vivo. */
export const temasConDatos = (temas: readonly TemaCurso[]) =>
  temas.filter((t) => t.tareas_alcance > 0 || t.certificacion_alcance > 0 || t.respondieron > 0);
