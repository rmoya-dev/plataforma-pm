import { readFile } from 'node:fs/promises';
import { expect, test } from '@playwright/test';
import { strFromU8, unzipSync } from 'fflate';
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
      await expect(page.getByRole('button', { name: 'Unidad 2, abierta' })).toHaveAttribute('aria-pressed', 'true');

      const rosa = page.getByRole('row').filter({ hasText: 'Rosa Prueba Notas' });
      const pendiente = page.getByRole('row').filter({ hasText: sinCuenta });
      const meta = page.getByLabel('Ejercicios para llegar al 100 %');
      const guardar = page.getByRole('button', { name: 'Guardar', exact: true });
      await page.getByText('Ajustes de la unidad').click();
      await meta.fill('0');
      await guardar.click();
      await expect(page.getByRole('alert')).toContainText('entero de 1 a 100');
      await meta.fill('4');
      await guardar.click();
      await expect(rosa).toContainText('50 % · 2 de 4');
      await expect(rosa.getByRole('cell').nth(1)).toHaveText('15.5');
      await expect(rosa.getByRole('cell').last()).toHaveText('7.8');
      await expect(rosa).toContainText('1 por calificar');
      await expect(pendiente).toContainText('Aún no ingresa');
      await page.getByRole('button', { name: 'Por calificar (1)' }).click();
      await expect(rosa).toBeVisible();
      await expect(pendiente).toHaveCount(0);
      await page.getByRole('button', { name: 'Aún no ingresa (1)' }).click();
      await expect(rosa).toHaveCount(0);
      await page.getByRole('button', { name: 'Todos (2)' }).click();
      await revisarPagina(page);

      const suya = await otro.newPage();
      const erroresSuyos = vigilarErrores(suya);
      await ingresar(suya, correo);
      await suya.getByRole('button', { name: 'Mis notas', exact: true }).click();
      const notas = suya.getByRole('region', { name: 'Mis notas' });
      await expect(notas.getByRole('button', { name: 'Unidad 2, nota ajustada 7.8' })).toHaveAttribute(
        'aria-pressed',
        'true',
      );
      await expect(notas).toContainText('7.8 de 20 · nota ajustada');
      await expect(notas).toContainText('2 calificados · 1 sin confirmar · 1 por hacer');
      await expect(notas).toContainText('Promedio 15.5 × avance 50 % = 7.8');
      await expect(notas.getByRole('list', { name: 'Entregas del tema 5' }).getByRole('listitem')).toHaveCount(3);
      await notas.getByText('Cómo se calcula mi nota ajustada').click();
      await expect(notas.getByText('Si tu docente abre más ejercicios')).toHaveCount(0);
      await notas.getByRole('button', { name: 'Unidad 3, aún sin nota' }).click();
      await expect(notas).toContainText('Tu docente todavía no abre esta unidad.');
      await notas.getByRole('button', { name: /^Unidad 2/ }).click();
      await revisarPagina(suya);
      expect(erroresSuyos).toEqual([]);

      const espera = page.waitForEvent('download');
      await page.getByRole('button', { name: 'Descargar Excel' }).click();
      const descarga = await espera;
      expect(descarga.suggestedFilename()).toMatch(/^notas-propia-.*\.xlsx$/);
      const partes = unzipSync(new Uint8Array(await readFile(await descarga.path())));
      const xml = Object.values(partes)
        .map((p) => strFromU8(p))
        .join('');
      expect(xml).toContain('Rosa Prueba Notas');
      expect(xml).toContain(correo);
      expect(xml).toContain('<v>7.8</v>');

      await page.reload();
      await page.getByRole('button', { name: 'Notas', exact: true }).click();
      await page.getByText('Ajustes de la unidad').click();
      await expect(meta).toHaveValue('4');
      expect(errores).toEqual([]);
    } finally {
      await otro.close();
      await borrarDocente(docente);
      if (estudianteId) await servidor(`/auth/v1/admin/users/${estudianteId}`, { method: 'DELETE' });
    }
  });
});
