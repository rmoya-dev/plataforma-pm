import { expect, it } from 'vitest';
import { avanceDeRetos, certificacionDeTema, PUBLICADAS, retosDeAvance } from './certificaciones.ts';

it('cada certificación publicada carga con su clave', async () => {
  for (const c of PUBLICADAS) {
    const paquete = await c.cargar();
    expect(paquete.contenido.clave).toBe(c.clave);
    expect(paquete.contenido.titulo).toBe(c.titulo);
  }
  expect(PUBLICADAS.map((c) => c.tema)).toEqual(Array.from({ length: 14 }, (_, i) => i + 1));
  expect(certificacionDeTema(15)).toBeUndefined();
});

it('reparte los retos por fase e ignora los que no existen', async () => {
  const paquete = await certificacionDeTema(8)?.cargar();
  if (!paquete) throw new Error('falta el paquete');
  const avance = avanceDeRetos(paquete.contenido, ['rumor', 'multa', 'inventado']);
  expect(avance).toEqual({ explora: ['multa'], aplica: ['rumor'] });
  expect(retosDeAvance(avance)).toEqual(['multa', 'rumor']);
});
