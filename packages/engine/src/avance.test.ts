import { describe, expect, it } from 'vitest';
import {
  depurarAvance,
  estadosDeRetos,
  faseDesbloqueada,
  nivelActual,
  registrarReto,
  unirAvances,
  type Avance,
} from './avance.ts';
import { EJEMPLO } from './ejemplo.fixture.ts';
import { mezclar } from './mezclar.ts';

describe('avance', () => {
  it('suma 10 XP por reto, 25 más al completar la fase y nada si se repite', () => {
    const uno = registrarReto(EJEMPLO, {}, 'uno', 'a1');
    expect(uno).toEqual({ avance: { uno: ['a1'] }, xpGanado: 10 });
    const dos = registrarReto(EJEMPLO, uno.avance, 'uno', 'a2');
    expect(dos.xpGanado).toBe(35);
    expect(registrarReto(EJEMPLO, dos.avance, 'uno', 'a2')).toEqual({ avance: dos.avance, xpGanado: 0 });
    expect(uno.avance).toEqual({ uno: ['a1'] });
  });

  it('rechaza retos que no existen', () => {
    expect(() => registrarReto(EJEMPLO, {}, 'uno', 'b1')).toThrow(RangeError);
  });

  it('descarta fases y retos ajenos', () => {
    expect(depurarAvance(EJEMPLO, { uno: ['a1', 'a1', 'zz'], otra: ['a2'] })).toEqual({ uno: ['a1'] });
  });

  it('une dispositivos sin desmarcar nada', () => {
    expect(unirAvances(EJEMPLO, { uno: ['a2'] }, { uno: ['a1'], dos: ['b1'] })).toEqual({
      uno: ['a1', 'a2'],
      dos: ['b1'],
    });
  });

  it('abre una fase al completar la anterior o si ya tiene avance', () => {
    expect(faseDesbloqueada(EJEMPLO, {}, 'uno')).toBe(true);
    expect(faseDesbloqueada(EJEMPLO, { uno: ['a1'] }, 'dos')).toBe(false);
    expect(faseDesbloqueada(EJEMPLO, { uno: ['a1', 'a2'] }, 'dos')).toBe(true);
    expect(faseDesbloqueada(EJEMPLO, { dos: ['b1'] }, 'dos')).toBe(true);
    expect(faseDesbloqueada(EJEMPLO, {}, 'no-existe')).toBe(false);
  });

  it('deja activo solo el primer reto sin resolver', () => {
    const [fase] = EJEMPLO.fases;
    if (!fase) throw new Error('sin fases');
    expect(estadosDeRetos(fase, {})).toEqual({ a1: 'activo', a2: 'bloqueado' });
    expect(estadosDeRetos(fase, { uno: ['a1'] })).toEqual({ a1: 'resuelto', a2: 'activo' });
  });

  it('reserva el último nivel para quien completa todas las fases', () => {
    const casi: Avance = { uno: ['a1', 'a2'] };
    expect(nivelActual(EJEMPLO, {}).nombre).toBe('Inicial');
    expect(nivelActual(EJEMPLO, casi).nombre).toBe('Medio');
    expect(nivelActual(EJEMPLO, casi, 500).nombre).toBe('Medio');
    expect(nivelActual(EJEMPLO, { ...casi, dos: ['b1'] }).nombre).toBe('Final');
  });
});

describe('mezclar', () => {
  it('conserva los elementos y no toca la lista original', () => {
    const lista = [1, 2, 3, 4, 5];
    expect(mezclar(lista).sort()).toEqual(lista);
    expect(mezclar(lista, () => 0)).toEqual([2, 3, 4, 5, 1]);
    expect(lista).toEqual([1, 2, 3, 4, 5]);
  });
});
