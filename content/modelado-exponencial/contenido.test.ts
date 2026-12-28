import { readFileSync } from 'node:fs';
import { evaluarPaso, resumirAvance, totalesPorFase, validarCertificacion } from '@pm/engine';
import { expect, it } from 'vitest';
import { valorEn } from '../tipos.ts';
import { paquete } from './index.ts';

const { contenido, respuestas, graficas, teoria } = paquete;
const retos = contenido.fases.flatMap((f) => f.retos);

it('contenido y respuestas encajan', () => {
  expect(validarCertificacion(contenido, respuestas)).toEqual([]);
});

it('es corta y el nivel final pide todos los XP', () => {
  expect(retos.length).toBeGreaterThanOrEqual(6);
  expect(retos.length).toBeLessThanOrEqual(10);
  expect(resumirAvance(totalesPorFase(contenido), {}).xpMaximo).toBe(contenido.niveles.at(-1)?.xpMinimo);
});

it('los números coinciden con sus curvas', () => {
  const en = (reto: string, x: number) => {
    const f = graficas[reto]?.trazos[0]?.funcion;
    if (!f) throw new Error(reto);
    return valorEn(f, x);
  };
  expect(en('peritaje', 8)).toBeCloseTo(7.52, 2);
  expect(en('peritaje', 0)).toBeCloseTo(82.89, 2);
  expect(en('peritaje', 14.72)).toBeCloseTo(1, 1);
  expect(en('practicante', 3)).toBeCloseTo(33.7, 2);
  expect(en('rumor', 0)).toBe(50);
  expect(en('testigo', 0)).toBe(100);
  expect(en('testigo', 60)).toBeCloseTo(40, 6);
});

it('acepta la respuesta redondeada y rechaza la de 1 centésima más', () => {
  const paso = retos.find((r) => r.clave === 'peritaje')?.pasos.find((p) => p.clave === 'evalua');
  const clave = respuestas.retos.peritaje?.pasos.evalua;
  if (!paso || !clave) throw new Error('falta el paso');
  expect(evaluarPaso(paso, clave, { tipo: 'numero', texto: '7,52' }).estado).toBe('correcta');
  expect(evaluarPaso(paso, clave, { tipo: 'numero', texto: '7.53' }).estado).toBe('incorrecta');
});

it('la teoría no tiene fórmulas crudas y cubre cada fase', () => {
  expect(Object.keys(teoria)).toEqual(contenido.fases.map((f) => f.clave));
  // Las fórmulas en grande (`tex`) son LaTeX puro, sin los signos de dólar.
  const fuera = JSON.stringify(teoria, (k, v: unknown) => (k === 'tex' ? undefined : v)).replace(/\$[^$]+\$/g, '');
  expect(fuera).not.toMatch(/[$^\\]/);
});

it('la base de datos conoce los mismos retos', () => {
  const sql = readFileSync(new URL('../../supabase/migrations/20261224020000_avances.sql', import.meta.url), 'utf8');
  expect(sql).toContain(`('${contenido.clave}', 8, array[${retos.map((r) => `'${r.clave}'`).join(', ')}])`);
});
