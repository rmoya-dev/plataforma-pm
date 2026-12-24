import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { errorDeIngreso, sinError } from './errorIngreso.ts';

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const clavePublica = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as string | undefined;

// Se lee antes de crear el cliente, que también procesa la dirección.
export const ERROR_INGRESO = errorDeIngreso(window.location.href);
if (ERROR_INGRESO) window.history.replaceState(null, '', sinError(window.location.href));

/** Cliente de Supabase, o `null` si faltan las variables de entorno (ver `.env.example`). */
export const supabase: SupabaseClient | null =
  url && clavePublica
    ? createClient(url, clavePublica, {
        auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, flowType: 'pkce' },
      })
    : null;

/** Dominios con los que se puede ingresar (la verificación real la hace el servidor). */
export const DOMINIOS_PERMITIDOS: readonly string[] = (
  (import.meta.env.VITE_DOMINIOS_PERMITIDOS as string | undefined) ?? 'continental.edu.pe'
)
  .split(',')
  .map((d) => d.trim().toLowerCase())
  .filter(Boolean);

/** El inicio con Google se muestra solo cuando el proveedor está configurado en Supabase. */
export const GOOGLE_HABILITADO = import.meta.env.VITE_GOOGLE_HABILITADO === 'true';

/**
 * El enlace por correo necesita un servicio de correo propio en la nube: el de Supabase solo escribe al equipo
 * del proyecto. Se puede ocultar mientras no exista, pero solo si Google está disponible.
 */
export const CORREO_HABILITADO = !GOOGLE_HABILITADO || import.meta.env.VITE_CORREO_HABILITADO !== 'false';

export type EstadoServidor =
  { tipo: 'sin-configurar' } | { tipo: 'sin-conexion'; detalle: string } | { tipo: 'conectado'; version: number };

/** Lee la versión del esquema que declara la base de datos (`public.version_esquema()`). */
export async function consultarServidor(): Promise<EstadoServidor> {
  if (!supabase) return { tipo: 'sin-configurar' };
  try {
    const { data, error } = await supabase.rpc('version_esquema');
    if (error) return { tipo: 'sin-conexion', detalle: error.message };
    return { tipo: 'conectado', version: Number(data) };
  } catch (e) {
    return { tipo: 'sin-conexion', detalle: e instanceof Error ? e.message : String(e) };
  }
}
