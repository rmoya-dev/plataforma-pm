/** Dirección del programa principal en una página: cambia en cada publicación. */
export function programaDe(html: string): string | null {
  return /<script[^>]*type="module"[^>]*src="([^"]*\/assets\/[^"]+)"/.exec(html)?.[1] ?? null;
}

/** ¿El sitio ya publica un programa distinto del que está abierto? Sin conexión, no se sabe: `false`. */
export async function hayVersionNueva(): Promise<boolean> {
  const abierto = programaDe(document.head.innerHTML);
  if (!abierto) return false;
  try {
    const publicado = programaDe(await (await fetch('/', { cache: 'no-store' })).text());
    return publicado !== null && publicado !== abierto;
  } catch {
    return false;
  }
}
