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

/** Lo mismo que ve el docente, pero solo lo propio y sin las unidades que aún no empiezan. */
export async function miAvance(sb: SupabaseClient, seccionId: string): Promise<ResumenUnidad[]> {
  const { data, error } = await sb.rpc('mi_avance', { p_seccion: seccionId });
  falla(error);
  return ((data ?? []) as ResumenUnidad[]).filter((u) => u.exigidos > 0 || u.entregados > 0 || u.certificaciones > 0);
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

/** La unidad más avanzada con algo abierto: la que el docente suele querer ver. */
export function unidadActual(filas: readonly FilaRegistro[]): number {
  const conAlgo = filas.flatMap((f) => f.unidades.filter((u) => u.exigidos > 0 || u.entregados > 0));
  return Math.max(1, ...conAlgo.map((u) => u.unidad));
}

export function conUnDecimal(n: number | null): string {
  return n === null ? '—' : n.toFixed(1);
}

// ---------------------------------------------------------------- Descarga

/** Una celda que empieza con estos signos podría ejecutarse como fórmula al abrir el archivo. */
function celda(valor: string | number | null): string {
  if (valor === null) return '';
  if (typeof valor === 'number') return String(valor);
  const seguro = /^[=+\-@\t\r]/.test(valor) ? `'${valor}` : valor;
  return /[",\r\n]/.test(seguro) ? `"${seguro.replaceAll('"', '""')}"` : seguro;
}

/** Registro completo, las cuatro unidades, para Excel o Google Sheets. */
export function csvDeRegistro(filas: readonly FilaRegistro[]): string {
  const encabezado = ['Nombre', 'Correo', 'Carrera', 'Grupo', 'Ingresó'];
  for (const u of [1, 2, 3, 4]) {
    encabezado.push(
      `U${u} Ejercicios exigidos`,
      `U${u} Calificados`,
      `U${u} Por calificar`,
      `U${u} Avance (%)`,
      `U${u} Promedio`,
      `U${u} Nota ajustada`,
      `U${u} Certificaciones completas`,
    );
  }
  const lineas = filas.map((f) => [
    f.nombre,
    f.correo,
    f.carrera ? NOMBRE_CARRERA[f.carrera] : null,
    f.grupo,
    f.estudiante_id ? 'Sí' : 'No',
    ...[1, 2, 3, 4].flatMap((n) => {
      const u = f.unidades.find((x) => x.unidad === n);
      return u
        ? [
            u.exigidos,
            u.calificados,
            u.entregados - u.calificados,
            u.avance,
            u.promedio,
            u.nota_ajustada,
            u.certificaciones_completas,
          ]
        : [null, null, null, null, null, null, null];
    }),
  ]);
  // La marca inicial hace que Excel lea bien las tildes.
  return '\uFEFF' + [encabezado, ...lineas].map((l) => l.map(celda).join(',')).join('\r\n') + '\r\n';
}

export function nombreDeArchivo(seccion: string, dia: string): string {
  return `notas-${paraArchivo(seccion) || 'seccion'}-${dia}.csv`;
}
