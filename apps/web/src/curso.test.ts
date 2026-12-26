import { describe, expect, it } from 'vitest';
import {
  atenciones,
  listaDeTemas,
  momentoDe,
  ritmoDe,
  semanaDe,
  temaMasDificil,
  temasConDatos,
  type Curso,
  type PeriodoCurso,
  type SeccionCurso,
  type TemaCurso,
} from './curso.ts';

const periodo: PeriodoCurso = { id: 'p', nombre: '2027-I', inicio: '2027-03-15', fin: '2027-07-10' }; // 17 semanas
const corto: PeriodoCurso = { id: 'q', nombre: 'Verano', inicio: '2027-01-04', fin: '2027-02-28' }; // 8 semanas

const tema = (numero: number, mas: Partial<TemaCurso> = {}): TemaCurso => ({
  numero,
  titulo: `Tema ${numero}`,
  semana_presencial: numero,
  semana_semipresencial: Math.ceil(numero / 2),
  respondieron: 0,
  aciertos: null,
  tareas_alcance: 0,
  tareas_uso: 0,
  certificacion_alcance: 0,
  certificacion_uso: 0,
  ...mas,
});
const temas = [1, 2, 3, 4, 5, 6].map((n) => tema(n));

const seccion = (mas: Partial<SeccionCurso> = {}): SeccionCurso => ({
  id: 's',
  nombre: 'Sección',
  modalidad: 'presencial',
  docente: 'Docente Ficticio',
  correo: 'docente@ejemplo.test',
  soy_yo: false,
  estudiantes: 30,
  ingresaron: 30,
  activos: 20,
  participaron: 25,
  temas_abiertos: [1, 2, 3],
  por_calificar: 0,
  espera_desde: null,
  ...mas,
});
const curso = (secciones: SeccionCurso[], hoy = '2027-04-05'): Curso => ({
  hoy,
  periodo,
  periodos: [],
  secciones,
  temas,
});

describe('cómo va el curso', () => {
  it('cuenta las semanas desde el primer día del periodo', () => {
    expect(semanaDe(periodo, '2027-03-15')).toBe(1);
    expect(semanaDe(periodo, '2027-03-21')).toBe(1);
    expect(semanaDe(periodo, '2027-03-22')).toBe(2);
    expect(momentoDe(periodo, '2027-03-14')).toBe('antes');
    expect(momentoDe(periodo, '2027-07-10')).toBe('en_curso');
    expect(momentoDe(periodo, '2027-07-11')).toBe('terminado');
  });

  it('el tema de la semana en curso todavía no es atraso', () => {
    // 5 de abril: semana 4. Faltaría el tema 4, pero queda toda la semana para abrirlo.
    expect(ritmoDe(seccion(), temas, periodo, '2027-04-05')).toMatchObject({
      estado: 'al_dia',
      semana: 4,
      semanas: 16,
    });
    expect(ritmoDe(seccion(), temas, periodo, '2027-04-19')).toMatchObject({
      estado: 'atrasado',
      semana: 6,
      faltan: [4, 5],
    });
  });

  it('señala un tema saltado aunque haya abierto otros después', () => {
    expect(ritmoDe(seccion({ temas_abiertos: [1, 3] }), temas, periodo, '2027-04-05')).toMatchObject({ faltan: [2] });
  });

  it('usa el calendario de cada modalidad', () => {
    const s = seccion({ modalidad: 'semipresencial', temas_abiertos: [1, 2] });
    // 18 de enero: semana 3 de 8; la semana 2 cubre los temas 3 y 4.
    expect(ritmoDe(s, temas, corto, '2027-01-18')).toMatchObject({ semana: 3, semanas: 8, faltan: [3, 4] });
  });

  it('no calcula el ritmo si el periodo no dura lo que la modalidad', () => {
    expect(ritmoDe(seccion({ modalidad: 'semipresencial' }), temas, periodo, '2027-04-05')).toEqual({
      estado: 'sin_calculo',
    });
    expect(ritmoDe(seccion(), temas, corto, '2027-01-18')).toEqual({ estado: 'sin_calculo' });
  });

  it('avisa de calificaciones solo pasada una semana', () => {
    const con = (espera_desde: string) => atenciones(curso([seccion({ por_calificar: 12, espera_desde })]));
    expect(con('2027-03-29T15:00:00Z')).toEqual([]); // 7 días
    expect(con('2027-03-27T15:00:00Z')).toMatchObject([
      { tipo: 'calificar', texto: '12 tareas esperan nota; la más antigua, hace 9 días.' },
    ]);
    // Las 11 p. m. del 27 en Lima ya son 28 en UTC: cuenta el día de Lima.
    expect(con('2027-03-28T04:00:00Z')[0]?.texto).toContain('hace 9 días');
  });

  it('ordena lo pendiente y no repite avisos de una sección vacía', () => {
    const lista = atenciones(
      curso([
        seccion({ id: 'ingreso', ingresaron: 10 }),
        seccion({ id: 'ritmo', temas_abiertos: [1] }),
        seccion({ id: 'nota', por_calificar: 1, espera_desde: '2027-03-20T15:00:00Z' }),
        seccion({ id: 'vacia', estudiantes: 0, ingresaron: 0, temas_abiertos: [] }),
        seccion({ id: 'bien' }),
      ]),
    );
    expect(lista.map((a) => a.seccion.id)).toEqual(['vacia', 'nota', 'ritmo', 'ingreso']);
    expect(lista[1]?.texto).toBe('1 tarea espera nota; la más antigua, hace 16 días.');
    expect(lista[2]?.texto).toBe('Va en la semana 4 y falta abrir los temas 2 y 3.');
  });

  it('no pide atención antes de empezar, ni al terminar, ni por ingresos en la primera semana', () => {
    const s = [seccion({ ingresaron: 0, temas_abiertos: [] })];
    expect(atenciones(curso(s, '2027-03-01'))).toEqual([]);
    expect(atenciones(curso(s, '2027-08-01'))).toEqual([]);
    expect(atenciones(curso(s, '2027-03-16'))).toEqual([]);
  });

  it('nombra el tema más difícil solo si hay con qué comparar', () => {
    expect(temaMasDificil([tema(1, { aciertos: 40 }), tema(2)])).toBeNull();
    expect(temaMasDificil([tema(1, { aciertos: 60 }), tema(2, { aciertos: 41 })])?.numero).toBe(2);
  });

  it('muestra solo los temas con datos y escribe bien las listas', () => {
    expect(
      temasConDatos([tema(1, { tareas_alcance: 5 }), tema(2), tema(3, { respondieron: 2 })]).map((t) => t.numero),
    ).toEqual([1, 3]);
    expect(listaDeTemas([4])).toBe('el tema 4');
    expect(listaDeTemas([4, 5, 6])).toBe('los temas 4, 5 y 6');
  });
});
