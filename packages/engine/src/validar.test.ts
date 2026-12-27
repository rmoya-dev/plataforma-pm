import { describe, expect, it } from 'vitest';
import type { ClavePaso } from './contenido.ts';
import type { Certificacion, ClaveCertificacion } from './contenido.ts';
import { CLAVE_EJEMPLO, EJEMPLO } from './ejemplo.fixture.ts';
import { validarCertificacion } from './validar.ts';

/** Copia modificable para introducir un error. */
type Mutable<T> = T extends object ? { -readonly [K in keyof T]: Mutable<T[K]> } : T;

function copiar<T>(valor: T): T {
  return JSON.parse(JSON.stringify(valor)) as T;
}

function existe<T>(valor: T | undefined): T {
  if (valor === undefined) throw new Error('Falta en el ejemplo');
  return valor;
}

function conError(romper: (c: Mutable<Certificacion>, k: Mutable<ClaveCertificacion>) => void): string {
  const c = copiar(EJEMPLO) as Mutable<Certificacion>;
  const k = copiar(CLAVE_EJEMPLO) as Mutable<ClaveCertificacion>;
  romper(c, k);
  return validarCertificacion(c, k).join('\n');
}

describe('validarCertificacion', () => {
  it('acepta un contenido correcto', () => {
    expect(validarCertificacion(EJEMPLO, CLAVE_EJEMPLO)).toEqual([]);
  });

  it('detecta claves de respuesta que faltan, sobran o no existen', () => {
    expect(conError((_, k) => delete k.retos['a1'])).toContain('«a1»: falta su clave');
    expect(conError((_, k) => (k.retos['zz'] = { pasos: {} }))).toContain('no existe: «zz»');
    expect(
      conError((_, k) => (k.retos['a1'] = { pasos: { p1: { tipo: 'opciones', correcta: 'q', explicacion: '' } } })),
    ).toContain('«q» no es una alternativa');
    expect(
      conError((_, k) => (k.retos['a1'] = { pasos: { p1: { tipo: 'numero', valor: 1, explicacion: '' } } })),
    ).toContain('el paso es «opciones» y su clave es «numero»');
  });

  it('detecta retos repetidos y niveles desordenados', () => {
    expect(conError((c) => c.fases.push({ ...copiar(existe(c.fases[1])), clave: 'tres' }))).toContain('«b1»');
    expect(conError((c) => c.niveles.reverse())).toContain('niveles');
  });

  it.each(['$x', 'x^2', '\\dfrac{1}{2}'])('detecta la fórmula cruda «%s»', (texto) => {
    expect(conError((c) => (c.titulo = texto))).toContain('contenido.titulo');
  });

  it('detecta mensajes de error que tocarían a la respuesta correcta', () => {
    const errores = (cambio: (p: ClavePaso) => ClavePaso) =>
      conError((_, k) => {
        for (const r of Object.values(k.retos))
          for (const [c, p] of Object.entries(r.pasos)) (r.pasos as Record<string, ClavePaso>)[c] = cambio(p);
      });
    expect(
      errores((p) => (p.tipo === 'opciones' ? { ...p, errores: { [p.correcta]: 'No.', zzz: 'No.' } } : p)),
    ).toContain('no es de una alternativa incorrecta');
    expect(
      errores((p) => (p.tipo === 'numero' ? { ...p, errores: [{ valor: p.valor, mensaje: 'No.' }] } : p)),
    ).toContain('se acepta como correcto');
  });

  it('detecta cuando el orden de las alternativas revela la respuesta', () => {
    const siempreIgual = conError((c, k) => {
      const { retos } = existe(c.fases[0]);
      const reto = existe(retos[0]);
      for (const clave of ['c1', 'c2']) {
        retos.push({ ...copiar(reto), clave });
        k.retos[clave] = copiar(existe(k.retos['a1']));
      }
    });
    expect(siempreIgual).toContain('misma posición');
  });
});
