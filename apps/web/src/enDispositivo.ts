/** Lo que no lleva nota ni pasa por el servidor se recuerda solo en este dispositivo. Sin clave no se guarda. */
export function leerTexto(clave: string | null): string | null {
  try {
    return clave && localStorage.getItem(clave);
  } catch {
    return null;
  }
}

export function guardarTexto(clave: string | null, texto: string): void {
  try {
    if (clave) localStorage.setItem(clave, texto);
  } catch {
    /* sin almacenamiento local: dura mientras la página esté abierta */
  }
}
