import { expect, test, type Page } from '@playwright/test';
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

/** Hoja ficticia, más grande de lo que se sube, para comprobar que se reduce. */
async function hojaDePrueba(page: Page, texto: string) {
  const base64 = await page.evaluate((t) => {
    const c = document.createElement('canvas');
    c.width = 2400;
    c.height = 1600;
    const x = c.getContext('2d');
    if (!x) throw new Error('sin lienzo');
    x.fillStyle = '#fff';
    x.fillRect(0, 0, 2400, 1600);
    x.fillStyle = '#123';
    x.font = '160px sans-serif';
    x.fillText(t, 200, 800);
    return c.toDataURL('image/png').split(',')[1] ?? '';
  }, texto);
  return { name: `${texto}.png`, mimeType: 'image/png', buffer: Buffer.from(base64, 'base64') };
}

test.describe('entregas con foto y calificación (H5)', () => {
  test.skip(!HAY_SERVIDOR && !process.env.CI, 'Necesita Supabase local y E2E_SUPABASE_SECRET_KEY en .env');

  test('el estudiante entrega, la docente califica y corrige, y la nota se ve con el tema cerrado', async ({
    page,
    browser,
    baseURL,
  }) => {
    test.setTimeout(120_000);
    const errores = vigilarErrores(page);
    const docente = await crearDocente();
    const correo = correoNuevo('e2e-ent');
    const alumno = await browser.newContext(baseURL ? { baseURL } : {});
    const titulo = `Honorarios ${docente.id.slice(0, 6)}`;
    let seccionId = '';

    try {
      const [seccion] = (await servidor(`/rest/v1/secciones?docente_id=eq.${docente.id}`)) as { id: string }[];
      if (!seccion) throw new Error('la docente de prueba no tiene sección');
      seccionId = seccion.id;
      await matricular(correo, seccionId);
      await servidor(`/rest/v1/matriculas?correo=eq.${encodeURIComponent(correo)}`, {
        method: 'PATCH',
        body: JSON.stringify({ nombres_moodle: 'Lucía Prueba Moodle' }),
      });
      // Otro ejercicio, para probar que al cambiar no se pierden las fotos elegidas. Va segundo por orden alfabético.
      await servidor('/rest/v1/ejercicios', {
        method: 'POST',
        body: JSON.stringify({
          docente_id: docente.id,
          tema: 1,
          titulo: `Zapatos ${docente.id.slice(0, 6)}`,
          enunciado: 'Otro caso.',
          preguntas: ['a) Resuelve.'],
        }),
      });
      const [ejercicio] = (await servidor('/rest/v1/ejercicios', {
        method: 'POST',
        body: JSON.stringify({
          docente_id: docente.id,
          tema: 1,
          titulo,
          enunciado: 'Un estudio cobra $x$ soles por hora.',
          preguntas: ['a) Plantea la ecuación.'],
        }),
      })) as { id: string }[];
      await servidor('/rest/v1/ejercicio_claves', {
        method: 'POST',
        body: JSON.stringify({ ejercicio_id: ejercicio?.id, resolucion: 'Clave reservada: $x = 40$' }),
      });
      await servidor('/rest/v1/aperturas', {
        method: 'POST',
        body: JSON.stringify({ seccion_id: seccionId, tema: 1, actividad: 'tutor' }),
      });

      // ---------------------------------------------------------------- Estudiante: entrega
      const vista = await alumno.newPage();
      const erroresAlumno = vigilarErrores(vista);
      await ingresar(vista, correo);
      await aceptarAvisoSiAparece(vista);
      await vista.getByText('Derecho', { exact: true }).click();
      await vista
        .getByRole('button')
        .filter({ hasText: /Guardar|Continuar|Confirmar/ })
        .click();
      await desplegarTema(vista, 1, 'Pendiente');
      await vista.getByRole('button', { name: /^Ver ejercicios de/ }).click();
      const mapa = vista.getByRole('navigation', { name: 'Ejercicios del tema' });
      const item = vista.getByRole('article', { name: titulo });
      // El banco base puede traer más ejercicios: se busca el de esta prueba.
      for (const n of await mapa.getByRole('button').all()) {
        if (await item.isVisible()) break;
        await n.click();
      }
      await expect(item).toContainText('Sin entregar');
      await expect(vista.getByText('Clave reservada')).toHaveCount(0);

      await item.getByLabel('Foto de tu desarrollo').setInputFiles(await hojaDePrueba(vista, 'Primera'));
      await expect(item.getByAltText('Foto 1 por enviar')).toBeVisible();
      await revisarPagina(vista);
      await vista.getByRole('button', { name: 'Siguiente' }).click();
      await expect(item).toBeHidden();
      await expect(mapa.getByRole('button', { name: /con fotos sin enviar/ })).toBeVisible();
      await vista.getByRole('button', { name: 'Anterior' }).click();
      await expect(item.getByAltText('Foto 1 por enviar')).toBeVisible();

      // Sin conexión no se pierde la foto, y al volver se envía.
      await vista.route('**/storage/v1/object/entregas/**', (r) => r.abort());
      await item.getByRole('button', { name: 'Enviar', exact: true }).click();
      await expect(item.getByRole('alert')).toContainText('Tus fotos siguen aquí', { timeout: 15_000 });
      await vista.unroute('**/storage/v1/object/entregas/**');
      erroresAlumno.length = 0; // los de la caída provocada
      await item.getByRole('button', { name: 'Enviar', exact: true }).click();
      // La primera subida puede tardar unos segundos si el servicio de fotos acaba de encenderse.
      await expect(item.getByText('Tu entrega se envió.')).toBeVisible({ timeout: 20_000 });

      // Cambia las fotos antes de la nota.
      await item
        .getByLabel('Cambiar las fotos')
        .setInputFiles([await hojaDePrueba(vista, 'Segunda'), await hojaDePrueba(vista, 'Tercera')]);
      await expect(item.getByAltText('Foto 2 por enviar')).toBeVisible();
      await item.getByRole('button', { name: 'Enviar', exact: true }).click();
      await expect(item.getByAltText('Foto 1 por enviar')).toHaveCount(0, { timeout: 20_000 });
      await expect(mapa.getByRole('button', { name: /enviado, sin confirmar/ })).toBeVisible();
      const consulta = `/rest/v1/entregas?seccion_id=eq.${seccionId}&select=fotos,nota`;
      const guardadas = (await servidor(consulta)) as { fotos: string[] }[];
      expect(guardadas).toHaveLength(1);
      expect(guardadas[0]?.fotos).toHaveLength(2);
      const carpeta = guardadas[0]?.fotos[0]?.split('/').slice(0, 2).join('/');
      const archivos = (await servidor('/storage/v1/object/list/entregas', {
        method: 'POST',
        body: JSON.stringify({ prefix: carpeta }),
      })) as { metadata: { size: number; mimetype: string } }[];
      expect(archivos, 'la foto reemplazada se borró').toHaveLength(2);
      for (const a of archivos) {
        expect(a.metadata.mimetype).toBe('image/jpeg');
        expect(a.metadata.size).toBeLessThan(1_000_000);
      }

      // Envío definitivo: pregunta antes, y después las fotos ya no cambian.
      const confirmar = vista.getByRole('button', { name: 'Confirmar envío definitivo' });
      await revisarPagina(vista);
      vista.once('dialog', (d) => void d.dismiss());
      await confirmar.click();
      await expect(item.getByLabel('Cambiar las fotos')).toBeAttached();
      vista.once('dialog', (d) => void d.accept());
      await confirmar.click();
      await expect(mapa.getByRole('button', { name: /confirmado, espera nota/ })).toBeVisible();
      await expect(item).toContainText('Envío confirmado');
      await expect(item.getByLabel('Cambiar las fotos')).toHaveCount(0);
      await expect(confirmar).toHaveCount(0);

      // ---------------------------------------------------------------- Docente: califica
      await ingresar(page, docente.correo);
      await aceptarAvisoSiAparece(page);
      await page.getByRole('button', { name: 'Calificar', exact: true }).click();
      await expect(page.getByRole('button', { name: 'Por calificar (1)' })).toBeVisible();
      // Ingresó con el enlace por correo: se reconoce por el nombre de la lista de Moodle.
      await expect(page.getByText('Lucía Prueba Moodle')).toBeVisible();
      await revisarPagina(page);
      await page.getByLabel('Agrupar por').selectOption('ejercicio');
      await expect(page.getByRole('region', { name: titulo })).toContainText('Lucía Prueba Moodle');
      await page.getByLabel('Agrupar por').selectOption('estudiante');

      // Una foto confirmada que no se lee: la docente deja cambiarla, y el estudiante vuelve a confirmar.
      await page.getByRole('button', { name: new RegExp(titulo) }).click();
      page.once('dialog', (d) => void d.accept());
      await page.getByRole('button', { name: 'Permitir que cambie la foto' }).click();
      await expect(page.getByText('ya puede cambiar sus fotos')).toBeVisible();
      await expect(page.getByText('Sin confirmar', { exact: true })).toBeVisible();
      await page.getByRole('button', { name: new RegExp(titulo) }).click();
      const foto = page.getByRole('img', { name: /^Foto 1 de 2/ });
      await expect(foto).toBeVisible();
      expect(await foto.evaluate((i: HTMLImageElement) => [i.naturalWidth, i.naturalHeight])).toEqual([1800, 1200]);
      const primera = page.getByRole('figure').first();
      await primera.getByRole('button', { name: 'Girar' }).click();
      await expect(foto).toHaveCSS('transform', /matrix\(0, 1, -1, 0/);
      await primera.getByRole('button', { name: 'Acercar' }).click();
      await revisarPagina(page);
      await page.getByText('Ver enunciado y clave de respuestas').click();
      await expect(page.getByText('Clave reservada')).toBeVisible();

      await page.getByLabel('Nota (0 a 20)').fill('21');
      await page.getByRole('button', { name: 'Guardar nota' }).click();
      await expect(page.getByRole('alert')).toContainText('nota entera de 0 a 20');
      await page.getByRole('group', { name: 'Notas rápidas' }).getByRole('button', { name: '14' }).click();
      await expect(page.getByLabel('Nota (0 a 20)')).toHaveValue('14');
      await page.getByLabel(/Comentario para el estudiante/).fill('Revisa las unidades.');
      await page.getByRole('button', { name: 'Guardar nota' }).click();
      await expect(page.getByText(/^Guardado: .*14 \/ 20/)).toBeVisible();
      await expect(page.getByText('No hay entregas por calificar.')).toBeVisible();

      // Corrige la nota, reutilizando el comentario.
      await page.getByRole('button', { name: 'Calificadas (1)' }).click();
      await page.getByRole('button', { name: new RegExp(titulo) }).click();
      await expect(page.getByLabel('Nota (0 a 20)')).toHaveValue('14');
      await page.getByLabel(/Comentario para el estudiante/).fill('');
      await page.getByLabel('Usar un comentario anterior').selectOption({ label: 'Revisa las unidades.' });
      await expect(page.getByLabel(/Comentario para el estudiante/)).toHaveValue('Revisa las unidades.');
      await page.getByLabel('Nota (0 a 20)').fill('16');
      await page.getByRole('button', { name: 'Corregir nota' }).click();
      await expect(page.getByText(/^Guardado: .*16 \/ 20/)).toBeVisible();

      // ---------------------------------------------------------------- Estudiante: ve su nota con el tema cerrado
      await servidor(`/rest/v1/aperturas?seccion_id=eq.${seccionId}`, {
        method: 'PATCH',
        body: JSON.stringify({
          abre_en: new Date(Date.now() - 86_400_000).toISOString(),
          cierra_en: new Date(Date.now() - 60_000).toISOString(),
        }),
      });
      await vista.reload();
      await expect(vista.getByText('No hay temas abiertos ahora.')).toBeVisible();
      await expect(vista.getByRole('button', { name: /^Ver ejercicios de/ })).toHaveCount(0);
      await vista.getByRole('button', { name: 'Mis notas', exact: true }).click();
      const mia = vista
        .getByRole('list', { name: 'Entregas del tema 1' })
        .getByRole('listitem')
        .filter({ hasText: titulo });
      await expect(mia).toContainText('Nota: 16 / 20');
      await mia.getByText(titulo).first().click();
      await expect(mia.getByText('Revisa las unidades.')).toBeVisible();
      await expect(mia.getByText('Un estudio cobra')).toBeVisible();
      await expect(mia.getByRole('img', { name: /^Foto 1 de 2/ })).toBeVisible();
      await revisarPagina(vista);

      expect(errores).toEqual([]);
      expect(erroresAlumno).toEqual([]);
    } finally {
      await alumno.close();
      if (seccionId) {
        const filas = (await servidor(`/rest/v1/entregas?seccion_id=eq.${seccionId}&select=fotos`)) as {
          fotos: string[];
        }[];
        const prefixes = filas.flatMap((f) => f.fotos);
        if (prefixes.length > 0)
          await servidor('/storage/v1/object/entregas', { method: 'DELETE', body: JSON.stringify({ prefixes }) });
      }
      await borrarDocente(docente);
    }
  });
});
