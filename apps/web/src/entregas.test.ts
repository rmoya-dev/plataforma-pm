import { describe, expect, it, vi } from 'vitest';
import {
  agruparEntregas,
  comentariosFrecuentes,
  conReintentos,
  estadoEjercicio,
  type EntregaDocente,
  leerNota,
  rutaDeFoto,
} from './entregas.ts';
import { medidas } from './fotos.ts';

describe('estadoEjercicio', () => {
  it('distingue lo que falta, lo que espera nota y lo calificado, también con cero', () => {
    const hoy = '2027-01-01T00:00:00Z';
    expect(
      [
        undefined,
        { nota: null, confirmado_en: null },
        { nota: null, confirmado_en: hoy },
        { nota: 0, confirmado_en: null },
      ].map(estadoEjercicio),
    ).toEqual(['pendiente', 'entregado', 'confirmado', 'calificado']);
  });
});

describe('agruparEntregas', () => {
  const e = (id: string, estudiante_id: string, ejercicio_id: string) =>
    ({ id, estudiante_id, ejercicio_id, seccion_id: 's', titulo: 't' }) as EntregaDocente;
  const lista = [e('1', 'ana', 'x'), e('2', 'bruno', 'x'), e('3', 'ana', 'y')];
  const ids = (por: 'estudiante' | 'ejercicio') =>
    agruparEntregas(lista, por).map((g) => g.entregas.map((x) => x.id).join(''));
  it('respeta el orden de llegada dentro de cada grupo y entre grupos', () => {
    expect(ids('estudiante')).toEqual(['13', '2']);
    expect(ids('ejercicio')).toEqual(['12', '3']);
  });
});

describe('leerNota', () => {
  it('acepta enteros de 0 a 20', () => {
    expect(['0', ' 15 ', '20', '08'].map(leerNota)).toEqual([0, 15, 20, 8]);
  });
  it('rechaza lo demás en vez de adivinar', () => {
    expect(['', '21', '-1', '15.5', '15,5', '1 5', 'abc', '100'].map(leerNota)).toEqual(Array(8).fill(null));
  });
});

describe('comentariosFrecuentes', () => {
  it('ordena por uso, sin vacíos ni repetidos', () => {
    expect(comentariosFrecuentes(['B', 'A', ' A ', '', 'C'], 2)).toEqual(['A', 'B']);
  });
});

describe('medidas', () => {
  it('reduce al lado máximo y conserva la proporción', () => {
    expect(medidas(4000, 3000, 1800)).toEqual({ ancho: 1800, alto: 1350 });
    expect(medidas(3000, 4000, 1800)).toEqual({ ancho: 1350, alto: 1800 });
  });
  it('no agranda una foto pequeña', () => {
    expect(medidas(640, 480, 1800)).toEqual({ ancho: 640, alto: 480 });
  });
});

describe('conReintentos', () => {
  it('insiste hasta que funciona', async () => {
    const hacer = vi.fn().mockRejectedValueOnce(new Error('red')).mockResolvedValue('listo');
    await expect(conReintentos(hacer, [0, 0])).resolves.toBe('listo');
    expect(hacer).toHaveBeenCalledTimes(2);
  });
  it('al final avisa del error', async () => {
    const hacer = vi.fn().mockRejectedValue(new Error('red'));
    await expect(conReintentos(hacer, [0, 0])).rejects.toThrow('red');
    expect(hacer).toHaveBeenCalledTimes(3);
  });
});

it('la ruta de la foto dice sección y estudiante, nunca el correo', () => {
  expect(rutaDeFoto('s', 'e')).toMatch(/^s\/e\/[0-9a-f-]{36}\.jpg$/);
});
