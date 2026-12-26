import { useEffect } from 'react';
import type { Guardado } from './certificaciones.ts';

/** El servidor da por desconectado a quien no avisa en 60 s: así, un aviso perdido no lo saca. */
const CADA_MS = 25_000;

/**
 * Avisa que la certificación está abierta y a la vista, para que el docente sepa quién está conectado (ADR-0019).
 * Al bloquear el celular o cambiar de aplicación deja de avisar. Si falla no se dice nada: no afecta el avance.
 */
export function usePresencia(guardado: Guardado | null, certificacion: string, activa: boolean): void {
  useEffect(() => {
    if (!guardado || !activa) return;
    const avisar = () => {
      if (document.hidden || !navigator.onLine) return;
      guardado.sb.rpc('avisar_presencia', { p_seccion: guardado.seccionId, p_certificacion: certificacion }).then(
        () => {},
        () => {},
      );
    };
    avisar();
    const reloj = setInterval(avisar, CADA_MS);
    document.addEventListener('visibilitychange', avisar);
    return () => {
      clearInterval(reloj);
      document.removeEventListener('visibilitychange', avisar);
    };
  }, [guardado, certificacion, activa]);
}
