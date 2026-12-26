import { describe, expect, it } from 'vitest';
import {
  avisoDeEliminar,
  avisoDeEliminarVarios,
  buscarRepetidos,
  origenDe,
  avisosDeFormulas,
  CLAVE_VACIA,
  coincideBusqueda,
  copiaDeEjercicio,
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
    expect(leerEjerciciosPegados(BUENO, TEMAS)).toEqual([
      {
        motivos: [],
        contenido: {
          tema: 8,
          carrera: 'psicologia',
          dificultad: 'basico',
          titulo: 'Caso de prueba',
          referencia: '',
          enunciado: 'Primera línea\nsegunda línea con $x^2$',
          preguntas: ['a) Primera', 'b) Segunda'],
          clave: { datos: 'uno', variables: '', resolucion: 'x = 1', interpretacion: '' },
        },
      },
    ]);
  });

  it('separa varios bloques, también con saltos de línea de Windows', () => {
    const r = leerEjerciciosPegados(`${BUENO}\n===\n${BUENO}\n=====\n`.replaceAll('\n', '\r\n'), TEMAS);
    expect(r.map((e) => e.motivos)).toEqual([[], []]);
  });

  it('acepta el número de tema, «Ambas» y la dificultad antigua «madness»', () => {
    const r = leerEjerciciosPegados(
      'Tema: 1\nCarrera: Ambas\nDificultad: madness\nTítulo: T\nEnunciado: E\nPreguntas: a) P',
      TEMAS,
    );
    expect(r[0]?.contenido).toMatchObject({ tema: 1, carrera: null, dificultad: 'reto', preguntas: ['a) P'] });
  });

  it('explica qué falta en cada bloque y conserva lo leído', () => {
    const r = leerEjerciciosPegados(`${BUENO}\n===\nSemana: 8\nCarrera: Medicina\nTítulo: Malo`, TEMAS);
    expect(r[0]?.motivos).toEqual([]);
    expect(r[1]?.contenido.titulo).toBe('Malo');
    expect(r[1]?.motivos).toEqual([
      'La semana «8» no tiene un tema.',
      'Carrera no válida: «Medicina».',
      'Falta el enunciado.',
      'Falta al menos una pregunta.',
    ]);
  });

  it('un texto vacío no da ejercicios', () => {
    expect(leerEjerciciosPegados(' \n===\n', TEMAS)).toEqual([]);
  });

  describe('respuestas de una IA', () => {
    const base = leerEjerciciosPegados(BUENO, TEMAS)[0];
    const conNegritas = BUENO.replace(/^(\p{L}+):/gmu, '**$1:**');

    it('entiende etiquetas en negrita o como título', () => {
      expect(leerEjerciciosPegados(conNegritas, TEMAS)).toEqual([base]);
      expect(leerEjerciciosPegados(BUENO.replace(/^(\p{L}+):/gmu, '### $1:'), TEMAS)).toEqual([base]);
    });

    it('no pierde ejercicios si faltan las líneas «===»', () => {
      const otro = BUENO.replace('Caso de prueba', 'Otro');
      for (const separador of ['\n---\n', '\n\n', '\n\n### Ejercicio 2\n\n']) {
        const r = leerEjerciciosPegados(BUENO + separador + otro, TEMAS);
        expect(r.map((e) => e.contenido.titulo)).toEqual(['Caso de prueba', 'Otro']);
        expect(r[0]).toEqual(base);
      }
    });

    it('ignora el saludo, la despedida y el bloque de código', () => {
      const r = leerEjerciciosPegados(`Aquí tienes:\n===\n\`\`\`text\n${BUENO}\n\`\`\`\n===\n¿Quieres más?`, TEMAS);
      expect(r).toEqual([base]);
    });

    it('pasa las fórmulas a signos $', () => {
      const r = leerEjerciciosPegados(
        BUENO.replace('$x^2$', String.raw`\(x^2\)`).replace('x = 1', '\\[\nx = 1\n\\]\n$$y = 2$$'),
        TEMAS,
      );
      expect(r[0]?.contenido.enunciado).toContain('con $x^2$');
      expect(r[0]?.contenido.clave.resolucion).toBe('$x = 1$\n$y = 2$');
    });

    it('conserva las matrices y las fórmulas seguidas', () => {
      const tex = String.raw`$\begin{cases} x = 1 \\[4pt] y = 2 \end{cases}$ y $a$$b$`;
      expect(
        leerEjerciciosPegados(
          BUENO.replace('$x^2$', () => tex),
          TEMAS,
        )[0]?.contenido.enunciado,
      ).toContain(tex);
    });

    it('reconoce el tema con su nombre', () => {
      for (const tema of ['8. Ocho', 'Tema 8', 'ocho'])
        expect(leerEjerciciosPegados(BUENO.replace('Semana: 9', `Tema: ${tema}`), TEMAS)[0]?.contenido.tema).toBe(8);
    });

    it('no separa por una etiqueta de la clave repetida: junta su texto', () => {
      const r = leerEjerciciosPegados(BUENO.replace('Datos: uno', 'Datos: uno\nDatos: dos'), TEMAS);
      expect(r).toHaveLength(1);
      expect(r[0]?.contenido.clave.datos).toBe('uno\ndos');
    });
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

  it('distingue el banco base, lo propio y la versión propia', () => {
    expect([ej('a'), ej('b', { docente_id: 'd' }), ej('c', { docente_id: 'd', reemplaza: 'a' })].map(origenDe)).toEqual(
      ['base', 'propio', 'version'],
    );
  });

  it('avisa a quién afecta eliminar y qué pasa con las entregas', () => {
    const propio = ej('mío', { docente_id: 'd' });
    expect(avisoDeEliminar(propio, 0)).not.toMatch(/entrega|docentes/);
    expect(avisoDeEliminar(propio, 2)).toContain('2 entregas, que se conservan');
    expect(avisoDeEliminar(ej('común'), 0)).toContain('para todos los docentes');
  });
});

