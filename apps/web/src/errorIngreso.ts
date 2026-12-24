/**
 * Mensaje para la persona cuando Google o el enlace del correo la devuelven con un error.
 * Supabase lo agrega a la dirección, en la consulta o después de «#». Nunca se muestra el texto recibido:
 * cualquiera podría escribir uno falso en un enlace.
 */
export function errorDeIngreso(direccion: string): string | null {
  const url = new URL(direccion);
  const partes = [url.searchParams, new URLSearchParams(url.hash.slice(1))];
  const p = partes.find((x) => x.has('error') || x.has('error_code'));
  if (!p) return null;
  const detalle = `${p.get('error_code') ?? ''} ${p.get('error_description') ?? ''}`.toLowerCase();
  if (detalle.includes('otp_expired')) return 'El enlace ya venció o ya se usó. Pide uno nuevo.';
  if (/correo institucional|dominio_no_permitido|database error saving new user/.test(detalle))
    return 'Esa cuenta no es de la Universidad. Ingresa con tu correo institucional.';
  if (p.get('error') === 'access_denied') return 'No se completó el ingreso. Inténtalo de nuevo.';
  return 'No se pudo ingresar. Inténtalo de nuevo en unos minutos.';
}

/** Mensaje en español para un error al pedir el enlace o al abrir Google. */
export function errorAlPedir(e: { message: string; status?: number | undefined; code?: string | undefined }): string {
  if (e.status === 429 || e.code === 'over_email_send_rate_limit')
    return 'Se pidieron muchos enlaces seguidos. Espera unos minutos e inténtalo de nuevo.';
  if (/institucional/i.test(e.message)) return 'Usa tu correo institucional para ingresar.';
  if (!e.status) return 'Sin conexión. Revisa tu internet e inténtalo de nuevo.';
  return 'No se pudo ingresar. Inténtalo de nuevo en unos minutos.';
}

/** La dirección sin los datos del error, para que no reaparezca al recargar. */
export function sinError(direccion: string): string {
  return new URL(direccion).pathname;
}
