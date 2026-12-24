import { describe, expect, it } from 'vitest';
import { diaPeru, estadoApertura, porUnidad, rangoDeDias, type Apertura } from './temas.ts';

const ahora = new Date('2027-01-19T12:00:00-05:00');
const apertura = (abre_en: string, cierra_en: string | null): Apertura => ({
  tema: 1,
  actividad: 'tutor',
  abre_en,
  cierra_en,
});

describe('estadoApertura', () => {
  it('sin apertura, está cerrada', () => {
    expect(estadoApertura(undefined, ahora)).toBe('cerrada');
  });
  it('distingue programada, abierta y terminada', () => {
    expect(estadoApertura(apertura('2027-01-20T00:00:00-05:00', null), ahora)).toBe('programada');
    expect(estadoApertura(apertura('2027-01-18T00:00:00-05:00', null), ahora)).toBe('abierta');
    expect(estadoApertura(apertura('2027-01-04T00:00:00-05:00', '2027-01-18T23:59:59-05:00'), ahora)).toBe('terminada');
  });
});

describe('fechas en hora del Perú', () => {
  it('a las 23:00 en Lima sigue siendo el mismo día, aunque en UTC ya sea el siguiente', () => {
    expect(diaPeru(new Date('2027-01-19T04:00:00Z'))).toBe('2027-01-18');
    expect(diaPeru(new Date('2027-01-19T04:00:00Z'), 14)).toBe('2027-02-01');
  });
  it('abrir y cerrar el mismo día deja ese día completo', () => {
    const r = rangoDeDias('2027-01-19', '2027-01-19');
    expect(estadoApertura(apertura(r.abre_en, r.cierra_en), new Date('2027-01-19T23:00:00-05:00'))).toBe('abierta');
    expect(estadoApertura(apertura(r.abre_en, r.cierra_en), new Date('2027-01-20T00:00:00-05:00'))).toBe('terminada');
  });
  it('sin fecha de cierre queda abierta', () => {
    expect(rangoDeDias('2027-01-19', '').cierra_en).toBeNull();
  });
});

describe('porUnidad', () => {
  it('agrupa los temas en orden', () => {
    const t = (numero: number, unidad: number) => ({
      numero,
      unidad,
      titulo: '',
      semana_presencial: 1,
      semana_semipresencial: 1,
    });
    expect(porUnidad([t(5, 2), t(1, 1), t(2, 1)]).map(([u, ts]) => [u, ts.map((x) => x.numero)])).toEqual([
      [1, [1, 2]],
      [2, [5]],
    ]);
  });
});
