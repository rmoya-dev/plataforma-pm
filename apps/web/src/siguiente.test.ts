import { expect, it } from 'vitest';
import { resumenTema, siguientePaso, type TemaAbierto } from './siguiente.ts';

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

it('resume cada tema: qué falta, completo o sin nada que hacer', () => {
  const hecha = { abierta: true, completa: true };
  const tareas = (...estados: ('pendiente' | 'entregado' | 'confirmado' | 'calificado')[]) => ({
    abierta: true,
    estados,
  });
  const cerradas = { abierta: false, estados: [] };
  const casos = [
    [{ abierta: true, completa: false }, null, 'pendiente', 'Pendiente: certificación'],
    [hecha, tareas('pendiente'), 'pendiente', 'Pendiente: 1 tarea'],
    [
      { abierta: true, completa: false },
      tareas('pendiente', 'pendiente', 'entregado'),
      'pendiente',
      'Pendiente: certificación, 2 tareas y confirmar 1 envío',
    ],
    [hecha, null, 'completo', 'Completo'],
    [hecha, tareas('confirmado', 'calificado'), 'completo', 'Completo'],
    [hecha, tareas(), 'completo', 'Completo'],
    [null, tareas(), 'neutro', 'Aún sin ejercicios'],
    [hecha, cerradas, 'neutro', 'Sin pendientes'],
    [{ abierta: false, completa: false }, tareas('calificado'), 'neutro', 'Sin pendientes'],
    [{ abierta: false, completa: false }, cerradas, 'neutro', 'Cerrado'],
  ] as const;
  for (const [certificacion, t, estado, texto] of casos) {
    expect(resumenTema({ certificacion, tareas: t })).toEqual({ estado, texto });
  }
});
