import { describe, expect, it } from 'vitest';
import { contenido } from '../../../content/modelado-exponencial/contenido.ts';
import { contarSituaciones, evaluacionTrasUnidad, filasDeClase, haceCuanto } from './clase.ts';

const retos = contenido.fases.flatMap((f) => f.retos.map((r) => r.clave));
const estudiante = (id: string, nombre: string, cuenta = true) => ({
  matriculaId: `m-${id}`,
  nombre,
  estudianteId: cuenta ? id : null,
});
const avance = (id: string, hechos: string[]) => ({
  estudiante_id: id,
  retos: hechos,
  actualizado_en: '2027-01-19T12:00:00Z',
});

describe('filasDeClase', () => {
  const filas = filasDeClase(
    contenido,
    [
      estudiante('a', 'Ana'),
      estudiante('b', 'Beto'),
      estudiante('c', 'Carla'),
      estudiante('d', 'Dora', false),
      estudiante('e', 'Elsa'),
    ],
    // «z» ya no está matriculado: no debe aparecer.
    [avance('a', retos), avance('b', retos.slice(0, 4)), avance('c', []), avance('z', retos)],
  );
  const de = (nombre: string) => filas.find((f) => f.nombre === nombre);

  it('pone primero a quienes no entraron y al final a quienes completaron', () => {
    expect(filas.map((f) => f.nombre)).toEqual(['Dora', 'Elsa', 'Carla', 'Beto', 'Ana']);
    expect(contarSituaciones(filas)).toEqual({ 'sin-entrar': 2, 'en-curso': 2, completa: 1 });
  });
  it('distingue entrar sin resolver nada de no haber entrado', () => {
    expect(de('Carla')).toMatchObject({ situacion: 'en-curso', retos: 0, fase: { numero: 1 } });
    expect(de('Elsa')).toMatchObject({ situacion: 'sin-entrar', tieneCuenta: true, ultimaActividad: null });
    expect(de('Dora')).toMatchObject({ situacion: 'sin-entrar', tieneCuenta: false });
  });
  it('ubica la fase del primer reto sin resolver', () => {
    expect(de('Beto')).toMatchObject({ retos: 4, totalRetos: 9, fase: { numero: 2, nombre: 'Grafica' } });
    expect(de('Ana')).toMatchObject({ situacion: 'completa', retos: 9, fase: null });
  });
});

describe('haceCuanto', () => {
  const desde = '2027-01-19T12:00:00Z';
  it.each([
    ['2027-01-19T11:59:00Z', 'hace un momento'],
    ['2027-01-19T12:00:59Z', 'hace un momento'],
    ['2027-01-19T12:03:10Z', 'hace 3 min'],
    ['2027-01-19T14:30:00Z', 'hace 2 h'],
    ['2027-01-20T13:00:00Z', 'hace 1 día'],
    ['2027-01-22T13:00:00Z', 'hace 3 días'],
  ])('%s → %s', (ahora, texto) => {
    expect(haceCuanto(desde, new Date(ahora))).toBe(texto);
  });
});

describe('evaluacionTrasUnidad', () => {
  it('sigue la semana de cada modalidad', () => {
    expect(evaluacionTrasUnidad(2, 'presencial')).toBe('Semana 8: evaluación parcial');
    expect(evaluacionTrasUnidad(4, 'semipresencial')).toBe('Semana 8: evaluación final');
    expect(evaluacionTrasUnidad(2, 'semipresencial')).toBe('Semana 4: evaluación parcial');
    expect(evaluacionTrasUnidad(1, 'presencial')).toBeNull();
  });
});
