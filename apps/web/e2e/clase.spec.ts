import { expect, test } from '@playwright/test';
import {
  aceptarAvisoSiAparece,
  borrarDocente,
  correoNuevo,
  crearDocente,
  desplegarUnidades,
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
      // Solo se despliega la unidad que toca; las demás se abren al tocarlas.
      await expect(page.getByText('0 de 14 temas vistos')).toBeVisible();
      await expect(lista.getByRole('listitem')).toHaveCount(4);
      const unidad3 = lista.getByRole('button', { name: /^Unidad 3/ });
      await expect(lista.getByRole('button', { name: /^Unidad 1/ })).toContainText('Vas aquí');
      await expect(unidad3).toContainText('Sin empezar');
      await revisarPagina(page);
      await desplegarUnidades(page);
      await expect(lista.getByRole('listitem')).toHaveCount(14);
      await expect(page.getByText('Semana 8: evaluación parcial')).toBeVisible();
      const tema = lista.getByRole('listitem').filter({ hasText: 'Modelado exponencial' });
      await expect(tema).toContainText('Tema 8 · Semana 9');
      await expect(tema).toContainText('Cerrado');
      await expect(tema.getByRole('button', { name: /^Ver avance/ })).toHaveCount(0);
      await tema.getByRole('button', { name: /^Abrir certificación/ }).click();
      await expect(tema).toContainText('Certificación: Abierto sin fecha de cierre');
      await expect(tema).toContainText('Tareas: Cerrado');
      await expect(unidad3).toContainText('1 de 4 temas vistos');
      await expect(unidad3).toContainText('Vas aquí');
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
      await expect(lucia).toContainText('Fase 1, Comprende · 0 de 9 retos', { timeout: 15_000 });
      // Conectado mientras la tiene a la vista, con un cuadradito por reto.
      await expect(lucia).toContainText('Conectado', { timeout: 15_000 });
      await expect(page.getByText('1 de 2 conectado ahora')).toBeVisible();
      await expect(lucia.locator('.cuadradito')).toHaveCount(9);
      await expect(lucia.locator('.cuadradito-hecho')).toHaveCount(0);
      await verParte(vista, 'Tu reto');
      await vista
        .getByRole('group', { name: 'Alternativas' })
        .getByRole('button')
        .filter({ hasText: /^Crece/ })
        .click();
      await vista.getByRole('article').getByRole('button', { name: 'Comprobar' }).click();
      await expect(lucia).toContainText('1 de 9 retos', { timeout: 15_000 });
      await expect(lucia.locator('.cuadradito-hecho')).toHaveCount(1);
      await expect(page.getByRole('region', { name: '¿En qué reto van?' })).toBeVisible();
      await expect(grupos).toContainText('En curso (1)');
      await revisarPagina(page);

      await grupos.getByRole('button', { name: /^Sin entrar/ }).click();
      await expect(filas).toHaveCount(1);
      await expect(lucia).toHaveCount(0);
      await grupos.getByRole('button', { name: /^Completaron/ }).click();
      await expect(page.getByText('Nadie en este grupo.')).toBeVisible();

      // Pasado un minuto sin avisos, deja de estar conectada.
      await grupos.getByRole('button', { name: /^Todos/ }).click();
      await servidor(`/rest/v1/avances?seccion_id=eq.${seccion.id}`, {
        method: 'PATCH',
        body: JSON.stringify({ visto_en: new Date(Date.now() - 90_000).toISOString() }),
      });
      await expect(lucia).toContainText('Desconectado · Última actividad: hace', { timeout: 15_000 });

      // Proyectar y volver regresa al avance; cerrar quita el tema al estudiante.
      await page.getByRole('button', { name: /^Proyectar/ }).click();
      await expect(page.getByText('tus respuestas no se guardan')).toBeVisible();
      await page.getByRole('button', { name: 'Volver', exact: true }).click();
      await expect(grupos).toContainText('En curso (1)');
      await page.getByRole('button', { name: /^Cerrar certificación/ }).click();
      await expect(page.getByText(/^Cerró el/)).toHaveCount(1);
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

  test('la docente deja la tarea desde «Clase», le cambia la fecha y la cierra', async ({ page }) => {
    const errores = vigilarErrores(page);
    const docente = await crearDocente();
    try {
      const [seccion] = (await servidor(`/rest/v1/secciones?docente_id=eq.${docente.id}`)) as { id: string }[];
      const aperturas = async () =>
        (await servidor(`/rest/v1/aperturas?seccion_id=eq.${seccion?.id}&select=tema,actividad,cierra_en`)) as {
          tema: number;
          actividad: string;
          cierra_en: string | null;
        }[];
      await ingresar(page, docente.correo);
      await aceptarAvisoSiAparece(page);
      await page.getByRole('button', { name: 'Clase', exact: true }).click();
      const tema = page.getByRole('list', { name: 'Certificaciones' }).getByRole('listitem').first();
      const fechas = tema.getByRole('form', { name: /^Fechas de la tarea/ });

      await tema.getByRole('button', { name: /^Dejar tarea/ }).click();
      await expect(fechas).toContainText('visibles en «Ejercicios»');
      await expect(fechas.getByLabel('Se cierra el (opcional)')).not.toHaveValue('');
      await revisarPagina(page);
      await fechas.getByRole('button', { name: 'Guardar fechas' }).click();
      await expect(fechas).toHaveCount(0);
      await expect(tema).toContainText('Tareas: Abierto hasta el');
      // Dejar la tarea no abre la certificación ni cuenta como tema visto.
      await expect(tema).toContainText('Certificación: Cerrado');
      await expect(page.getByText('0 de 14 temas vistos')).toBeVisible();
      expect(await aperturas()).toMatchObject([{ tema: 1, actividad: 'tutor' }]);

      await tema.getByRole('button', { name: /^Cambiar tarea/ }).click();
      await fechas.getByLabel('Se cierra el (opcional)').fill('');
      await fechas.getByRole('button', { name: 'Guardar fechas' }).click();
      await expect(tema).toContainText('Tareas: Abierto sin fecha de cierre');
      expect(await aperturas()).toMatchObject([{ cierra_en: null }]);

      await tema.getByRole('button', { name: /^Cambiar tarea/ }).click();
      await fechas.getByRole('button', { name: 'Cerrar tarea' }).click();
      await expect(tema).toContainText('Tareas: Cerró el');
      await expect(tema.getByRole('button', { name: /^Dejar tarea/ })).toBeVisible();
      await revisarPagina(page);
      expect(errores).toEqual([]);
    } finally {
      await borrarDocente(docente);
    }
  });
});
