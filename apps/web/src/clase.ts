import { resumirAvance, totalesPorFase, type Certificacion } from '@pm/engine';
import type { SupabaseClient } from '@supabase/supabase-js';
import { avanceDeRetos } from './certificaciones.ts';
import { estudiantesDeSeccion, type EstudianteSeccion } from './datos.ts';
import { abrirTemas, diaPeru, estadoApertura, rangoDeDias, type Apertura, type Modalidad } from './temas.ts';

/** Avance guardado de un estudiante en una certificación. La fila se crea al abrirla, aunque no resuelva nada. */
export interface AvanceGuardado {
  estudiante_id: string;
  retos: string[];
  actualizado_en: string;
}

export type Situacion = 'sin-entrar' | 'en-curso' | 'completa';

export interface FilaClase {
  matriculaId: string;
  nombre: string;
  /** Falso si todavía no usa la plataforma con su cuenta. */
  tieneCuenta: boolean;
  situacion: Situacion;
  retos: number;
  totalRetos: number;
  /** Fase del primer reto sin resolver. Vacía si no entró o si ya terminó. */
  fase: { numero: number; nombre: string } | null;
  ultimaActividad: string | null;
}

const ORDEN: Record<Situacion, number> = { 'sin-entrar': 0, 'en-curso': 1, completa: 2 };

/** Un estudiante por fila: primero quienes no entraron, luego quienes van más atrás. */
export function filasDeClase(
  certificacion: Certificacion,
  estudiantes: readonly Pick<EstudianteSeccion, 'matriculaId' | 'nombre' | 'estudianteId'>[],
  avances: readonly AvanceGuardado[],
): FilaClase[] {
  const porEstudiante = new Map(avances.map((a) => [a.estudiante_id, a]));
  const totales = totalesPorFase(certificacion);
  return estudiantes
    .map((e): FilaClase => {
      const guardado = e.estudianteId ? porEstudiante.get(e.estudianteId) : undefined;
      const avance = avanceDeRetos(certificacion, guardado?.retos ?? []);
      const { retos, totalRetos } = resumirAvance(totales, avance);
      const i = certificacion.fases.findIndex((f) => (avance[f.clave]?.length ?? 0) < f.retos.length);
      const fase = certificacion.fases[i];
      const situacion: Situacion = !guardado ? 'sin-entrar' : fase ? 'en-curso' : 'completa';
      return {
        matriculaId: e.matriculaId,
        nombre: e.nombre,
        tieneCuenta: e.estudianteId !== null,
        situacion,
        retos,
        totalRetos,
        fase: situacion === 'en-curso' && fase ? { numero: i + 1, nombre: fase.etiqueta } : null,
        ultimaActividad: guardado?.actualizado_en ?? null,
      };
    })
    .sort(
      (a, b) => ORDEN[a.situacion] - ORDEN[b.situacion] || a.retos - b.retos || a.nombre.localeCompare(b.nombre, 'es'),
    );
}

export function contarSituaciones(filas: readonly FilaClase[]): Record<Situacion, number> {
  const n: Record<Situacion, number> = { 'sin-entrar': 0, 'en-curso': 0, completa: 0 };
  for (const f of filas) n[f.situacion]++;
  return n;
}

/** «hace 3 min». Si el reloj del dispositivo está atrasado, no muestra tiempos negativos. */
export function haceCuanto(iso: string, ahora: Date): string {
  const minutos = Math.floor((ahora.getTime() - new Date(iso).getTime()) / 60_000);
  if (minutos < 1) return 'hace un momento';
  if (minutos < 60) return `hace ${minutos} min`;
  const horas = Math.floor(minutos / 60);
  if (horas < 24) return `hace ${horas} h`;
  const dias = Math.floor(horas / 24);
  return `hace ${dias} ${dias === 1 ? 'día' : 'días'}`;
}

/** Semana de evaluación con la que termina una unidad, según la hoja calendario. */
export function evaluacionTrasUnidad(unidad: number, modalidad: Modalidad): string | null {
  const mitad = modalidad === 'presencial' ? 8 : 4;
  if (unidad === 2) return `Semana ${mitad}: evaluación parcial`;
  if (unidad === 4) return `Semana ${mitad * 2}: evaluación final`;
  return null;
}

export async function cargarClase(
  sb: SupabaseClient,
  seccionId: string,
  certificacion: Certificacion,
): Promise<FilaClase[]> {
  const [estudiantes, avances] = await Promise.all([
    estudiantesDeSeccion(sb, seccionId),
    sb
      .from('avances')
      .select('estudiante_id, retos, actualizado_en')
      .match({ seccion_id: seccionId, certificacion: certificacion.clave }),
  ]);
  if (avances.error) throw new Error(avances.error.message);
  return filasDeClase(certificacion, estudiantes, (avances.data ?? []) as AvanceGuardado[]);
}

/** Abre desde hoy. Si estaba programada, conserva su fecha de cierre; si no, queda abierta hasta cerrarla. */
export async function abrirCertificacion(
  sb: SupabaseClient,
  seccionId: string,
  tema: number,
  previa: Apertura | undefined,
  ahora: Date,
): Promise<void> {
  const cierra_en = estadoApertura(previa, ahora) === 'programada' ? (previa?.cierra_en ?? null) : null;
  await abrirTemas(sb, seccionId, [tema], 'certificacion', { ...rangoDeDias(diaPeru(ahora), ''), cierra_en });
}
