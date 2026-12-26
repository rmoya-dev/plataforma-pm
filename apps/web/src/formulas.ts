import katex from 'katex';

/** Fórmulas entre signos $ que KaTeX no puede dibujar, por ejemplo por una llave sin cerrar. */
export function formulasConError(textos: readonly string[]): string[] {
  const malas = new Set<string>();
  for (const t of textos) {
    for (const [, tex = ''] of t.matchAll(/\$([^$]+)\$/g)) {
      try {
        katex.renderToString(tex, { strict: 'ignore' });
      } catch {
        malas.add(tex);
      }
    }
  }
  return [...malas];
}
