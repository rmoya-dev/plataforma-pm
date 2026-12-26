import { strFromU8, unzipSync } from 'fflate';
import { describe, expect, it } from 'vitest';
import {
  cumpleFiltro,
  excelDeRegistro,
  hojasDeRegistro,
  leerMeta,
  nombreDeArchivo,
  ultimaEmpezada,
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

describe('ultimaEmpezada', () => {
  it('elige la última unidad con algo que mostrar', () => {
    expect(ultimaEmpezada([])).toBe(1);
    expect(ultimaEmpezada([unidad(1, { exigidos: 4 }), unidad(2, { certificaciones: 1 }), unidad(3)])).toBe(2);
  });
});

describe('cumpleFiltro', () => {
  const filas = [
    fila({ matricula_id: 'al-dia', unidades: [unidad(1, { exigidos: 4, entregados: 2, calificados: 2, avance: 50 })] }),
    fila({ matricula_id: 'espera', unidades: [unidad(1, { exigidos: 4, entregados: 1, avance: 0 })] }),
    fila({ matricula_id: 'fuera', estudiante_id: null, unidades: [unidad(1, { exigidos: 4, avance: 0 })] }),
    fila({ matricula_id: 'sin-tareas', unidades: [unidad(1)] }),
  ];
  it.each([
    ['todos', ['al-dia', 'espera', 'fuera', 'sin-tareas']],
    ['por-calificar', ['espera']],
    ['poco-avance', ['espera']],
    ['sin-ingresar', ['fuera']],
  ] as const)('%s', (filtro, esperado) => {
    expect(filas.filter((f) => cumpleFiltro(f, 1, filtro)).map((f) => f.matricula_id)).toEqual(esperado);
  });
});

describe('hojasDeRegistro', () => {
  const con = { exigidos: 4, entregados: 3, calificados: 2, avance: 50, promedio: 15.5, nota_ajustada: 7.8 };

  it('trae una hoja de notas y otra de detalle, con el correo como primera columna', () => {
    const [notas, detalle] = hojasDeRegistro([fila({ unidades: [unidad(1, con)] })]);
    expect(notas?.encabezado).toHaveLength(5 + 4);
    expect(notas?.filas).toEqual([
      ['t0000001@ejemplo.test', 'Ana Prueba', 'Derecho', null, 'Sí', 7.8, null, null, null],
    ]);
    expect(detalle?.encabezado).toHaveLength(5 + 4 * 7);
    expect(detalle?.filas[0]).toHaveLength(5 + 4 * 7);
    expect(detalle?.filas[0]?.slice(5, 12)).toEqual([4, 2, 1, 50, 15.5, 7.8, 0]);
  });

  it('distingue sin nota (vacío) de cero', () => {
    const cero = { exigidos: 4, entregados: 1, calificados: 1, avance: 25, promedio: 0, nota_ajustada: 0 };
    const [notas] = hojasDeRegistro([fila({ unidades: [unidad(1, cero), unidad(2)] })]);
    expect(notas?.filas[0]?.slice(5, 7)).toEqual([0, null]);
  });
});

describe('excelDeRegistro', () => {
  it('guarda las notas como números y los textos que parecen fórmulas como texto', async () => {
    const blob = await excelDeRegistro([
      fila({ nombre: 'Quispe & Ñahui, "Ana"', grupo: '=1+1', unidades: [unidad(1, { nota_ajustada: 7.8 })] }),
    ]);
    const partes = unzipSync(new Uint8Array(await blob.arrayBuffer()));
    const texto = Object.entries(partes)
      .filter(([ruta]) => ruta.endsWith('.xml'))
      .map(([, datos]) => strFromU8(datos))
      .join('');
    expect(Object.keys(partes).filter((r) => r.startsWith('xl/worksheets/sheet'))).toHaveLength(2);
    expect(texto).toContain('<v>7.8</v>');
    expect(texto).toContain('=1+1');
    expect(texto).not.toContain('<f>');
    expect(texto).toContain('Quispe &amp; Ñahui');
  });
});

it('el nombre del archivo no lleva tildes ni signos', () => {
  expect(nombreDeArchivo('Sección A (prueba)', '2027-01-18')).toBe('notas-seccion-a-prueba-2027-01-18.xlsx');
  expect(nombreDeArchivo('«»', '2027-01-18')).toBe('notas-seccion-2027-01-18.xlsx');
});
