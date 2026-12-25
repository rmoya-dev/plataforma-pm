import { expect, it } from 'vitest';
import { avanceDeRetos, certificacionDeTema, retosDeAvance } from './certificaciones.ts';

it('cada certificación publicada carga con su clave', async () => {
  const c = certificacionDeTema(8);
  const paquete = await c?.cargar();
  expect(paquete?.contenido.clave).toBe(c?.clave);
  expect(paquete?.contenido.titulo).toBe(c?.titulo);
  expect(certificacionDeTema(1)).toBeUndefined();
});

it('reparte los retos por fase e ignora los que no existen', async () => {
  const paquete = await certificacionDeTema(8)?.cargar();
  if (!paquete) throw new Error('falta el paquete');
  const avance = avanceDeRetos(paquete.contenido, ['rumor', 'multa', 'inventado']);
  expect(avance).toEqual({ explora: ['multa'], aplica: ['rumor'] });
  expect(retosDeAvance(avance)).toEqual(['multa', 'rumor']);
});
