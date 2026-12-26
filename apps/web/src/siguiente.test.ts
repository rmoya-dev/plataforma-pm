import { expect, it } from 'vitest';
import { siguientePaso, type TemaAbierto } from './siguiente.ts';

const tema = (n: number, cierra: string | null, completa: boolean, estados: TemaAbierto['tareas']) => ({
  tema: n,
  certificacion: { cierra, completa },
  tareas: estados,
});

it('primero lo que cierra antes; si empata, la certificación y el orden del curso', () => {
  const tareas = { cierra: '2027-04-02T00:00:00Z', estados: ['confirmado', 'pendiente'] as const };
  expect(siguientePaso([tema(1, null, false, null), tema(2, null, false, tareas)])).toMatchObject({
    que: 'tareas',
    tema: 2,
    ejercicio: 1,
  });
  expect(siguientePaso([tema(1, null, false, { cierra: null, estados: ['pendiente'] })])).toMatchObject({
    que: 'certificacion',
    tema: 1,
  });
});

it('dos cierres del mismo día empatan', () => {
  const t: TemaAbierto = {
    tema: 1,
    certificacion: { cierra: '2027-04-02T20:00:01Z', completa: false },
    tareas: { cierra: '2027-04-02T20:00:00Z', estados: ['pendiente'] },
  };
  expect(siguientePaso([t])).toMatchObject({ que: 'certificacion' });
});

it('con todo enviado pide confirmar, y con todo hecho no pide nada', () => {
  const con = (estado: 'entregado' | 'confirmado' | 'calificado') =>
    siguientePaso([tema(1, null, true, { cierra: null, estados: [estado] })]);
  expect(con('entregado')).toMatchObject({ que: 'confirmar', ejercicio: 0 });
  expect(con('confirmado')).toBeNull();
  expect(con('calificado')).toBeNull();
});
