import katex from 'katex';
import { useMemo } from 'react';

/** Únicas clases que una fórmula puede usar: resaltan el valor que el estudiante está moviendo. */
const CLASES = new Set(['valor-base', 'valor-k']);

/** Muestra una fórmula LaTeX con KaTeX. Todas las fórmulas de la plataforma pasan por aquí. */
export function Formula({ tex, bloque = false }: { tex: string; bloque?: boolean }) {
  const html = useMemo(
    () =>
      katex.renderToString(tex, {
        displayMode: bloque,
        throwOnError: false,
        strict: (codigo: string) => (codigo === 'htmlExtension' ? 'ignore' : 'warn'),
        trust: (c) => c.command === '\\htmlClass' && CLASES.has(c.class),
      }),
    [tex, bloque],
  );
  const Etiqueta = bloque ? 'div' : 'span';
  return <Etiqueta className="formula" dangerouslySetInnerHTML={{ __html: html }} />;
}
