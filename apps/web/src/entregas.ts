import type { SupabaseClient } from '@supabase/supabase-js';
import { nombrePropio } from './datos.ts';
import { CLAVE_VACIA, type Clave, type ContenidoEjercicio, type Ejercicio } from './ejercicios.ts';

const ALMACEN = 'entregas';
const LISTA_MAXIMA = 200;

export interface Entrega {
  id: string;
  seccion_id: string;
  estudiante_id: string;
  /** Vacío si el ejercicio se borró después de la entrega. */
  ejercicio_id: string | null;
  tema: number;
  titulo: string;
  enunciado: string;
  preguntas: string[];
  fotos: string[];
  enviado_en: string;
  /** Cuándo el estudiante cerró su envío. Vacío: todavía puede cambiar las fotos. */
  confirmado_en: string | null;
  nota: number | null;
  comentario: string;
  calificado_en: string | null;
}

export interface EntregaDocente extends Entrega {
  estudiante: string;
  seccion: string;
}

const CAMPOS =
  'id, seccion_id, estudiante_id, ejercicio_id, tema, titulo, enunciado, preguntas, fotos, enviado_en, confirmado_en, nota, comentario, calificado_en';

const MENSAJES: Record<string, string> = {
  ejercicio_cerrado: 'Este ejercicio ya está cerrado. Habla con tu docente si necesitas más tiempo.',
  ya_calificada: 'Tu docente ya calificó esta entrega y no se puede cambiar.',
  ya_confirmada: 'Ya confirmaste este envío y no se puede cambiar. Si hay un problema, habla con tu docente.',
  fotos_no_validas: 'No se recibieron bien las fotos. Vuelve a elegirlas e inténtalo otra vez.',
  sin_consentimiento: 'Primero debes aceptar el aviso de privacidad.',
  entrega_cambiada: 'El estudiante cambió sus fotos mientras revisabas. Vuelve a la lista para ver la versión nueva.',
  nota_no_valida: 'La nota debe ser un número entero de 0 a 20.',
  sin_permiso: 'No tienes permiso para calificar esta entrega.',
};

function falla(error: { message: string } | null): void {
  if (error) throw new Error(MENSAJES[error.message] ?? error.message);
}

/** Lee la nota escrita. Solo enteros de 0 a 20; cualquier otra cosa no vale. */
export function leerNota(texto: string): number | null {
  const t = texto.trim();
  if (!/^\d{1,2}$/.test(t)) return null;
  const n = Number(t);
  return n <= 20 ? n : null;
}

/** Comentarios ya usados, del más repetido al menos, para no volver a escribirlos. */
export function comentariosFrecuentes(comentarios: readonly string[], maximo = 10): string[] {
  const veces = new Map<string, number>();
  for (const c of comentarios) {
    const t = c.trim();
    if (t) veces.set(t, (veces.get(t) ?? 0) + 1);
  }
  return [...veces]
    .sort((a, b) => b[1] - a[1])
    .slice(0, maximo)
    .map(([t]) => t);
}

export function fechaHora(iso: string): string {
  return new Date(iso).toLocaleString('es-PE', {
    day: 'numeric',
    month: 'short',
    hour: 'numeric',
    minute: '2-digit',
    timeZone: 'America/Lima',
  });
}

/** El ejercicio tal como estaba cuando se entregó. */
export function contenidoDeEntrega(e: Entrega, clave: Clave = CLAVE_VACIA): ContenidoEjercicio {
  return {
    tema: e.tema,
    carrera: null,
    dificultad: 'basico',
    titulo: e.titulo,
    referencia: '',
    enunciado: e.enunciado,
    preguntas: e.preguntas,
    clave,
  };
}

/** Repite una operación de red si falla, con esperas cada vez más largas. */
export async function conReintentos<T>(hacer: () => Promise<T>, esperas: readonly number[] = [1000, 3000]): Promise<T> {
  for (let i = 0; ; i++) {
    try {
      return await hacer();
    } catch (e) {
      const espera = esperas[i];
      if (espera === undefined) throw e;
      await new Promise((r) => setTimeout(r, espera));
    }
  }
}

// ---------------------------------------------------------------- Estudiante

/** Ejercicios abiertos de un tema. El servidor decide cuáles; la clave nunca se pide ni llega. */
export async function ejerciciosDeTema(sb: SupabaseClient, tema: number): Promise<Omit<Ejercicio, 'clave'>[]> {
  const { data, error } = await sb
    .from('ejercicios')
    .select('id, docente_id, reemplaza, tema, carrera, dificultad, titulo, referencia, enunciado, preguntas')
    .eq('tema', tema)
    .order('dificultad')
    .order('titulo')
    .order('id');
  falla(error);
  return (data ?? []) as Omit<Ejercicio, 'clave'>[];
}

