import { describe, expect, it } from 'vitest';
import {
  csvDeRegistro,
  leerMeta,
  nombreDeArchivo,
  unidadActual,
  type FilaRegistro,
  type ResumenUnidad,
} from './notas.ts';

const unidad = (n: number, cambios: Partial<ResumenUnidad> = {}): ResumenUnidad => ({
  unidad: n,
  exigidos: 0,
  con_meta: false,
  entregados: 0,
  calificados: 0,
  avance: null,
  promedio: null,
  nota_ajustada: null,
  certificaciones: 0,
  certificaciones_completas: 0,
  ...cambios,
});

const fila = (cambios: Partial<FilaRegistro> = {}): FilaRegistro => ({
  matricula_id: 'm1',
  estudiante_id: 'e1',
  correo: 't0000001@ejemplo.test',
  nombre: 'Ana Prueba',
  carrera: 'derecho',
  grupo: null,
  unidades: [1, 2, 3, 4].map((n) => unidad(n)),
  ...cambios,
});

describe('leerMeta', () => {
  it('acepta enteros de 1 a 100 y el campo vacío', () => {
    expect(leerMeta(' 6 ')).toEqual({ ok: true, meta: 6 });
    expect(leerMeta('')).toEqual({ ok: true, meta: null });
    for (const malo of ['0', '101', '2.5', '-1', 'seis']) expect(leerMeta(malo)).toEqual({ ok: false });
  });
});

describe('unidadActual', () => {
  it('elige la última unidad con algo abierto', () => {
    expect(unidadActual([])).toBe(1);
    expect(
      unidadActual([fila({ unidades: [unidad(1, { exigidos: 4 }), unidad(2, { exigidos: 3 }), unidad(3)] })]),
    ).toBe(2);
  });
});

describe('csvDeRegistro', () => {
  const lineas = (f: FilaRegistro[]) => csvDeRegistro(f).slice(1).trimEnd().split('\r\n');

  it('empieza con la marca de tildes y tiene una columna por dato', () => {
    expect(csvDeRegistro([]).charCodeAt(0)).toBe(0xfeff);
    const [encabezado = '', datos = ''] = lineas([fila()]);
    expect(encabezado.split(',')).toHaveLength(5 + 4 * 7);
    expect(datos.split(',')).toHaveLength(5 + 4 * 7);
  });

  it('distingue sin nota (vacío) de cero', () => {
    const con = { exigidos: 4, entregados: 3, calificados: 2, avance: 50, promedio: 15.5, nota_ajustada: 7.8 };
    const [, a = '', b = ''] = lineas([
      fila({ unidades: [unidad(1, con)] }),
      fila({
        unidades: [
          unidad(1, { exigidos: 4, avance: 25, promedio: 0, nota_ajustada: 0, calificados: 1, entregados: 1 }),
        ],
      }),
    ]);
    expect(a.split(',').slice(5, 12)).toEqual(['4', '2', '1', '50', '15.5', '7.8', '0']);
    expect(b.split(',').slice(5, 12)).toEqual(['4', '1', '0', '25', '0', '0', '0']);
    expect(a.split(',').slice(12)).toEqual(Array(21).fill(''));
  });

  it('protege comas, comillas y textos que parecen fórmulas', () => {
    const [, a = ''] = lineas([fila({ nombre: 'Quispe, "Ana"', grupo: '=1+1' })]);
    expect(a.startsWith('"Quispe, ""Ana""",')).toBe(true);
    expect(a).toContain(",'=1+1,");
  });
});

it('el nombre del archivo no lleva tildes ni signos', () => {
  expect(nombreDeArchivo('Sección A (prueba)', '2027-01-18')).toBe('notas-seccion-a-prueba-2027-01-18.csv');
  expect(nombreDeArchivo('«»', '2027-01-18')).toBe('notas-seccion-2027-01-18.csv');
});
