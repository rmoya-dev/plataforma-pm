import { describe, expect, it } from 'vitest';
import { hoyEnLima, textoPeriodoDeCargo, textoUltimoUso } from './docentes.ts';

describe('seguimiento a docentes', () => {
  it('usa el día de Lima, no el del servidor', () => {
    expect(hoyEnLima(new Date('2027-01-05T04:59:00Z'))).toBe('2027-01-04');
    expect(hoyEnLima(new Date('2027-01-05T05:00:00Z'))).toBe('2027-01-05');
  });

  it('dice hace cuánto fue el último uso', () => {
    expect(textoUltimoUso(null, '2027-01-20')).toBe('Sin uso registrado');
    expect(textoUltimoUso('2027-01-20', '2027-01-20')).toBe('Último uso: hoy');
    expect(textoUltimoUso('2027-01-19', '2027-01-20')).toBe('Último uso: ayer');
    expect(textoUltimoUso('2026-12-31', '2027-01-20')).toContain('hace 20 días');
  });

  it('distingue un cargo vigente, uno terminado y uno sin inicio conocido', () => {
    expect(textoPeriodoDeCargo({ desde: '2027-01-05T03:00:00Z', hasta: null })).toMatch(/^4 ene.* – hoy$/);
    expect(textoPeriodoDeCargo({ desde: null, hasta: '2027-03-01T15:00:00Z' })).toMatch(
      /^inicio sin registrar – 1 mar/,
    );
  });
});
