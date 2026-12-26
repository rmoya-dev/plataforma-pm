import { readdirSync, readFileSync } from 'node:fs';
import { expect, it } from 'vitest';

const carpeta = new URL('.', import.meta.url);

/** Clases que un archivo define por su cuenta: `.clase {`, sin otra que la acompañe. */
function clasesDe(archivo: string): Set<string> {
  const texto = readFileSync(new URL(archivo, carpeta), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
  return new Set([...texto.matchAll(/(?<=^|[},])\s*\.([\w-]+)\s*(?=[,{])/g)].map((m) => m[1] ?? ''));
}

it('ninguna clase se define en dos archivos de estilos: la última cambiaría pantallas ajenas', () => {
  const duenos = new Map<string, string[]>();
  for (const archivo of readdirSync(carpeta).filter((a) => a.endsWith('.css'))) {
    for (const clase of clasesDe(archivo)) duenos.set(clase, [...(duenos.get(clase) ?? []), archivo]);
  }
  expect(duenos.size).toBeGreaterThan(100);
  expect([...duenos].filter(([, archivos]) => archivos.length > 1)).toEqual([]);
});
