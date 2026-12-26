import { describe, expect, it } from 'vitest';
import { formulasConError } from './formulas.ts';
import { insertarFormula, PLANTILLAS, type Plantilla } from './insertar.ts';

const plantilla = (nombre: string): Plantilla => {
  const p = PLANTILLAS.find((x) => x.nombre === nombre);
  if (!p) throw new Error(nombre);
  return p;
};
const usar = (nombre: string, texto: string, inicio = texto.length, fin = inicio) =>
  insertarFormula(texto, inicio, fin, plantilla(nombre));

describe('insertarFormula', () => {
  it('pone los signos $ y deja seleccionado el ejemplo', () => {
    const r = usar('Fracción', 'Vale ');
    expect(r.texto).toBe('Vale $\\frac{a}{b}$');
    expect(r.texto.slice(r.inicio, r.fin)).toBe('a');
  });

  it('dentro de una fórmula no repite los signos $', () => {
    expect(usar('Raíz cuadrada', '$y = $', 5).texto).toBe('$y = \\sqrt{x}$');
    expect(usar('Potencia', '$a$ y ').texto).toBe('$a$ y $x^{2}$');
  });

  it('usa lo seleccionado', () => {
    expect(usar('Fórmula', 'sea y = 3x hoy', 4, 10).texto).toBe('sea $y = 3x$ hoy');
    expect(usar('Potencia', '$ab$', 2, 3).texto).toBe('$ab^{2}$');
  });

  it('no borra una selección que ya tiene fórmulas o que un signo no reemplazaría', () => {
    expect(usar('Raíz cuadrada', 'con $a$ y', 0, 9).texto).toBe('con $a$ y$\\sqrt{x}$');
    expect(usar('Por', '$ab$', 1, 2).texto).toContain('a');
  });

  it('todas las plantillas se pueden dibujar', () => {
    expect(formulasConError(PLANTILLAS.map((p) => usar(p.nombre, '').texto))).toEqual([]);
  });
});
