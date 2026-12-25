import { depurarAvance, unirAvances, type Avance, type Certificacion } from '@pm/engine';
import type { SupabaseClient } from '@supabase/supabase-js';
import type { PaqueteCertificacion } from '../../../content/tipos.ts';
import { conReintentos } from './entregas.ts';

interface Publicada {
  clave: string;
  tema: number;
  unidad: number;
  titulo: string;
  /** Cada certificación se descarga solo al abrirla. */
  cargar: () => Promise<PaqueteCertificacion>;
}

const PUBLICADAS: readonly Publicada[] = [
  {
    clave: 'modelado-exponencial',
    tema: 8,
    unidad: 3,
    titulo: 'Modelado exponencial y su gráfica',
    cargar: () => import('../../../content/modelado-exponencial/index.ts').then((m) => m.paquete),
  },
];

export function certificacionDeTema(tema: number): Publicada | undefined {
  return PUBLICADAS.find((c) => c.tema === tema);
}

/** Con su título, que el estudiante no puede leer de la base de datos si el tema no está abierto. */
export function certificacionPorClave(clave: string): Publicada | undefined {
  return PUBLICADAS.find((c) => c.clave === clave);
}

/** Dónde se guarda el avance. El docente la recorre sin guardar nada. */
export interface Guardado {
  sb: SupabaseClient;
  seccionId: string;
  estudianteId: string;
}

const claveLocal = (g: Guardado, c: string) => `pm-avance:${g.estudianteId}:${g.seccionId}:${c}`;

/** Lista de retos → avance por fase. Ignora los que ya no existen. */
export function avanceDeRetos(certificacion: Certificacion, retos: readonly string[]): Avance {
  return depurarAvance(certificacion, Object.fromEntries(certificacion.fases.map((f) => [f.clave, retos])));
}

export function retosDeAvance(avance: Avance): string[] {
  return Object.values(avance).flat();
}

export function leerLocal(g: Guardado, certificacion: Certificacion): Avance {
  try {
    const v: unknown = JSON.parse(localStorage.getItem(claveLocal(g, certificacion.clave)) ?? '[]');
    return avanceDeRetos(certificacion, Array.isArray(v) ? v.filter((x) => typeof x === 'string') : []);
  } catch {
    return {};
  }
}

export function guardarLocal(g: Guardado, certificacion: Certificacion, avance: Avance): void {
  try {
    localStorage.setItem(claveLocal(g, certificacion.clave), JSON.stringify(retosDeAvance(avance)));
  } catch {
    /* sin almacenamiento local: el avance se guarda solo en el servidor */
  }
}

/** Envía el avance y devuelve la unión con lo que ya había en el servidor. */
export async function sincronizar(g: Guardado, certificacion: Certificacion, avance: Avance): Promise<Avance> {
  const retos = await conReintentos(async () => {
    const { data, error } = await g.sb.rpc('registrar_avance', {
      p_seccion: g.seccionId,
      p_certificacion: certificacion.clave,
      p_retos: retosDeAvance(avance),
    });
    if (error) throw new Error(error.message);
    return (data ?? []) as string[];
  });
  return unirAvances(certificacion, avance, avanceDeRetos(certificacion, retos));
}

/** Certificaciones empezadas en una sección: clave → si está completa. */
export async function cargarCompletadas(
  sb: SupabaseClient,
  seccionId: string,
  estudianteId: string,
): Promise<ReadonlyMap<string, boolean>> {
  const { data, error } = await sb
    .from('avances')
    .select('certificacion, completado_en')
    .match({ seccion_id: seccionId, estudiante_id: estudianteId });
  if (error) throw new Error(error.message);
  const filas = (data ?? []) as { certificacion: string; completado_en: string | null }[];
  return new Map(filas.map((f) => [f.certificacion, f.completado_en !== null]));
}
