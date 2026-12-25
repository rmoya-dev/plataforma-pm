import { describe, expect, it } from 'vitest';
import { archivoDeConstancia, fechaLarga, partirEnLineas, textoDeConstancia, type Constancia } from './constancias.ts';

const c: Constancia = {
  certificacion: 'modelado-exponencial',
  nombre: 'Lucía Ñahui Prueba',
  tema: 8,
  titulo: 'Modelado exponencial',
  unidad: 3,
  seccion: 'Sección A',
  periodo: 'Periodo de prueba',
  completado_en: '2027-02-02T03:30:00Z',
};

describe('constancia', () => {
  it('usa la fecha de Lima, no la del servidor', () => {
    expect(fechaLarga(c.completado_en)).toBe('1 de febrero de 2027');
  });

  it('el texto alternativo dice lo mismo que la imagen', () => {
    const t = textoDeConstancia(c);
    for (const dato of [c.nombre, c.titulo, 'tema 8', '1 de febrero de 2027', c.seccion, c.periodo, 'No es una nota'])
      expect(t).toContain(dato);
  });

  it('el archivo no lleva tildes ni espacios', () => {
    expect(archivoDeConstancia(c)).toBe('constancia-tema-8-lucia-nahui-prueba.png');
  });

  it('reparte el texto sin perder palabras', () => {
    const lineas = partirEnLineas('uno dos  tres cuatro', 8, (t) => t.length);
    expect(lineas).toEqual(['uno dos', 'tres', 'cuatro']);
    expect(partirEnLineas('larguísima', 3, (t) => t.length)).toEqual(['larguísima']);
    expect(partirEnLineas('', 3, (t) => t.length)).toEqual([]);
  });
});
