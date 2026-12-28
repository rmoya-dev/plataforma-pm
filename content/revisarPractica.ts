import { describe, expect, it } from 'vitest';
import { azarCon, crearPractica } from './practica.ts';
import type { GeneradorPractica } from './tipos.ts';

/** Los números de un texto, en orden y sin signo. */
export const numeros = (t: string): number[] =>
  [...t.replace(/[\u00a0]|\\,(?=\d)/g, '').matchAll(/\d+(\.\d+)?/g)].map((m) => Number(m[0]));

/** Con signo: en `$x^{2}-7x+10=0$` da `-7` y `10`. No cuenta los exponentes. */
export const conSignos = (t: string): number[] =>
  [...t.replace(/\^\{\d+\}|[\u00a0]|\\,(?=\d)/g, '').matchAll(/-?\d+(\.\d+)?/g)].map((m) => Number(m[0]));

/** Resuelve otra vez el ejercicio a partir de lo que lee el estudiante: un número, o si una alternativa es correcta. */
export type Resolver = (relato: string, enunciado: string) => number | ((opcion: string) => boolean);

/** Prueba común: ninguna respuesta se da por buena solo porque la calculó el mismo generador. */
export function revisarPractica(
  tema: string,
  practica: Readonly<Record<string, readonly GeneradorPractica[]>>,
  resolver: Readonly<Record<string, Resolver>>,
) {
  describe(tema, () => {
    it('cada respuesta sale de resolver lo que dice el enunciado', () => {
      let semilla = 11;
      const azar = azarCon(() => (semilla = (semilla * 48271) % 2147483647) / 2147483647);
      const vistos = new Set<string>();
      for (const g of Object.values(practica).flat())
        for (let n = 0; n < 200; n++) {
          const { reto, clave } = crearPractica(g, azar);
          const paso = reto.pasos[0];
          const c = clave.pasos.practica;
          const donde = `${reto.titulo}: ${reto.relato} ${paso?.enunciado ?? ''}`;
          vistos.add(reto.titulo);
          const r = resolver[reto.titulo]?.(reto.relato, paso?.enunciado ?? '');
          if (typeof r === 'number' && c?.tipo === 'numero' && paso?.tipo === 'numero')
            expect(Math.abs(r - c.valor), `${donde} ${r}`).toBeLessThanOrEqual(0.5 * 10 ** -paso.decimales + 1e-9);
          else if (typeof r === 'function' && paso?.tipo === 'opciones')
            expect(
              paso.opciones.map((o) => r(o.texto)),
              donde + JSON.stringify(paso.opciones),
            ).toEqual([true, false, false, false]);
          else throw new Error(`sin comprobar: ${donde}`);
        }
      expect([...vistos].sort()).toEqual(Object.keys(resolver).sort());
    });
  });
}