/** Qué ejercicios tiene abiertos el estudiante, sin el enunciado, en el mismo orden en que los resuelve. */
export async function ejerciciosAbiertos(sb: SupabaseClient): Promise<{ id: string; tema: number }[]> {
  const { data, error } = await sb
    .from('ejercicios')
    .select('id, tema, dificultad, titulo')
    .order('dificultad')
    .order('titulo')
    .order('id');
  falla(error);
  return (data ?? []) as { id: string; tema: number }[];
}

export type EstadoEjercicio = 'pendiente' | 'entregado' | 'confirmado' | 'calificado';

export function estadoEjercicio(entrega: Pick<Entrega, 'nota' | 'confirmado_en'> | undefined): EstadoEjercicio {
  if (!entrega) return 'pendiente';
  if (entrega.nota !== null) return 'calificado';
  return entrega.confirmado_en === null ? 'entregado' : 'confirmado';
}

/** Cierra estos envíos: desde aquí el estudiante ya no cambia sus fotos. */
export async function confirmarEntregas(sb: SupabaseClient, ids: readonly string[]): Promise<void> {
  const { error } = await sb.rpc('confirmar_entregas', { p_entregas: ids });
  falla(error);
}

export async function misEntregas(sb: SupabaseClient, estudianteId: string, seccionId: string): Promise<Entrega[]> {
  const { data, error } = await sb
    .from('entregas')
    .select(CAMPOS)
    .match({ estudiante_id: estudianteId, seccion_id: seccionId })
    .order('enviado_en', { ascending: false });
  falla(error);
  return (data ?? []) as Entrega[];
}

/** Foto lista para subir. La ruta no cambia entre reintentos, así no se duplica. */
export interface FotoLista {
  ruta: string;
  blob: Blob;
  subida: boolean;
}

export function rutaDeFoto(seccionId: string, estudianteId: string): string {
  return `${seccionId}/${estudianteId}/${crypto.randomUUID()}.jpg`;
}

async function subirFoto(sb: SupabaseClient, foto: FotoLista): Promise<void> {
  if (foto.subida) return;
  await conReintentos(async () => {
    const { error } = await sb.storage.from(ALMACEN).upload(foto.ruta, foto.blob, { contentType: 'image/jpeg' });
    // Si la respuesta anterior se perdió en el camino, la foto ya está arriba.
    if (error && !/already exists|duplicate/i.test(error.message)) throw new Error(error.message);
  });
  foto.subida = true;
}

export async function entregar(
  sb: SupabaseClient,
  p: { ejercicioId: string; seccionId: string; fotos: FotoLista[]; anteriores: readonly string[] },
): Promise<void> {
  for (const f of p.fotos) await subirFoto(sb, f);
  const { error } = await sb.rpc('entregar', {
    p_ejercicio: p.ejercicioId,
    p_seccion: p.seccionId,
    p_fotos: p.fotos.map((f) => f.ruta),
  });
  falla(error);
  // Las fotos reemplazadas ya no hacen falta. Si esto falla, la entrega igual quedó hecha.
  if (p.anteriores.length > 0) {
    try {
      await sb.storage.from(ALMACEN).remove([...p.anteriores]);
    } catch {
      /* se quedan guardadas, sin efecto para el estudiante */
    }
  }
}

/** Enlaces temporales (una hora) para ver las fotos, que son privadas. */
export async function enlacesDeFotos(sb: SupabaseClient, rutas: readonly string[]): Promise<string[]> {
  const { data, error } = await sb.storage.from(ALMACEN).createSignedUrls([...rutas], 3600);
  if (error) throw new Error(error.message);
  return data.map((d) => {
    if (!d.signedUrl) throw new Error('No se encontró una de las fotos.');
    return d.signedUrl;
  });
}

// ---------------------------------------------------------------- Docente

export interface FiltroEntregas {
  estado: 'pendientes' | 'calificadas';
  seccionId: string | null;
  tema: number | null;
}

export type Agrupacion = 'estudiante' | 'ejercicio';
export interface GrupoEntregas {
  clave: string;
  entregas: EntregaDocente[];
}

/** Junta las entregas sin cambiar su orden: el grupo que más espera va primero. */
export function agruparEntregas(lista: readonly EntregaDocente[], por: Agrupacion): GrupoEntregas[] {
  const grupos = new Map<string, EntregaDocente[]>();
  for (const e of lista) {
    const clave = por === 'estudiante' ? `${e.seccion_id}/${e.estudiante_id}` : (e.ejercicio_id ?? e.titulo);
    grupos.set(clave, [...(grupos.get(clave) ?? []), e]);
  }
  return [...grupos].map(([clave, entregas]) => ({ clave, entregas }));
}

/** Cuántas entregas hay con ese filtro, sin traerlas. */
export async function contarEntregas(sb: SupabaseClient, docenteId: string, f: FiltroEntregas): Promise<number> {
  let consulta = sb
    .from('entregas')
    .select('id, secciones!inner(docente_id)', { count: 'exact', head: true })
    .eq('secciones.docente_id', docenteId);
  if (f.seccionId) consulta = consulta.eq('seccion_id', f.seccionId);
  if (f.tema) consulta = consulta.eq('tema', f.tema);
  const { count, error } = await (f.estado === 'pendientes'
    ? consulta.is('nota', null)
    : consulta.not('nota', 'is', null));
  falla(error);
  return count ?? 0;
}

