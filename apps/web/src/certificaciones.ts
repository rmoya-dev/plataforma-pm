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

export const PUBLICADAS: readonly Publicada[] = [
  {
    clave: 'ecuaciones-lineales',
    tema: 1,
    unidad: 1,
    titulo: 'Ecuaciones lineales',
    cargar: () => import('../../../content/ecuaciones-lineales/index.ts').then((m) => m.paquete),
  },
  {
    clave: 'ecuaciones-cuadraticas',
    tema: 2,
    unidad: 1,
    titulo: 'Ecuaciones cuadráticas',
    cargar: () => import('../../../content/ecuaciones-cuadraticas/index.ts').then((m) => m.paquete),
  },
  {
    clave: 'ingreso-costo-utilidad',
    tema: 3,
    unidad: 1,
    titulo: 'Ingreso, costo y utilidad',
    cargar: () => import('../../../content/ingreso-costo-utilidad/index.ts').then((m) => m.paquete),
  },
  {
    clave: 'maximos-minimos',
    tema: 4,
    unidad: 1,
    titulo: 'Máximos y mínimos',
    cargar: () => import('../../../content/maximos-minimos/index.ts').then((m) => m.paquete),
  },
  {
    clave: 'sistemas-metodos',
    tema: 5,
    unidad: 2,
    titulo: 'Sistemas de ecuaciones: métodos',
    cargar: () => import('../../../content/sistemas-metodos/index.ts').then((m) => m.paquete),
  },
  {
    clave: 'dos-incognitas',
    tema: 6,
    unidad: 2,
    titulo: 'Aplicaciones con dos incógnitas',
    cargar: () => import('../../../content/dos-incognitas/index.ts').then((m) => m.paquete),
  },
  {
    clave: 'tres-incognitas',
    tema: 7,
    unidad: 2,
    titulo: 'Aplicaciones con tres incógnitas',
    cargar: () => import('../../../content/tres-incognitas/index.ts').then((m) => m.paquete),
  },
  {
    clave: 'modelado-exponencial',
    tema: 8,
    unidad: 3,
    titulo: 'Modelado exponencial y su gráfica',
    cargar: () => import('../../../content/modelado-exponencial/index.ts').then((m) => m.paquete),
  },
  {
    clave: 'crecimiento-poblacional',
    tema: 9,
    unidad: 3,
    titulo: 'Crecimiento poblacional',
    cargar: () => import('../../../content/crecimiento-poblacional/index.ts').then((m) => m.paquete),
  },
  {
    clave: 'interes-compuesto',
    tema: 10,
    unidad: 3,
    titulo: 'Interés compuesto',
    cargar: () => import('../../../content/interes-compuesto/index.ts').then((m) => m.paquete),
  },
  {
    clave: 'interes-continuo',
    tema: 11,
    unidad: 3,
    titulo: 'Interés compuesto continuo',
    cargar: () => import('../../../content/interes-continuo/index.ts').then((m) => m.paquete),
  },
  {
    clave: 'logaritmos',
    tema: 12,
    unidad: 4,
    titulo: 'Logaritmos: modelado y gráfica',
    cargar: () => import('../../../content/logaritmos/index.ts').then((m) => m.paquete),
  },
  {
    clave: 'interes-periodo-tiempo',
    tema: 13,
    unidad: 4,
    titulo: 'Interés compuesto: periodo de tiempo',
    cargar: () => import('../../../content/interes-periodo-tiempo/index.ts').then((m) => m.paquete),
  },
  {
    clave: 'poblacion-tiempo',
    tema: 14,
    unidad: 4,
    titulo: 'Crecimiento poblacional: cálculo del tiempo',
    cargar: () => import('../../../content/poblacion-tiempo/index.ts').then((m) => m.paquete),
  },
];

/** Todas tienen los mismos: lo comprueba content/paquetes.test.ts. */
export const RETOS_POR_CERTIFICACION = 9;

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

export interface Progreso {
  completa: boolean;
  retos: number;
}

/** Certificaciones empezadas en una sección, por su clave. */
export async function cargarProgreso(
  sb: SupabaseClient,
  seccionId: string,
  estudianteId: string,
): Promise<ReadonlyMap<string, Progreso>> {
  const { data, error } = await sb
    .from('avances')
    .select('certificacion, completado_en, retos')
    .match({ seccion_id: seccionId, estudiante_id: estudianteId });
  if (error) throw new Error(error.message);
  const filas = (data ?? []) as { certificacion: string; completado_en: string | null; retos: string[] }[];
  return new Map(filas.map((f) => [f.certificacion, { completa: f.completado_en !== null, retos: f.retos.length }]));
}
