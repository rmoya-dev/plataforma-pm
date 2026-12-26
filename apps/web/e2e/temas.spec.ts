import { expect, test } from '@playwright/test';
import {
  aceptarAvisoSiAparece,
  borrarDocente,
  correoNuevo,
  crearDocente,
  desplegarTema,
  HAY_SERVIDOR,
  ingresar,
  matricular,
  revisarPagina,
  servidor,
  vigilarErrores,
} from './ayudas.ts';

test.describe('temas y fechas (H5)', () => {
  test.skip(!HAY_SERVIDOR && !process.env.CI, 'Necesita Supabase local y E2E_SUPABASE_SECRET_KEY en .env');

  test('la docente abre la unidad 1 y el estudiante ve solo esa unidad', async ({ page, browser, baseURL }) => {
    test.slow();
    const errores = vigilarErrores(page);
    const docente = await crearDocente();
    const correo = correoNuevo('e2e-tema');
    const alumno = await browser.newContext(baseURL ? { baseURL } : {});

    try {
      const [seccion] = (await servidor(`/rest/v1/secciones?docente_id=eq.${docente.id}`)) as { id: string }[];
      if (!seccion) throw new Error('la docente de prueba no tiene sección');
      await matricular(correo, seccion.id);

      await ingresar(page, docente.correo);
      await aceptarAvisoSiAparece(page);
      await page.getByRole('button', { name: new RegExp(docente.seccion) }).click();
      const vistas = page.getByRole('group', { name: 'Vista de la sección' });
      await expect(vistas).toContainText('Estudiantes (1)');
      const panel = page.getByRole('region', { name: 'Temas y fechas' });
      await expect(panel.getByRole('checkbox', { name: /Crecimiento poblacional: cálculo/ })).toBeVisible();
      await expect(panel).toContainText('Semana 15');
      await panel.getByLabel('Modalidad').selectOption('semipresencial');
      await expect(panel).not.toContainText('Semana 15');

      // Estudiante, antes de abrir: no hay temas.
      const vista = await alumno.newPage();
      await ingresar(vista, correo);
      await aceptarAvisoSiAparece(vista);
      await vista.getByText('Derecho', { exact: true }).click();
      await vista
        .getByRole('button')
        .filter({ hasText: /Guardar|Continuar|Confirmar/ })
        .click();
      await expect(vista.getByText('Tu docente todavía no abre ningún tema')).toBeVisible();

      await panel.getByRole('checkbox', { name: 'Toda la unidad 1' }).check();
      await panel.getByRole('button', { name: 'Abrir seleccionados (4)' }).click();
      await expect(panel.getByText('Fechas guardadas.')).toBeVisible();
      await expect(panel.getByText(/Abierto hasta el/)).toHaveCount(4);
      await revisarPagina(page);

      await vista.reload();
      await expect(vista.getByRole('heading', { name: /Unidad 1/ })).toBeVisible();
      await expect(vista.getByRole('heading', { name: /Unidad 2/ })).toHaveCount(0);
      await expect(vista.getByText(/abierto hasta el/)).toHaveCount(4);
      await revisarPagina(vista);

      // Cerrar un tema antes de su fecha.
      await panel.getByRole('checkbox', { name: /Ecuaciones lineales/ }).check();
      await panel.getByRole('button', { name: 'Cerrar ahora' }).click();
      await expect(panel.getByText('Temas cerrados.')).toBeVisible();
      // Al volver a la página se actualiza sola: el tema cerrado ya no está en la lista.
      await vista.evaluate(() => document.dispatchEvent(new Event('visibilitychange')));
      const temas = vista.getByRole('region', { name: /^Temas de/ });
      await expect(vista.getByText(/abierto hasta el/)).toHaveCount(3);
      await expect(temas.getByRole('listitem').filter({ hasText: '1. Ecuaciones lineales' })).toHaveCount(0);
      // Se despliega un tema a la vez, y las unidades sin temas abiertos lo dicen.
      await desplegarTema(vista, 2);
      await temas.getByRole('listitem').filter({ hasText: '3. Ingreso' }).locator('summary').click();
      await expect(temas.locator('details[open]')).toHaveCount(1);
      await revisarPagina(vista);
      await temas.getByRole('button', { name: 'Unidad 2, sin temas abiertos' }).click();
      await expect(temas).toContainText('No hay temas abiertos en esta unidad.');

      // Una unidad posterior ya cerrada no se elige al entrar ni aparece «al día» (caso de la responsable).
      await servidor('/rest/v1/aperturas', {
        method: 'POST',
        body: JSON.stringify({
          seccion_id: seccion.id,
          tema: 8,
          actividad: 'certificacion',
          abre_en: new Date(Date.now() - 86_400_000).toISOString(),
          cierra_en: new Date(Date.now() - 60_000).toISOString(),
        }),
      });
      await vista.reload();
      await expect(vista.getByRole('heading', { name: /^Unidad 1/ })).toBeVisible();
      await temas.getByRole('button', { name: 'Unidad 3, sin temas abiertos' }).click();
      await expect(temas.getByRole('listitem')).toHaveCount(0);

      // Las dos actividades a la vez.
      await panel.getByRole('checkbox', { name: /Máximos y mínimos/ }).check();
      await panel.getByRole('button', { name: 'Ambas' }).click();
      await panel.getByRole('button', { name: 'Abrir seleccionados (1)' }).click();
      await expect(panel.getByText('Fechas guardadas.')).toBeVisible();
      await expect(panel.getByText(/Abierto hasta el/)).toHaveCount(4);

      expect(errores).toEqual([]);
    } finally {
      await alumno.close();
      await borrarDocente(docente);
    }
  });
});
