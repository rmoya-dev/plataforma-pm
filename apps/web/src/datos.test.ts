import { describe, expect, it } from 'vitest';
import { correoPermitido, nombreCorto, nombrePropio } from './datos.ts';

describe('nombreCorto (D18)', () => {
  it('muestra el primer nombre y la inicial del primer apellido', () => {
    expect(nombreCorto({ nombres: 'María Fernanda', apellidos: 'quispe Rojas' })).toBe('María Q.');
  });
  it('sin apellido, solo el nombre', () => {
    expect(nombreCorto({ nombres: '  Ana ', apellidos: '' })).toBe('Ana');
  });
});

describe('nombrePropio', () => {
  it('pasa a minúsculas lo que llega todo en mayúsculas, con tildes y partículas', () => {
    expect(nombrePropio('ÁNGELA ÑAHUI DE LA CRUZ')).toBe('Ángela Ñahui de la Cruz');
    expect(nombrePropio('ANA-SOFÍA')).toBe('Ana-Sofía');
  });
  it('no toca lo que ya está bien escrito', () => {
    expect(nombrePropio('María McKay')).toBe('María McKay');
    expect(nombrePropio('')).toBe('');
  });
});

describe('correoPermitido', () => {
  const dominios = ['continental.edu.pe'];
  it('acepta el dominio institucional sin importar mayúsculas ni espacios', () => {
    expect(correoPermitido(' 12345678@Continental.edu.pe ', dominios)).toBe(true);
  });
  it('rechaza otros dominios y correos mal formados', () => {
    expect(correoPermitido('alguien@gmail.com', dominios)).toBe(false);
    expect(correoPermitido('@continental.edu.pe', dominios)).toBe(false);
    expect(correoPermitido('a@b@continental.edu.pe', dominios)).toBe(false);
    expect(correoPermitido('sin-arroba', dominios)).toBe(false);
  });
});
