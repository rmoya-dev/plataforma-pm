import { describe, expect, it } from 'vitest';
import type { ClavePaso, Paso } from './contenido.ts';
import { CLAVE_EJEMPLO, EJEMPLO } from './ejemplo.fixture.ts';
import { evaluarPaso, pausaTrasFallo } from './evaluar.ts';
import { cambiarSigno, leerNumero } from './numeros.ts';

function buscar(reto: string): [Paso, ClavePaso] {
  const paso = EJEMPLO.fases.flatMap((f) => f.retos).find((r) => r.clave === reto)?.pasos[0];
  const clave = CLAVE_EJEMPLO.retos[reto]?.pasos['p1'];
  if (!paso || !clave) throw new Error(reto);
  return [paso, clave];
}

describe('leerNumero', () => {
  it.each([
    ['23594.33', 23594.33],
    ['23594,33', 23594.33],
    ['23,594.33', 23594.33],
    ['S/ 23 594.33', 23594.33],
    ['S/. 100', 100],
    ['23\u00a0594', 23594],
    ['5 %', 5],
    ['−2.5', -2.5],
    ['-S/ 50 000', -50000],
    ['S/ -50 000', -50000],
    ['.5', 0.5],
    ['0', 0],
  ])('lee «%s»', (texto, valor) => expect(leerNumero(texto)).toBe(valor));

  it.each(['', '  ', 'abc', '1.2.3', '1,2,3', '-', '0x10', 'Infinity', '3 años'])('rechaza «%s»', (texto) =>
    expect(leerNumero(texto)).toBeNull(),
  );
});

describe('cambiarSigno', () => {
  it.each([
    ['', '-'],
    ['-', ''],
    ['0.5', '-0.5'],
    ['-0.5', '0.5'],
    ['−2', '2'],
    ['+2', '-2'],
    ['S/ 50', 'S/ -50'],
    ['S/ -50', 'S/ 50'],
    ['-S/ 50', 'S/ 50'],
  ])('«%s» pasa a «%s»', (antes, despues) => expect(cambiarSigno(antes)).toBe(despues));
});

describe('evaluarPaso', () => {
  it('valida alternativas', () => {
    const [paso, clave] = buscar('a1');
    expect(evaluarPaso(paso, clave, { tipo: 'opciones', opcion: 'y' })).toEqual({
      estado: 'correcta',
      explicacion: 'Son $2$.',
    });
    expect(evaluarPaso(paso, clave, { tipo: 'opciones', opcion: 'x' })).toEqual({ estado: 'incorrecta', errores: [] });
    expect(evaluarPaso(paso, clave, { tipo: 'opciones', opcion: 'zzz' }).estado).toBe('invalida');
  });

  it('acepta el redondeo pedido y rechaza lo que está fuera de él', () => {
    const [paso, clave] = buscar('a2');
    const estado = (texto: string) => evaluarPaso(paso, clave, { tipo: 'numero', texto }).estado;
    expect(estado('0,33')).toBe('correcta');
    expect(estado('0.3333')).toBe('correcta');
    expect(estado('0.34')).toBe('incorrecta');
    expect(estado('hola')).toBe('invalida');
  });

  it('usa la tolerancia propia si la clave la trae', () => {
    const [paso, clave] = buscar('a2');
    const amplia = { ...clave, tolerancia: 0.012 } as ClavePaso;
    expect(evaluarPaso(paso, amplia, { tipo: 'numero', texto: '0.34' }).estado).toBe('correcta');
  });

  it('da la pista recién en el segundo fallo', () => {
    const [paso, clave] = buscar('a2');
    expect(evaluarPaso(paso, clave, { tipo: 'numero', texto: '9' }, 0)).not.toHaveProperty('pista');
    expect(evaluarPaso(paso, clave, { tipo: 'numero', texto: '9' }, 1)).toHaveProperty('pista', 'Usa la calculadora.');
  });

  it('valida una clasificación completa, parcial o con errores', () => {
    const [paso, clave] = buscar('b1');
    const evaluar = (elementos: Record<string, string>) => evaluarPaso(paso, clave, { tipo: 'clasificar', elementos });
    expect(evaluar({ e1: 'par', e2: 'impar' }).estado).toBe('correcta');
    expect(evaluar({ e1: 'par' }).estado).toBe('parcial');
    expect(evaluar({ e1: 'par', e2: 'par' })).toEqual({ estado: 'incorrecta', errores: ['e2'] });
    expect(evaluar({}).estado).toBe('invalida');
    expect(evaluar({ e9: 'par' }).estado).toBe('invalida');
  });

  it('rechaza una respuesta de otro tipo y una clave que no corresponde al paso', () => {
    const [paso, clave] = buscar('a1');
    expect(evaluarPaso(paso, clave, { tipo: 'numero', texto: '2' }).estado).toBe('invalida');
    expect(() => evaluarPaso(paso, buscar('a2')[1], { tipo: 'opciones', opcion: 'y' })).toThrow(TypeError);
  });
});

it('probar al azar cuesta cada vez más; un número escrito no espera', () => {
  expect([1, 2, 3, 4].map((n) => pausaTrasFallo('opciones', n))).toEqual([10, 20, 30, 30]);
  expect(pausaTrasFallo('clasificar', 1)).toBe(10);
  expect(pausaTrasFallo('numero', 3)).toBe(0);
});

describe('mensajes por error', () => {
  const numero: ClavePaso = {
    tipo: 'numero',
    valor: 15,
    pista: 'Primero descuenta lo fijo.',
    explicacion: 'x',
    errores: [{ valor: 1400 / 60, mensaje: 'No quitaste lo fijo.' }],
  };
  const pasoNumero: Paso = { clave: 'p', tipo: 'numero', enunciado: '¿?', etiquetaCampo: 'Horas', decimales: 0 };
  const responder = (texto: string) => evaluarPaso(pasoNumero, numero, { tipo: 'numero', texto }, 0);

  it('reconoce el error aunque venga redondeado', () => {
    for (const t of ['23.33', '23,3', '23.3333'])
      expect(responder(t)).toMatchObject({ estado: 'incorrecta', mensajes: ['No quitaste lo fijo.'] });
    expect(responder('40')).not.toHaveProperty('mensajes');
    expect(responder('15').estado).toBe('correcta');
  });

  it('en una clasificación, uno por cada elemento equivocado y sin repetir', () => {
    const paso: Paso = {
      clave: 'p',
      tipo: 'clasificar',
      enunciado: '¿?',
      categorias: [
        { clave: 'sube', texto: 'Sube' },
        { clave: 'baja', texto: 'Baja' },
      ],
      elementos: [
        { clave: 'a', texto: 'a' },
        { clave: 'b', texto: 'b' },
      ],
    };
    const clave: ClavePaso = {
      tipo: 'clasificar',
      correctas: { a: 'sube', b: 'sube' },
      explicacion: 'x',
      errores: { a: { baja: 'El precio subió.' }, b: { baja: 'El precio subió.' } },
    };
    expect(evaluarPaso(paso, clave, { tipo: 'clasificar', elementos: { a: 'baja', b: 'baja' } }, 0)).toEqual({
      estado: 'incorrecta',
      errores: ['a', 'b'],
      mensajes: ['El precio subió.'],
    });
  });
});
