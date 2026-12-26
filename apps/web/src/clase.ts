import { resumirAvance, totalesPorFase, type Certificacion } from '@pm/engine';
import type { SupabaseClient } from '@supabase/supabase-js';
import { avanceDeRetos } from './certificaciones.ts';
import { estudiantesDeSeccion, type EstudianteSeccion } from './datos.ts';
import { abrirTemas, diaPeru, estadoApertura, rangoDeDias, type Apertura, type Modalidad, type Tema } from './temas.ts';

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
  /** Un valor por reto, agrupados por fase: si ya lo resolvió. */
  hechos: readonly (readonly boolean[])[];
  /** Posición del primer reto sin resolver, contando desde cero. Vacía si no entró o si ya terminó. */
  posicion: number | null;
  /** Tiene la certificación a la vista ahora mismo. Vacío si no se pudo consultar. */
  conectado: boolean | null;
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
  conectados: ReadonlySet<string> | null = null,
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
      const hechos = certificacion.fases.map((f) => f.retos.map((r) => avance[f.clave]?.includes(r.clave) ?? false));
      const situacion: Situacion = !guardado ? 'sin-entrar' : fase ? 'en-curso' : 'completa';
      return {
        matriculaId: e.matriculaId,
        nombre: e.nombre,
        tieneCuenta: e.estudianteId !== null,
        situacion,
        retos,
        totalRetos,
        hechos,
        posicion: situacion === 'en-curso' ? hechos.flat().indexOf(false) : null,
        conectado: conectados && conectados.has(e.estudianteId ?? ''),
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

export interface RetoEnClase {
  /** Desde 1, como lo ve el estudiante en los cuadraditos. */
  numero: number;
  titulo: string;
  fase: number;
  /** Cuántos estudiantes tienen este reto por resolver ahora. */
  aqui: number;
}

/** En qué reto está cada quien. Cuenta solo a quienes ya entraron y todavía no terminan. */
export function dondeVan(certificacion: Certificacion, filas: readonly FilaClase[]): RetoEnClase[] {
  return certificacion.fases
    .flatMap((f, fase) => f.retos.map((r) => ({ titulo: r.titulo, fase })))
    .map((r, i) => ({ ...r, numero: i + 1, aqui: filas.filter((f) => f.posicion === i).length }));
}

/** El reto donde se juntan más estudiantes. Con uno solo, o si hay empate, no se señala ninguno. */
export function dondeSeTraban(retos: readonly RetoEnClase[]): RetoEnClase | null {
  const max = Math.max(0, ...retos.map((r) => r.aqui));
  const juntos = retos.filter((r) => r.aqui === max);
  return max >= 2 && juntos.length === 1 ? (juntos[0] ?? null) : null;
}

export interface ResumenUnidad {
  unidad: number;
  temas: number;
  /** Temas que ya se abrieron alguna vez en la sección. */
  vistos: number;
  /** Todos sus temas se abrieron. */
  completa: boolean;
}

/** Cuánto se avanzó en cada unidad y cuál toca: la del último tema abierto o, si ya se cerró completa, la que sigue. */
export function avanceDelCurso(
  temas: readonly Pick<Tema, 'numero' | 'unidad'>[],
  aperturas: readonly Pick<Apertura, 'tema' | 'actividad' | 'abre_en' | 'cierra_en'>[],
  ahora: Date,
): { unidades: ResumenUnidad[]; actual: number | null } {
  const estadoDe = (n: number) =>
    estadoApertura(
      aperturas.find((a) => a.tema === n),
      ahora,
    );
  const visto = (n: number) => ['abierta', 'terminada'].includes(estadoDe(n));
  const unidades = [...new Set(temas.map((t) => t.unidad))]
    .sort((a, b) => a - b)
    .map((unidad) => {
      const suyos = temas.filter((t) => t.unidad === unidad);
      const vistos = suyos.filter((t) => visto(t.numero)).length;
      return { unidad, temas: suyos.length, vistos, completa: vistos === suyos.length };
    });
  const ultimo = temas
    .flatMap((t) => {
      const a = aperturas.find((x) => x.tema === t.numero);
      return a && visto(t.numero) ? [{ ...t, abre: Date.parse(a.abre_en) }] : [];
    })
    .sort((a, b) => b.abre - a.abre || b.numero - a.numero)[0];
  const i = unidades.findIndex((u) => u.unidad === (ultimo?.unidad ?? unidades[0]?.unidad));
  const cerrada =
    unidades[i]?.completa && temas.every((t) => t.unidad !== unidades[i]?.unidad || estadoDe(t.numero) === 'terminada');
  return { unidades, actual: ((cerrada && unidades[i + 1]) || unidades[i])?.unidad ?? null };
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
  const [estudiantes, avances, conectados] = await Promise.all([
    estudiantesDeSeccion(sb, seccionId),
    sb
      .from('avances')
      .select('estudiante_id, retos, actualizado_en')
      .match({ seccion_id: seccionId, certificacion: certificacion.clave }),
    sb.rpc('conectados', { p_seccion: seccionId, p_certificacion: certificacion.clave }),
  ]);
  if (avances.error) throw new Error(avances.error.message);
  return filasDeClase(
    certificacion,
    estudiantes,
    (avances.data ?? []) as AvanceGuardado[],
    // Si falla solo esto, el avance se muestra igual, sin decir quién está conectado.
    conectados.error ? null : new Set((conectados.data ?? []) as string[]),
  );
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
