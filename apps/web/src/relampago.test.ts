import { describe, expect, it } from 'vitest';
import { apellidoProbable, minutosYSegundos, momentoDe } from './relampago.ts';

describe('momentoDe', () => {
  const p = { inicia_en: '2027-02-01T10:00:04Z', cierra_en: '2027-02-01T10:01:04Z' };
  const a = (hora: string) => momentoDe(p, Date.parse(`2027-02-01T${hora}Z`));

  it('cuenta regresiva, abierta y cerrada', () => {
    expect(a('10:00:00')).toEqual({ momento: 'cuenta', faltan: 4 });
    expect(a('10:00:04')).toEqual({ momento: 'abierta', faltan: 60 });
    expect(a('10:01:03.500')).toEqual({ momento: 'abierta', faltan: 1 });
    expect(a('10:01:04')).toEqual({ momento: 'cerrada', faltan: 0 });
  });
});

it('muestra el tiempo en minutos y segundos', () => {
  expect([120, 90, 9, 0].map(minutosYSegundos)).toEqual(['2:00', '1:30', '0:09', '0:00']);
});

it('propone el primer apellido según cuántas palabras tiene el nombre', () => {
  const de = (n: string) => n.split(' ')[apellidoProbable(n.split(' ')) - 1];
  expect(de('Ana Quispe')).toBe('Quispe');
  expect(de('Ana Quispe Mamani')).toBe('Quispe');
  expect(de('Ana María Quispe Mamani')).toBe('Quispe');
  expect(apellidoProbable(['Ana'])).toBe(1);
});