async function nombresDeMoodle(sb: SupabaseClient, docenteId: string): Promise<Map<string, string>> {
  const { data, error } = await sb
    .from('matriculas')
    .select('estudiante_id, correo, nombres_moodle, secciones!inner(docente_id)')
    .eq('secciones.docente_id', docenteId)
    .not('estudiante_id', 'is', null);
  falla(error);
  type Fila = { estudiante_id: string; correo: string; nombres_moodle: string | null };
  return new Map(((data ?? []) as unknown as Fila[]).map((m) => [m.estudiante_id, m.nombres_moodle || m.correo]));
}

/** Pendientes: la más antigua primero. Calificadas: la más reciente primero. */
export async function entregasParaCalificar(
  sb: SupabaseClient,
  docenteId: string,
  f: FiltroEntregas,
): Promise<{ lista: EntregaDocente[]; total: number }> {
  let consulta = sb
    .from('entregas')
    .select(
      `${CAMPOS}, secciones!inner(nombre, docente_id), perfiles!entregas_estudiante_id_fkey(nombres, apellidos)`,
      {
        count: 'exact',
      },
    )
    .eq('secciones.docente_id', docenteId);
  if (f.seccionId) consulta = consulta.eq('seccion_id', f.seccionId);
  if (f.tema) consulta = consulta.eq('tema', f.tema);
  consulta =
    f.estado === 'pendientes'
      ? consulta.is('nota', null).order('enviado_en', { ascending: true })
      : consulta.not('nota', 'is', null).order('calificado_en', { ascending: false });
  const { data, error, count } = await consulta.limit(LISTA_MAXIMA);
  falla(error);
  type Fila = Entrega & {
    secciones: { nombre: string };
    perfiles: { nombres: string; apellidos: string } | null;
  };
  const filas = (data ?? []) as unknown as Fila[];
  const nombreDe = (p: Fila['perfiles']) => (p ? `${p.nombres} ${p.apellidos}`.trim() : '');
  // Quien ingresa con el enlace por correo no trae nombre: se usa el de la lista de Moodle.
  const deMoodle = filas.some((x) => !nombreDe(x.perfiles))
    ? await nombresDeMoodle(sb, docenteId)
    : new Map<string, string>();
  const lista = filas.map(({ secciones, perfiles, ...e }) => ({
    ...e,
    seccion: secciones.nombre,
    estudiante: nombrePropio(nombreDe(perfiles) || deMoodle.get(e.estudiante_id) || '') || 'Estudiante sin nombre',
  }));
  return { lista, total: count ?? lista.length };
}

/** Cuántas entregas esperan nota en cada sección del docente. */
export async function pendientesPorSeccion(
  sb: SupabaseClient,
  docenteId: string,
): Promise<ReadonlyMap<string, number>> {
  const { data, error } = await sb
    .from('entregas')
    .select('seccion_id, secciones!inner(docente_id)')
    .eq('secciones.docente_id', docenteId)
    .is('nota', null);
  falla(error);
  const conteo = new Map<string, number>();
  for (const { seccion_id: s } of (data ?? []) as { seccion_id: string }[]) conteo.set(s, (conteo.get(s) ?? 0) + 1);
  return conteo;
}

export async function claveDeEjercicio(sb: SupabaseClient, ejercicioId: string | null): Promise<Clave> {
  if (!ejercicioId) return CLAVE_VACIA;
  const { data, error } = await sb
    .from('ejercicio_claves')
    .select('datos, variables, resolucion, interpretacion')
    .eq('ejercicio_id', ejercicioId)
    .maybeSingle();
  falla(error);
  return (data as Clave | null) ?? CLAVE_VACIA;
}

export async function comentariosUsados(sb: SupabaseClient, docenteId: string): Promise<string[]> {
  const { data, error } = await sb
    .from('entregas')
    .select('comentario')
    .eq('calificado_por', docenteId)
    .neq('comentario', '')
    .order('calificado_en', { ascending: false })
    .limit(300);
  falla(error);
  return comentariosFrecuentes(((data ?? []) as { comentario: string }[]).map((d) => d.comentario));
}

/** Permite que el estudiante vuelva a cambiar las fotos de un envío confirmado que aún no tiene nota. */
export async function reabrirEntrega(sb: SupabaseClient, id: string): Promise<void> {
  const { error } = await sb.rpc('reabrir_entrega', { p_entrega: id });
  falla(error);
}

export async function calificar(
  sb: SupabaseClient,
  e: Pick<Entrega, 'id' | 'enviado_en'>,
  nota: number,
  comentario: string,
): Promise<void> {
  const { error } = await sb.rpc('calificar_entrega', {
    p_entrega: e.id,
    p_nota: nota,
    p_comentario: comentario,
    p_enviado_en: e.enviado_en,
  });
  falla(error);
}
