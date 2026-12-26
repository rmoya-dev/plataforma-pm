import { describe, expect, it } from 'vitest';
import { contenido } from '../../../content/modelado-exponencial/contenido.ts';
import {
  avanceDelCurso,
  contarSituaciones,
  dondeSeTraban,
  dondeVan,
  evaluacionTrasUnidad,
  filasDeClase,
  haceCuanto,
} from './clase.ts';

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

describe('cuadraditos, conectados y dónde van', () => {
  const personas = ['a', 'b', 'c', 'd', 'e'].map((x) => estudiante(x, x));
  const avances = [avance('a', retos), avance('b', retos.slice(0, 4)), avance('c', retos.slice(0, 4)), avance('d', [])];
  const filas = filasDeClase(contenido, personas, avances, new Set(['b', 'z']));
  const de = (id: string) => filas.find((f) => f.nombre === id);

  it('marca cada reto resuelto en su fase', () => {
    expect(de('b')?.hechos).toEqual([
      [true, true, true],
      [true, false, false],
      [false, false, false],
    ]);
    expect(['a', 'b', 'd', 'e'].map((x) => de(x)?.posicion)).toEqual([null, 4, 0, null]);
  });
  it('separa a quien está conectado, y no inventa el dato si no se pudo consultar', () => {
    expect(filas.filter((f) => f.conectado).map((f) => f.nombre)).toEqual(['b']);
    expect(filasDeClase(contenido, personas, avances)[0]?.conectado).toBeNull();
  });
  it('señala el reto donde se juntan más, sin contar a quienes no entraron o ya terminaron', () => {
    const van = dondeVan(contenido, filas);
    expect(van.map((r) => r.aqui)).toEqual([1, 0, 0, 0, 2, 0, 0, 0, 0]);
    expect(dondeSeTraban(van)).toMatchObject({ numero: 5, fase: 1, aqui: 2 });
    expect(dondeSeTraban(van.map((r) => ({ ...r, aqui: 0 })))).toBeNull();
    expect(dondeSeTraban(van.map((r) => ({ ...r, aqui: 3 })))).toBeNull();
  });
});

describe('avanceDelCurso', () => {
  const temas = [
    [1, 1],
    [2, 1],
    [3, 2],
    [4, 2],
  ].map(([numero = 0, unidad = 0]) => ({ numero, unidad }));
  const ahora = new Date('2027-02-01T12:00:00Z');
  const abrir = (tema: number, dia: string, cierra: string | null = null) => ({
    tema,
    actividad: 'certificacion' as const,
    abre_en: `${dia}T05:00:00Z`,
    cierra_en: cierra && `${cierra}T05:00:00Z`,
  });

  it('empieza en la primera unidad, aunque haya temas programados', () => {
    const r = avanceDelCurso(temas, [abrir(3, '2027-03-01')], ahora);
    expect(r.actual).toBe(1);
    expect(r.unidades.map((u) => u.vistos)).toEqual([0, 0]);
  });
  it('sigue al último tema abierto', () => {
    const r = avanceDelCurso(temas, [abrir(1, '2027-01-05'), abrir(3, '2027-01-20')], ahora);
    expect(r).toEqual({
      actual: 2,
      unidades: [
        { unidad: 1, temas: 2, vistos: 1, completa: false },
        { unidad: 2, temas: 2, vistos: 1, completa: false },
      ],
    });
  });
  it('pasa a la unidad siguiente solo cuando la actual está vista y cerrada', () => {
    const uno = abrir(1, '2027-01-05', '2027-01-10');
    expect(avanceDelCurso(temas, [uno, abrir(2, '2027-01-12')], ahora)).toMatchObject({
      actual: 1,
      unidades: [{ completa: true }, { completa: false }],
    });
    expect(avanceDelCurso(temas, [uno, abrir(2, '2027-01-12', '2027-01-20')], ahora).actual).toBe(2);
  });
  it('al final del curso se queda en la última', () => {
    const todas = temas.map((t) => abrir(t.numero, '2027-01-05', '2027-01-10'));
    expect(avanceDelCurso(temas, todas, ahora).actual).toBe(2);
    expect(avanceDelCurso([], [], ahora)).toEqual({ unidades: [], actual: null });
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
