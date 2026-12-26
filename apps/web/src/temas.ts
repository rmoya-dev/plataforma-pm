import type { SupabaseClient } from '@supabase/supabase-js';

export type Modalidad = 'presencial' | 'semipresencial';
export type Actividad = 'certificacion' | 'tutor';

export const NOMBRE_MODALIDAD: Record<Modalidad, string> = {
  presencial: 'Presencial (16 semanas)',
  semipresencial: 'Semipresencial (8 semanas)',
};

export const NOMBRE_ACTIVIDAD: Record<Actividad, string> = {
  tutor: 'Tutor PM (tareas)',
  certificacion: 'Certificación (en clase)',
};

export const NOMBRE_UNIDAD: Record<number, string> = {
  1: 'Ecuaciones lineales y cuadráticas',
  2: 'Sistemas de ecuaciones lineales',
  3: 'Funciones exponenciales',
  4: 'Funciones logarítmicas',
};

export interface Tema {
  numero: number;
  unidad: number;
  titulo: string;
  semana_presencial: number;
  semana_semipresencial: number;
}

export interface Apertura {
  tema: number;
  actividad: Actividad;
  abre_en: string;
  cierra_en: string | null;
}

export type EstadoApertura = 'cerrada' | 'programada' | 'abierta' | 'terminada';

export function estadoApertura(a: Apertura | undefined, ahora: Date): EstadoApertura {
  if (!a) return 'cerrada';
  if (new Date(a.abre_en) > ahora) return 'programada';
  if (a.cierra_en && new Date(a.cierra_en) <= ahora) return 'terminada';
  return 'abierta';
}

// El curso funciona con la hora del Perú (UTC−5, sin horario de verano), sin importar dónde esté el dispositivo.
const DESFASE = '-05:00';

/** Fecha de hoy en el Perú, como la usa un campo de fecha (AAAA-MM-DD), con días de diferencia opcionales. */
export function diaPeru(ahora: Date, masDias = 0): string {
  return new Date(ahora.getTime() - 5 * 3_600_000 + masDias * 86_400_000).toISOString().slice(0, 10);
}

/** El día de apertura cuenta desde las 00:00 y el de cierre hasta las 23:59:59. */
export function rangoDeDias(abre: string, cierra: string): { abre_en: string; cierra_en: string | null } {
  return {
    abre_en: `${abre}T00:00:00${DESFASE}`,
    cierra_en: cierra ? `${cierra}T23:59:59${DESFASE}` : null,
  };
}

export function fechaCorta(iso: string): string {
  return new Date(iso).toLocaleDateString('es-PE', { day: 'numeric', month: 'short', timeZone: 'America/Lima' });
}

export function textoEstado(a: Apertura | undefined, ahora: Date): string {
  switch (estadoApertura(a, ahora)) {
    case 'cerrada':
      return 'Cerrado';
    case 'programada':
      return `Se abre el ${fechaCorta(a?.abre_en ?? '')}`;
    case 'terminada':
      return `Cerró el ${fechaCorta(a?.cierra_en ?? '')}`;
    case 'abierta':
      return a?.cierra_en ? `Abierto hasta el ${fechaCorta(a.cierra_en)}` : 'Abierto sin fecha de cierre';
  }
}

export function porUnidad(temas: readonly Tema[]): [number, Tema[]][] {
  const grupos = new Map<number, Tema[]>();
  for (const t of temas) grupos.set(t.unidad, [...(grupos.get(t.unidad) ?? []), t]);
  return [...grupos].sort(([a], [b]) => a - b);
}

function falla(error: { message: string } | null): void {
  if (error) throw new Error(error.message);
}

/** Temas visibles: todos para el docente; para el estudiante, solo los que ya se abrieron. */
export async function cargarTemas(sb: SupabaseClient): Promise<Tema[]> {
  const { data, error } = await sb
    .from('temas')
    .select('numero, unidad, titulo, semana_presencial, semana_semipresencial')
    .order('numero');
  falla(error);
  return (data ?? []) as Tema[];
}

export async function cargarAperturas(sb: SupabaseClient, seccionId: string): Promise<Apertura[]> {
  const { data, error } = await sb
    .from('aperturas')
    .select('tema, actividad, abre_en, cierra_en')
    .eq('seccion_id', seccionId);
  falla(error);
  return (data ?? []) as Apertura[];
}

/** Aperturas de varias secciones a la vez, para el resumen del docente. */
export async function aperturasDeSecciones(
  sb: SupabaseClient,
  secciones: readonly string[],
): Promise<(Apertura & { seccion_id: string })[]> {
  if (secciones.length === 0) return [];
  const { data, error } = await sb
    .from('aperturas')
    .select('seccion_id, tema, actividad, abre_en, cierra_en')
    .in('seccion_id', [...secciones]);
  falla(error);
  return (data ?? []) as (Apertura & { seccion_id: string })[];
}

export async function abrirTemas(
  sb: SupabaseClient,
  seccionId: string,
  temas: readonly number[],
  actividad: Actividad,
  rango: { abre_en: string; cierra_en: string | null },
): Promise<void> {
  const { error } = await sb
    .from('aperturas')
    .upsert(temas.map((tema) => ({ seccion_id: seccionId, tema, actividad, ...rango })));
  if (error?.code === '23514') throw new Error('La fecha de cierre debe ser posterior a la de apertura.');
  falla(error);
}

/** Cierra ahora lo que está abierto y cancela lo programado. Lo ya terminado no cambia. */
export async function cerrarTemas(
  sb: SupabaseClient,
  seccionId: string,
  aperturas: readonly Apertura[],
  ahora: Date,
): Promise<void> {
  const con = (estado: EstadoApertura) => aperturas.filter((a) => estadoApertura(a, ahora) === estado);
  const abiertas = con('abierta');
  if (abiertas.length > 0) {
    const { error } = await sb
      .from('aperturas')
      .upsert(abiertas.map((a) => ({ ...a, seccion_id: seccionId, cierra_en: ahora.toISOString() })));
    falla(error);
  }
  for (const a of con('programada')) {
    const { error } = await sb
      .from('aperturas')
      .delete()
      .match({ seccion_id: seccionId, tema: a.tema, actividad: a.actividad });
    falla(error);
  }
}

export async function cambiarModalidad(sb: SupabaseClient, seccionId: string, modalidad: Modalidad): Promise<void> {
  const { error } = await sb.from('secciones').update({ modalidad }).eq('id', seccionId);
  falla(error);
}
