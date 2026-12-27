import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { anotar, guardarPredichas, leerPredichas } from './predicciones.ts';

describe('predicciones del laboratorio', () => {
  const datos = new Map<string, string>();
  beforeEach(() => {
    datos.clear();
    vi.stubGlobal('localStorage', {
      getItem: (k: string) => datos.get(k) ?? null,
      setItem: (k: string, v: string) => void datos.set(k, v),
    });
  });
  afterEach(() => vi.unstubAllGlobals());

  it('al repetir reemplaza la respuesta y no alarga la lista', () => {
    const lista = anotar(anotar([], 0, { acierto: false }), 1, { acierto: true });
    expect(anotar(lista, 0, { acierto: true, elegida: 'a' })).toEqual([
      { acierto: true, elegida: 'a' },
      { acierto: true },
    ]);
  });

  it('se recuerdan en el dispositivo, salvo en la vista del docente', () => {
    const predichas = { 'fase:plantea': [{ acierto: true, elegida: 'b' }] };
    guardarPredichas('k', predichas);
    expect(leerPredichas('k')).toEqual(predichas);
    guardarPredichas(null, predichas);
    expect(datos.size).toBe(1);
    expect(leerPredichas(null)).toEqual({});
  });

  it('ignora datos dañados', () => {
    datos.set('k', '{mal');
    expect(leerPredichas('k')).toEqual({});
    datos.set('k', '{"a":[1],"b":[{"acierto":false}]}');
    expect(leerPredichas('k')).toEqual({ b: [{ acierto: false }] });
  });
});
