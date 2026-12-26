import { readFile } from 'node:fs/promises';
import { expect, test } from '@playwright/test';
import {
  aceptarAvisoSiAparece,
  borrarDocente,
  correoNuevo,
  crearDocente,
  HAY_SERVIDOR,
  ingresar,
  matricular,
  revisarPagina,
  servidor,
  vigilarErrores,
} from './ayudas.ts';

test.describe('avance y notas (H5)', () => {
  test.skip(!HAY_SERVIDOR && !process.env.CI, 'Necesita Supabase local y E2E_SUPABASE_SECRET_KEY en .env');

  test('la docente ve el avance, fija cuántos pide y descarga; el estudiante ve lo mismo', async ({
    page,
    browser,
    contextOptions,
  }) => {
    const otro = await browser.newContext(contextOptions);
    const errores = vigilarErrores(page);
    const docente = await crearDocente();
    const correo = correoNuevo('e2e-not');
    const sinCuenta = correoNuevo('e2e-nin');
    let estudianteId = '';

    try {
      const [seccion] = (await servidor(`/rest/v1/secciones?docente_id=eq.${docente.id}`)) as { id: string }[];
      if (!seccion) throw new Error('la docente de prueba no tiene sección');
      await matricular(correo, seccion.id);
      await matricular(sinCuenta, seccion.id);
      const usuario = (await servidor('/auth/v1/admin/users', {
        method: 'POST',
        body: JSON.stringify({ email: correo, email_confirm: true, user_metadata: { full_name: 'Rosa Prueba Notas' } }),
      })) as { id: string };
      estudianteId = usuario.id;
      await servidor(`/rest/v1/perfiles?id=eq.${usuario.id}`, {
        method: 'PATCH',
        body: JSON.stringify({ carrera: 'derecho', consentimiento_en: new Date().toISOString() }),
      });
      await servidor('/rest/v1/aperturas', {
        method: 'POST',
        body: JSON.stringify({ seccion_id: seccion.id, tema: 5, actividad: 'tutor' }),
      });
      const entrega = {
        seccion_id: seccion.id,
        estudiante_id: usuario.id,
        tema: 5,
        titulo: 'Prueba',
        enunciado: 'x',
        preguntas: ['a'],
        fotos: ['f.jpg'],
      };
      await servidor('/rest/v1/entregas', {
        method: 'POST',
        body: JSON.stringify([
          { ...entrega, nota: 17, calificado_en: new Date().toISOString() },
          { ...entrega, nota: 14, calificado_en: new Date().toISOString() },
          { ...entrega, nota: null, calificado_en: null },
        ]),
      });

      await ingresar(page, docente.correo);
      await aceptarAvisoSiAparece(page);
      await page.getByRole('button', { name: 'Notas', exact: true }).click();
      await expect(page.getByLabel('Unidad', { exact: true })).toHaveValue('2');
      await expect(page.getByText('Falta calificar 1 entrega de esta unidad.')).toBeVisible();

      const rosa = page.getByRole('listitem').filter({ hasText: 'Rosa Prueba Notas' });
      const meta = page.getByLabel('Ejercicios para llegar al 100 %');
      const guardar = page.getByRole('button', { name: 'Guardar', exact: true });
      await meta.fill('0');
      await guardar.click();
      await expect(page.getByRole('alert')).toContainText('entero de 1 a 100');
      await meta.fill('4');
      await guardar.click();
      await expect(rosa).toContainText('Avance 50 % (2 de 4) · Promedio 15.5');
      await expect(rosa).toContainText('7.8Nota ajustada');
      await expect(rosa).toContainText('1 por calificar');
      await expect(page.getByRole('listitem').filter({ hasText: sinCuenta })).toContainText('Aún no ingresa');
      await revisarPagina(page);

      const suya = await otro.newPage();
      const erroresSuyos = vigilarErrores(suya);
      await ingresar(suya, correo);
      await suya.getByRole('button', { name: 'Mis notas', exact: true }).click();
      const avance = suya.getByRole('list', { name: 'Mi avance por unidad' }).getByRole('listitem');
      await expect(avance).toHaveCount(1);
      await expect(avance).toContainText('Avance 50 % (2 de 4 ejercicios)');
      await expect(avance).toContainText('Promedio 15.5');
      await expect(avance).toContainText('7.8Nota ajustada');
      await expect(avance).toContainText('1 entrega espera calificación');
      await suya.getByText('Cómo se calcula mi nota ajustada').click();
      await expect(suya.getByText('Si tu docente abre más ejercicios')).toHaveCount(0);
      await revisarPagina(suya);
      expect(erroresSuyos).toEqual([]);

      const espera = page.waitForEvent('download');
      await page.getByRole('button', { name: 'Descargar notas (CSV)' }).click();
      const descarga = await espera;
      expect(descarga.suggestedFilename()).toMatch(/^notas-propia-.*\.csv$/);
      const csv = await readFile(await descarga.path(), 'utf8');
      expect(csv).toContain(`Rosa Prueba Notas,${correo},Derecho,,Sí,`);
      expect(csv).toContain(',4,2,1,50,15.5,7.8,0,');

      await page.reload();
      await page.getByRole('button', { name: 'Notas', exact: true }).click();
      await expect(meta).toHaveValue('4');
      expect(errores).toEqual([]);
    } finally {
      await otro.close();
      await borrarDocente(docente);
      if (estudianteId) await servidor(`/auth/v1/admin/users/${estudianteId}`, { method: 'DELETE' });
    }
  });
});
