import type { SupabaseClient } from '@supabase/supabase-js';
import { paraArchivo } from './archivos.ts';
import { NOMBRE_CARRERA, type Carrera } from './datos.ts';

/** Avance y nota de un estudiante en una unidad. Lo calcula el servidor (ADR-0013). */
export interface ResumenUnidad {
  unidad: number;
  /** Ejercicios que valen el 100 %: la meta del docente o, sin meta, los que la sección ya abrió. */
  exigidos: number;
  /** El docente fijó cuántos ejercicios pide. */
  con_meta: boolean;
  entregados: number;
  calificados: number;
  /** De 0 a 100. Vacío si la unidad aún no tiene ejercicios abiertos. */
  avance: number | null;
  /** Vacío si todavía no hay nada calificado. No equivale a cero. */
  promedio: number | null;
  nota_ajustada: number | null;
  certificaciones: number;
  certificaciones_completas: number;
}

export interface FilaRegistro {
  matricula_id: string;
  estudiante_id: string | null;
  correo: string;
  nombre: string;
  carrera: Carrera | null;
  grupo: string | null;
  unidades: ResumenUnidad[];
}

/** Meta por unidad. Sin entrada: cuentan todos los ejercicios abiertos. */
export type Metas = Partial<Record<number, number>>;

function falla(error: { message: string } | null): void {
  if (error?.message === 'sin_permiso') throw new Error('No tienes permiso para ver las notas de esta sección.');
  if (error) throw new Error(error.message);
}

export async function cargarRegistro(
  sb: SupabaseClient,
  seccionId: string,
): Promise<{ filas: FilaRegistro[]; metas: Metas }> {
  const [registro, metas] = await Promise.all([
    sb.rpc('registro_notas', { p_seccion: seccionId }),
    sb.from('metas_unidad').select('unidad, ejercicios').eq('seccion_id', seccionId),
  ]);
  falla(registro.error);
  falla(metas.error);
  const filas = (registro.data ?? []) as FilaRegistro[];
  return {
    filas: [...filas].sort((a, b) => a.nombre.localeCompare(b.nombre, 'es')),
    metas: Object.fromEntries(
      ((metas.data ?? []) as { unidad: number; ejercicios: number }[]).map((m) => [m.unidad, m.ejercicios]),
    ),
  };
}

/** Lo mismo que ve el docente, pero solo lo propio. */
export async function miAvance(sb: SupabaseClient, seccionId: string): Promise<ResumenUnidad[]> {
  const { data, error } = await sb.rpc('mi_avance', { p_seccion: seccionId });
  falla(error);
  return (data ?? []) as ResumenUnidad[];
}

/** Lee la meta escrita: entero de 1 a 100, o `null` si se deja vacía (cuentan todos los abiertos). */
export function leerMeta(texto: string): { ok: true; meta: number | null } | { ok: false } {
  const t = texto.trim();
  if (!t) return { ok: true, meta: null };
  const n = Number(t);
  return /^\d{1,3}$/.test(t) && n >= 1 && n <= 100 ? { ok: true, meta: n } : { ok: false };
}

export async function guardarMeta(
  sb: SupabaseClient,
  seccionId: string,
  unidad: number,
  meta: number | null,
): Promise<void> {
  const tabla = sb.from('metas_unidad');
  const { error } =
    meta === null
      ? await tabla.delete().match({ seccion_id: seccionId, unidad })
      : await tabla.upsert({ seccion_id: seccionId, unidad, ejercicios: meta });
  falla(error);
}

/** La unidad ya tiene algo que mostrar: tareas abiertas, entregas o certificaciones. */
export function empezada(u: ResumenUnidad): boolean {
  return u.exigidos > 0 || u.entregados > 0 || u.certificaciones > 0;
}

/** La unidad más avanzada que ya empezó: la que se suele querer ver. */
export function ultimaEmpezada(unidades: readonly ResumenUnidad[]): number {
  return Math.max(1, ...unidades.filter(empezada).map((u) => u.unidad));
}

export const FILTROS = ['todos', 'por-calificar', 'poco-avance', 'sin-ingresar'] as const;
export type Filtro = (typeof FILTROS)[number];

/** Avance, en %, por debajo del cual conviene mirar al estudiante. */
export const POCO_AVANCE = 50;