const EJEMPLO: ContenidoEjercicio = {
  tema: 1,
  carrera: null,
  dificultad: 'basico',
  titulo: 'Caso',
  referencia: '',
  enunciado: 'Primera línea',
  preguntas: ['a) Pregunta'],
  clave: CLAVE_VACIA,
};

describe('coincideBusqueda', () => {
  const e = { ...EJEMPLO, titulo: 'Pensión de alimentos' };
  it('busca todas las palabras sin tildes ni mayúsculas', () => {
    expect(coincideBusqueda(e, ' PENSION  primera ')).toBe(true);
    expect(coincideBusqueda(e, 'pensión herencia')).toBe(false);
    expect(coincideBusqueda(e, '')).toBe(true);
  });
  it('no busca en la clave', () => {
    expect(coincideBusqueda({ ...e, clave: { ...CLAVE_VACIA, datos: 'secreto' } }, 'secreto')).toBe(false);
  });
});

it('la copia es un ejercicio nuevo y su título cabe', () => {
  const original: Ejercicio = {
    ...EJEMPLO,
    titulo: 'x'.repeat(200),
    id: 'a',
    docente_id: null,
    reemplaza: 'b',
  };
  const copia = copiaDeEjercicio(original);
  expect(copia).not.toHaveProperty('id');
  expect(copia).not.toHaveProperty('reemplaza');
  expect(copia.titulo.length).toBeLessThanOrEqual(200);
  expect(copia.enunciado).toBe(original.enunciado);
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

describe('buscarRepetidos', () => {
  const con = (titulo: string, enunciado: string): ContenidoEjercicio => ({ ...EJEMPLO, titulo, enunciado });
  const LARGO = 'Un estudio jurídico atiende 40 casos por mes y cada uno cuesta 120 soles en trámites';

  it('avisa por el título o por un enunciado casi igual, en el banco o en lo recién pegado', () => {
    const banco = [con('Costos del estudio', LARGO)];
    const nuevos = [
      con('COSTOS DEL ESTUDIO.', 'Otro caso'),
      con('Nuevo', `${LARGO}.`),
      con('Distinto', 'Una psicóloga registra la ansiedad de su paciente'),
      con('Distinto', 'Tercer texto sin relación'),
    ];
    expect(buscarRepetidos(nuevos, banco)).toEqual(['Costos del estudio', 'Costos del estudio', null, 'Distinto']);
  });

  it('no confunde ejercicios sin título ni enunciado', () => {
    expect(buscarRepetidos([con('', ''), con('', '')], [])).toEqual([null, null]);
  });
});

it('al eliminar varios avisa las entregas y lo que no se borrará', () => {
  expect(avisoDeEliminarVarios(2, 0, 0)).not.toMatch(/entregas|agregaste/);
  const t = avisoDeEliminarVarios(3, 1, 2);
  expect(t).toContain('1 ya tiene entregas');
  expect(t).toContain('2 no se eliminarán');
});
