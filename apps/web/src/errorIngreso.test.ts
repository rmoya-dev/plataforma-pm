import { expect, it } from 'vitest';
import { errorAlPedir, errorDeIngreso, sinError } from './errorIngreso.ts';

const base = 'https://pm.test/';

it('sin error no dice nada', () => {
  expect(errorDeIngreso(base)).toBeNull();
  expect(errorDeIngreso(`${base}?code=abc`)).toBeNull();
});

it('explica cada caso, venga en la consulta o después de #', () => {
  expect(
    errorDeIngreso(`${base}?error=access_denied&error_description=Usa+tu+correo+institucional+para+ingresar.`),
  ).toContain('no es de la Universidad');
  expect(errorDeIngreso(`${base}#error=server_error&error_description=Database+error+saving+new+user`)).toContain(
    'no es de la Universidad',
  );
  expect(errorDeIngreso(`${base}#error=access_denied&error_code=otp_expired`)).toContain('venció');
  expect(errorDeIngreso(`${base}?error=access_denied`)).toContain('No se completó');
});

it('no repite un texto ajeno', () => {
  expect(errorDeIngreso(`${base}?error=x&error_description=Llama+al+999`)).not.toContain('999');
});

it('explica en español los errores al pedir el enlace', () => {
  expect(errorAlPedir({ message: 'Failed to fetch', status: 0 })).toContain('Sin conexión');
  expect(errorAlPedir({ message: 'x', status: 429 })).toContain('Espera unos minutos');
  expect(errorAlPedir({ message: 'Email address not authorized', status: 400 })).toContain('No se pudo ingresar');
});

it('limpia la dirección', () => {
  expect(sinError(`${base}?error=x#error=y`)).toBe('/');
});
