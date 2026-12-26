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
  verParte,
  vigilarErrores,
} from './ayudas.ts';

test.describe('avance en clase (H6)', () => {
  test.skip(!HAY_SERVIDOR && !process.env.CI, 'Necesita Supabase local y E2E_SUPABASE_SECRET_KEY en .env');

  test('la docente abre un tema y ve quién entra y hasta dónde llega', async ({ page, browser, baseURL }) => {
    test.setTimeout(90_000);
    const errores = vigilarErrores(page);
    const docente = await crearDocente();
    const correo = correoNuevo('e2e-clase');
    const alumno = await browser.newContext(baseURL ? { baseURL } : {});
    try {
      const [seccion] = (await servidor(`/rest/v1/secciones?docente_id=eq.${docente.id}`)) as { id: string }[];
      if (!seccion) throw new Error('la docente de prueba no tiene sección');
      await matricular(correo, seccion.id);
      await matricular(correoNuevo('e2e-ausente'), seccion.id);
      await servidor(`/rest/v1/matriculas?correo=eq.${encodeURIComponent(correo)}`, {
        method: 'PATCH',
        body: JSON.stringify({ nombres_moodle: 'Lucía Prueba Moodle' }),
      });

      await ingresar(page, docente.correo);
      await aceptarAvisoSiAparece(page);
      await page.getByRole('button', { name: 'Clase', exact: true }).click();
      const lista = page.getByRole('list', { name: 'Certificaciones' });
      await expect(lista.getByRole('listitem')).toHaveCount(14);
      await expect(page.getByText('Semana 8: evaluación parcial')).toBeVisible();
      const tema = lista.getByRole('listitem').filter({ hasText: 'Modelado exponencial' });
      await expect(tema).toContainText('Tema 8 · Semana 9');
      await expect(tema).toContainText('Cerrado');
      await expect(tema.getByRole('button', { name: /^Ver avance/ })).toHaveCount(0);
      await tema.getByRole('button', { name: /^Abrir/ }).click();
      await expect(tema).toContainText('Abierto sin fecha de cierre');
      await revisarPagina(page);

      await tema.getByRole('button', { name: /^Ver avance/ }).click();
      const grupos = page.getByRole('group', { name: 'Estudiantes que se muestran' });
      const filas = page.getByRole('list', { name: 'Avance por estudiante' }).getByRole('listitem');
      await expect(grupos).toContainText('Sin entrar (2)');
      await expect(filas.first()).toContainText('Aún no ingresa a la plataforma');

      // El estudiante entra desde su propio dispositivo: la docente lo ve sin recargar.
      const vista = await alumno.newPage();
      await ingresar(vista, correo);
      await aceptarAvisoSiAparece(vista);
      await vista.getByText('Derecho', { exact: true }).click();
      await vista
        .getByRole('button')
        .filter({ hasText: /Guardar|Continuar|Confirmar/ })
        .click();
      const lucia = filas.filter({ hasText: 'Lucía Prueba Moodle' });
      await expect(lucia).toContainText('Sin entrar', { timeout: 15_000 });
      await desplegarTema(vista, 8);
      await vista.getByRole('button', { name: /^Empezar certificación/ }).click();
      await expect(lucia).toContainText('Fase 1, Explora · 0 de 9 retos', { timeout: 15_000 });
      await verParte(vista, 'Tu reto');
      await vista
        .getByRole('group', { name: 'Alternativas' })
        .getByRole('button')
        .filter({ hasText: /^Crece/ })
        .click();
      await vista.getByRole('button', { name: 'Comprobar' }).click();
      await expect(lucia).toContainText('1 de 9 retos', { timeout: 15_000 });
      await expect(lucia).toContainText('Última actividad: hace un momento');
      await expect(grupos).toContainText('En curso (1)');
      await revisarPagina(page);

      await grupos.getByRole('button', { name: /^Sin entrar/ }).click();
      await expect(filas).toHaveCount(1);
      await expect(lucia).toHaveCount(0);
      await grupos.getByRole('button', { name: /^Completaron/ }).click();
      await expect(page.getByText('Nadie en este grupo.')).toBeVisible();

      // Proyectar y volver regresa al avance; cerrar quita el tema al estudiante.
      await page.getByRole('button', { name: /^Proyectar/ }).click();
      await expect(page.getByText('tus respuestas no se guardan')).toBeVisible();
      await page.getByRole('button', { name: 'Volver', exact: true }).click();
      await expect(grupos).toContainText('En curso (1)');
      await page.getByRole('button', { name: /^Cerrar: / }).click();
      await expect(page.getByText(/^Cerró el/)).toBeVisible();
      await vista.reload();
      await expect(vista.getByRole('button', { name: /^(Empezar|Continuar) certificación/ })).toHaveCount(0);
      await page.getByRole('button', { name: /Todas las certificaciones/ }).click();
      await expect(tema).toContainText('Cerró el');

      expect(errores).toEqual([]);
    } finally {
      await alumno.close();
      await borrarDocente(docente);
    }
  });
});
