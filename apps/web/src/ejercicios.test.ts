import { describe, expect, it } from 'vitest';
import {
  avisosDeFormulas,
  CLAVE_VACIA,
  leerEjerciciosPegados,
  separarBanco,
  type ContenidoEjercicio,
  type Ejercicio,
} from './ejercicios.ts';
import type { Tema } from './temas.ts';

const TEMAS: Tema[] = [
  { numero: 1, unidad: 1, titulo: 'Uno', semana_presencial: 1, semana_semipresencial: 1 },
  { numero: 8, unidad: 3, titulo: 'Ocho', semana_presencial: 9, semana_semipresencial: 5 },
];

const BUENO = `Semana: 9
Carrera: Psicología
Dificultad: Básico
Título: Caso de prueba
Escenario: Primera línea
segunda línea con $x^2$
Preguntas:
a) Primera

b) Segunda
Datos: uno
Ecuación: x = 1
StarterPrompt: no se guarda`;

describe('leerEjerciciosPegados', () => {
  it('lee el formato del Tutor PM y ubica el tema por la semana presencial', () => {
    const r = leerEjerciciosPegados(BUENO, TEMAS);
    expect(r.problemas).toEqual([]);
    expect(r.ejercicios).toEqual([
      {
        tema: 8,
        carrera: 'psicologia',
        dificultad: 'basico',
        titulo: 'Caso de prueba',
        referencia: '',
        enunciado: 'Primera línea\nsegunda línea con $x^2$',
        preguntas: ['a) Primera', 'b) Segunda'],
        clave: { datos: 'uno', variables: '', resolucion: 'x = 1', interpretacion: '' },
      },
    ]);
  });

  it('separa varios bloques, también con saltos de línea de Windows', () => {
    const r = leerEjerciciosPegados(`${BUENO}\n===\n${BUENO}\n=====\n`.replaceAll('\n', '\r\n'), TEMAS);
    expect(r.ejercicios).toHaveLength(2);
    expect(r.problemas).toEqual([]);
  });

  it('acepta el número de tema, «Ambas» y la dificultad antigua «madness»', () => {
    const r = leerEjerciciosPegados(
      'Tema: 1\nCarrera: Ambas\nDificultad: madness\nTítulo: T\nEnunciado: E\nPreguntas: a) P',
      TEMAS,
    );
    expect(r.ejercicios[0]).toMatchObject({ tema: 1, carrera: null, dificultad: 'reto', preguntas: ['a) P'] });
  });

  it('explica qué falta en cada bloque', () => {
    const r = leerEjerciciosPegados(`${BUENO}\n===\nSemana: 8\nCarrera: Medicina\nTítulo: Malo`, TEMAS);
    expect(r.ejercicios).toHaveLength(1);
    expect(r.problemas).toEqual([
      {
        bloque: 2,
        titulo: 'Malo',
        motivos: [
          'La semana «8» no tiene un tema.',
          'Carrera no válida: «Medicina».',
          'Falta el enunciado.',
          'Falta al menos una pregunta.',
        ],
      },
    ]);
  });

  it('un texto vacío no da ejercicios ni problemas', () => {
    expect(leerEjerciciosPegados(' \n===\n', TEMAS)).toEqual({ ejercicios: [], problemas: [] });
  });
});

describe('separarBanco', () => {
  const contenido: ContenidoEjercicio = {
    tema: 1,
    carrera: null,
    dificultad: 'basico',
    titulo: '',
    referencia: '',
    enunciado: 'E',
    preguntas: ['P'],
    clave: CLAVE_VACIA,
  };
  const ej = (id: string, extra: Partial<Ejercicio> = {}): Ejercicio => ({
    ...contenido,
    id,
    titulo: id,
    docente_id: null,
    reemplaza: null,
    ...extra,
  });

  it('muestra la versión propia en lugar del original y aparta lo oculto', () => {
    const r = separarBanco(
      [ej('b', { tema: 8 }), ej('a'), ej('mia', { docente_id: 'd', reemplaza: 'a' }), ej('oculto')],
      new Set(['oculto']),
    );
    expect(r.visibles.map((e) => e.id)).toEqual(['mia', 'b']);
    expect(r.ocultos.map((e) => e.id)).toEqual(['oculto']);
  });
});

describe('avisosDeFormulas', () => {
  it('no avisa si las fórmulas están entre signos $', () => {
    expect(avisosDeFormulas(['Halla $x^2$ y $\\frac{1}{2}$'])).toEqual([]);
  });
  it('avisa de potencias sueltas y de un signo sin cerrar', () => {
    expect(avisosDeFormulas(['x^2'])).toHaveLength(1);
    expect(avisosDeFormulas(['cuesta $5'])).toHaveLength(1);
  });
});
