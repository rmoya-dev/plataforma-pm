import { describe, expect, it } from 'vitest';
import {
  apellidoProbable,
  logro,
  masFallada,
  mensajeFinal,
  minutosYSegundos,
  momentoDe,
  porcentajeAciertos,
} from './relampago.ts';

describe('momentoDe', () => {
  const p = { inicia_en: '2027-02-01T10:00:04Z', cierra_en: '2027-02-01T10:01:04Z' };
  const a = (hora: string) => momentoDe(p, Date.parse(`2027-02-01T${hora}Z`));

  it('cuenta regresiva, abierta y cerrada', () => {
    expect(a('10:00:00')).toEqual({ momento: 'cuenta', faltan: 4 });
    expect(a('10:00:04')).toEqual({ momento: 'abierta', faltan: 60 });
    expect(a('10:01:03.500')).toEqual({ momento: 'abierta', faltan: 1 });
    expect(a('10:01:04')).toEqual({ momento: 'cerrada', faltan: 0 });
  });
});

it('muestra el tiempo en minutos y segundos', () => {
  expect([120, 90, 9, 0].map(minutosYSegundos)).toEqual(['2:00', '1:30', '0:09', '0:00']);
});

it('propone el primer apellido según cuántas palabras tiene el nombre', () => {
  const de = (n: string) => n.split(' ')[apellidoProbable(n.split(' ')) - 1];
  expect(de('Ana Quispe')).toBe('Quispe');
  expect(de('Ana Quispe Mamani')).toBe('Quispe');
  expect(de('Ana María Quispe Mamani')).toBe('Quispe');
  expect(apellidoProbable(['Ana'])).toBe(1);
});

describe('resultados', () => {
  const pregunta = (numero: number, aciertos: number) => ({
    numero,
    aciertos,
    enunciado: '',
    pista: null,
    correcta: '',
    explicacion: '',
    mi_respuesta: null,
    acerte: false,
  });

  it('halla la pregunta más fallada y el porcentaje de aciertos', () => {
    const r = { tema: 8, participantes: 4, preguntas: [pregunta(1, 4), pregunta(2, 1), pregunta(3, 1)] };
    expect(masFallada(r)?.numero).toBe(2);
    expect(porcentajeAciertos(r)).toBe(50);
  });

  it('sin errores o sin participantes no señala ninguna', () => {
    expect(masFallada({ tema: 8, participantes: 2, preguntas: [pregunta(1, 2)] })).toBeNull();
    expect(masFallada({ tema: 8, participantes: 0, preguntas: [pregunta(1, 0)] })).toBeNull();
    expect(porcentajeAciertos({ tema: 8, participantes: 0, preguntas: [] })).toBe(0);
  });

  it('destaca un acierto que a la mayoría le costó', () => {
    const bien = (numero: number, aciertos: number) => ({ ...pregunta(numero, aciertos), acerte: true });
    const de = (participantes: number, ...preguntas: ReturnType<typeof pregunta>[]) =>
      logro({ tema: 8, participantes, preguntas });
    expect(de(10, bien(1, 9), bien(2, 3), pregunta(3, 1))).toEqual({ numero: 2, porcentaje: 30 });
    expect(de(10, bien(1, 9)), 'casi todos la acertaron').toBeNull();
    expect(de(10, pregunta(1, 1)), 'no la acertó').toBeNull();
    expect(de(1, bien(1, 1)), 'jugó sola').toBeNull();
  });

  it('el mensaje final reconoce a todos', () => {
    const ranking = [45, 41, 38, 35].map((puntos, i) => ({
      puesto: i + 1,
      puntos,
      nombre: '',
      aciertos: 0,
      yo: false,
    }));
    const de = (puesto: number, puntos: number) => mensajeFinal({ ranking, yo: { puesto, puntos, aciertos: 0 } });
    expect(de(1, 45)).toBe('¡Primer puesto!');
    expect(de(3, 38)).toBe('¡Estás en el podio!');
    expect(de(4, 37)).toBe('Estás a 1 punto del podio.');
    expect(de(4, 38)).toMatch('Empataste');
    expect(de(9, 0)).toMatch('Repasa');
  });
});