export function cumpleFiltro(f: FilaRegistro, unidad: number, filtro: Filtro): boolean {
  if (filtro === 'todos') return true;
  if (filtro === 'sin-ingresar') return !f.estudiante_id;
  const u = f.unidades.find((x) => x.unidad === unidad);
  if (!f.estudiante_id || !u) return false;
  return filtro === 'por-calificar' ? u.entregados > u.calificados : u.avance !== null && u.avance < POCO_AVANCE;
}

export function conUnDecimal(n: number | null): string {
  return n === null ? '—' : n.toFixed(1);
}

// ---------------------------------------------------------------- Descarga

type Valor = string | number | null;
export interface Hoja {
  nombre: string;
  encabezado: string[];
  filas: Valor[][];
}

const UNIDADES = [1, 2, 3, 4] as const;

/**
 * El registro como tablas limpias: una fila de encabezado, una fila por estudiante y el correo como
 * dato para cruzar con otros archivos. «Notas» trae lo esencial; «Detalle», de dónde sale cada nota.
 */
export function hojasDeRegistro(filas: readonly FilaRegistro[]): Hoja[] {
  const datos = (f: FilaRegistro): Valor[] => [
    f.correo,
    f.nombre,
    f.carrera ? NOMBRE_CARRERA[f.carrera] : null,
    f.grupo,
    f.estudiante_id ? 'Sí' : 'No',
  ];
  const encabezado = ['Correo', 'Nombre', 'Carrera', 'Grupo', 'Ingresó'];
  const de = (f: FilaRegistro, n: number) => f.unidades.find((u) => u.unidad === n);
  return [
    {
      nombre: 'Notas',
      encabezado: [...encabezado, ...UNIDADES.map((n) => `U${n} Nota ajustada`)],
      filas: filas.map((f) => [...datos(f), ...UNIDADES.map((n) => de(f, n)?.nota_ajustada ?? null)]),
    },
    {
      nombre: 'Detalle',
      encabezado: [
        ...encabezado,
        ...UNIDADES.flatMap((n) => [
          `U${n} Ejercicios exigidos`,
          `U${n} Calificados`,
          `U${n} Por calificar`,
          `U${n} Avance (%)`,
          `U${n} Promedio`,
          `U${n} Nota ajustada`,
          `U${n} Certificaciones completas`,
        ]),
      ],
      filas: filas.map((f) => [
        ...datos(f),
        ...UNIDADES.flatMap((n): Valor[] => {
          const u = de(f, n);
          if (!u) return Array<Valor>(7).fill(null);
          return [
            u.exigidos,
            u.calificados,
            u.entregados - u.calificados,
            u.avance,
            u.promedio,
            u.nota_ajustada,
            u.certificaciones_completas,
          ];
        }),
      ]),
    },
  ];
}

/** Archivo .xlsx. La librería se descarga solo al pedirlo: los estudiantes nunca la cargan. */
export async function excelDeRegistro(filas: readonly FilaRegistro[]): Promise<Blob> {
  // La variante de un solo hilo no crea «workers», que la política de seguridad del sitio podría bloquear.
  const { default: escribir } = await import('write-excel-file/universal-single-thread');
  return escribir(
    hojasDeRegistro(filas).map((h) => ({
      sheet: h.nombre,
      data: [
        h.encabezado.map((t) => ({
          value: t,
          type: String,
          fontWeight: 'bold' as const,
          wrap: true,
          alignVertical: 'center' as const,
          backgroundColor: '#EFE1FB',
        })),
        // El tipo va explícito: un texto que empieza con «=» queda como texto, no como fórmula.
        ...h.filas.map((l) =>
          l.map((v) =>
            v === null ? null : typeof v === 'number' ? { value: v, type: Number } : { value: v, type: String },
          ),
        ),
      ],
      columns: h.encabezado.map((_, i) => ({ width: [32, 34, 14, 14, 10][i] ?? 14 })),
      stickyRowsCount: 1,
      stickyColumnsCount: 2,
      autoFilter: { from: { row: 1, column: 1 }, to: { row: h.filas.length + 1, column: h.encabezado.length } },
    })),
  ).toBlob();
}

export function nombreDeArchivo(seccion: string, dia: string): string {
  return `notas-${paraArchivo(seccion) || 'seccion'}-${dia}.xlsx`;
}
