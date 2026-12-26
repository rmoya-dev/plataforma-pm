import { describe, expect, it } from 'vitest';
import { avisosDeFormulas, leerEjerciciosPegados } from './ejercicios.ts';
import { construirPrompt, type PedidoPrompt } from './prompt.ts';
import type { Tema } from './temas.ts';

const TEMAS: Tema[] = [
  { numero: 1, unidad: 1, titulo: 'Uno', semana_presencial: 1, semana_semipresencial: 1 },
  { numero: 8, unidad: 3, titulo: 'Ocho', semana_presencial: 9, semana_semipresencial: 5 },
];
const PEDIDO: PedidoPrompt = {
  modo: 'crear',
  tema: TEMAS[1] ?? null,
  carrera: 'derecho',
  dificultad: 'intermedio',
  cantidad: 5,
  indicaciones: '',
};

describe('construirPrompt', () => {
  it('incluye lo que eligió el docente', () => {
    const p = construirPrompt({ ...PEDIDO, indicaciones: ' Casos de familia ' }, TEMAS);
    expect(p).toContain('- Cantidad: 5');
    expect(p).toContain('- Tema: 8. Ocho (unidad 3: Funciones exponenciales)');
    expect(p).toContain('- Carrera: Derecho\n');
    expect(p).toContain('- Dificultad: Intermedio');
    expect(p).toContain('INDICACIONES ADICIONALES\nCasos de familia');
    expect(p).not.toContain('MATERIAL');
  });

  it('al convertir no pide inventar y puede ubicar los temas', () => {
    const p = construirPrompt({ ...PEDIDO, modo: 'convertir', tema: null, carrera: null, dificultad: null }, TEMAS);
    expect(p).toContain('  1. Uno\n  8. Ocho');
    expect(p).toContain('No agregues ejercicios');
    expect(p).toContain('MATERIAL');
    expect(p).not.toContain('Cantidad');
    expect(p).not.toContain('INDICACIONES');
  });

  it('una respuesta que sigue el formato pedido se lee completa', () => {
    const formato = /FORMATO DE CADA EJERCICIO\n([\s\S]+?)\n\nREGLAS/.exec(construirPrompt(PEDIDO, TEMAS))?.[1] ?? '';
    const respuesta = formato
      .replace(/^Tema: .*/m, 'Tema: 8')
      .replace(/^Carrera: .*/m, 'Carrera: Derecho')
      .replace(/^Dificultad: .*/m, 'Dificultad: Reto');
    const [e, ...resto] = leerEjerciciosPegados(`${respuesta}\n${respuesta}`, TEMAS);
    expect(resto).toHaveLength(1);
    expect(e?.motivos).toEqual([]);
    expect(e?.contenido).toMatchObject({ tema: 8, carrera: 'derecho', dificultad: 'reto' });
    expect(e?.contenido.preguntas).toHaveLength(2);
    expect(Object.values(e?.contenido.clave ?? {}).every(Boolean)).toBe(true);
  });

  it('el ejemplo de fórmula cumple las reglas de la plataforma', () => {
    const ejemplo = /Ejemplo: (\$.+?\$)/.exec(construirPrompt(PEDIDO, TEMAS))?.[1] ?? '';
    expect(ejemplo).toMatch(/^\$.+\$$/);
    expect(avisosDeFormulas([ejemplo])).toEqual([]);
  });
});
