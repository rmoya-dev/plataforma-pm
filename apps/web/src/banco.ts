import type { SupabaseClient } from '@supabase/supabase-js';
import { CLAVE_VACIA, type Clave, type ContenidoEjercicio, type Ejercicio } from './ejercicios.ts';

function falla(error: { message: string } | null): void {
  if (error) throw new Error(error.message);
}

/** Banco base más los ejercicios propios del docente, con sus claves, y los que ocultó. */
export async function cargarBanco(
  sb: SupabaseClient,
  docenteId: string,
): Promise<{ ejercicios: Ejercicio[]; ocultos: Set<string> }> {
  const [ej, oc] = await Promise.all([
    sb
      .from('ejercicios')
      .select(
        'id, docente_id, reemplaza, tema, carrera, dificultad, titulo, referencia, enunciado, preguntas, ejercicio_claves(datos, variables, resolucion, interpretacion)',
      )
      .or(`docente_id.is.null,docente_id.eq.${docenteId}`),
    sb.from('ejercicios_ocultos').select('ejercicio_id'),
  ]);
  falla(ej.error);
  falla(oc.error);
  type Fila = Omit<Ejercicio, 'clave'> & { ejercicio_claves: Clave | null };
  return {
    ejercicios: ((ej.data ?? []) as unknown as Fila[]).map(({ ejercicio_claves, ...e }) => ({
      ...e,
      clave: ejercicio_claves ?? CLAVE_VACIA,
    })),
    ocultos: new Set(((oc.data ?? []) as { ejercicio_id: string }[]).map((o) => o.ejercicio_id)),
  };
}

/** `id`: edita ese ejercicio. `reemplaza`: crea la versión propia de uno del banco base. `base`: va al banco base. */
export interface Destino {
  id?: string;
  reemplaza?: string;
  base?: boolean;
}

/** Devuelve el identificador del ejercicio guardado. */
export async function guardarEjercicio(sb: SupabaseClient, e: ContenidoEjercicio, destino: Destino): Promise<string> {
  const { data, error } = await sb.rpc('guardar_ejercicio', { p: { ...e, ...destino } });
  if (error?.code === '23505')
    throw new Error('Ya tienes una versión de este ejercicio. Vuelve a la lista para ver los cambios más recientes.');
  falla(error);
  return data as string;
}

/** Guarda todos o ninguno. */
export async function guardarVarios(
  sb: SupabaseClient,
  lista: readonly ContenidoEjercicio[],
  base: boolean,
): Promise<number> {
  const { data, error } = await sb.rpc('guardar_ejercicios', { p_lista: lista.map((e) => ({ ...e, base })) });
  falla(error);
  return data as number;
}

export async function ocultarEjercicios(sb: SupabaseClient, docenteId: string, ids: readonly string[]): Promise<void> {
  const { error } = await sb
    .from('ejercicios_ocultos')
    .upsert(ids.map((id) => ({ docente_id: docenteId, ejercicio_id: id })));
  falla(error);
}

export async function restaurarEjercicio(sb: SupabaseClient, docenteId: string, id: string): Promise<void> {
  const { error } = await sb.from('ejercicios_ocultos').delete().match({ docente_id: docenteId, ejercicio_id: id });
  falla(error);
}

/** Entregas que el docente puede ver, por ejercicio. */
export async function contarEntregas(sb: SupabaseClient, docenteId: string): Promise<Map<string, number>> {
  const { data, error } = await sb
    .from('ejercicios')
    .select('id, entregas(count)')
    .or(`docente_id.is.null,docente_id.eq.${docenteId}`);
  if (error) throw new Error('No se pudo comprobar si hay entregas. Vuelve a intentarlo.');
  const filas = data as unknown as { id: string; entregas: { count: number }[] }[];
  return new Map(filas.map((f) => [f.id, f.entregas[0]?.count ?? 0]));
}

/**
 * Borra los ejercicios y sus claves. Las entregas conservan su copia del enunciado y su nota.
 * Devuelve cuántos borró.
 */
export async function eliminarEjercicios(sb: SupabaseClient, ids: readonly string[]): Promise<number> {
  let borrados = 0;
  // Los identificadores viajan en la dirección, que tiene un largo máximo.
  for (let i = 0; i < ids.length; i += 100) {
    const { data, error } = await sb
      .from('ejercicios')
      .delete()
      .in('id', ids.slice(i, i + 100))
      .select('id');
    falla(error);
    borrados += data?.length ?? 0;
  }
  // Sin permiso, la base no da error: simplemente no borra nada.
  if (borrados === 0) throw new Error('No se eliminó: ya no existe o no tienes permiso.');
  return borrados;
}

/** Descarta la versión propia: las secciones del docente vuelven a ver el original. */
export async function volverAlOriginal(sb: SupabaseClient, version: Ejercicio): Promise<void> {
  if (!version.reemplaza) throw new Error('Este ejercicio no tiene un original.');
  const { error } = await sb.from('ejercicios').delete().eq('id', version.id);
  falla(error);
}
