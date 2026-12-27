import { expect, it } from 'vitest';
import { programaDe } from './version.ts';

it('reconoce el programa principal de la página', () => {
  expect(programaDe('<script type="module" crossorigin src="/assets/index-Ab1.js"></script>')).toBe(
    '/assets/index-Ab1.js',
  );
  expect(programaDe('<script src="/tema.js"></script>')).toBeNull();
});
