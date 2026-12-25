import { expect, test, type Page } from '@playwright/test';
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

async function crearEstudiante(prefijo: string, nombre: string, seccionId: string) {
  const correo = correoNuevo(prefijo);
  await matricular(correo, seccionId);
  const { id } = (await servidor('/auth/v1/admin/users', {
    method: 'POST',
    body: JSON.stringify({ email: correo, email_confirm: true, user_metadata: { full_name: nombre } }),
  })) as { id: string };
  await servidor(`/rest/v1/perfiles?id=eq.${id}`, {
    method: 'PATCH',
    body: JSON.stringify({ carrera: 'derecho', consentimiento_en: new Date().toISOString() }),
  });
  return { id, correo };
}

const responder = async (page: Page, texto: string) => {
  await page.getByRole('group', { name: 'Alternativas' }).getByText(texto, { exact: true }).click();
  await page.getByRole('button', { name: 'Enviar respuesta' }).click();
  await expect(page.getByText('Respuesta enviada.')).toBeVisible();
};

test.describe('retos relámpago en vivo (H3)', () => {
  test.skip(!HAY_SERVIDOR && !process.env.CI, 'Necesita Supabase local y E2E_SUPABASE_SECRET_KEY en .env');

  test('la docente marca el ritmo y la clase responde, con una caída de conexión', async ({
    page,
    browser,
    contextOptions,
  }) => {
    test.setTimeout(150_000);
    const errores = vigilarErrores(page);
    const docente = await crearDocente();
    const contextos = [await browser.newContext(contextOptions), await browser.newContext(contextOptions)];
    const ids: string[] = [];
    try {
      const [seccion] = (await servidor(`/rest/v1/secciones?docente_id=eq.${docente.id}`)) as { id: string }[];
      if (!seccion) throw new Error('la docente de prueba no tiene sección');
      const rosa = await crearEstudiante('e2e-r1', 'ROSA MARIA QUISPE PRUEBA', seccion.id);
      const luis = await crearEstudiante('e2e-r2', 'Luis Ensayo', seccion.id);
      ids.push(rosa.id, luis.id);
      const [p1, p2] = (await Promise.all(contextos.map((c) => c.newPage()))) as [Page, Page];
      const erroresAlumna = vigilarErrores(p1);
      const avisos: string[] = [];
      p1.on('websocket', (ws) => ws.on('framereceived', (f) => avisos.push(String(f.payload))));

      await ingresar(p1, rosa.correo);
      await expect(p1.getByRole('heading', { name: 'Tus temas' })).toBeVisible();
      await expect(p1.getByText('Reto relámpago en vivo')).toHaveCount(0);

      // La docente abre la sala.
      await ingresar(page, docente.correo);
      await aceptarAvisoSiAparece(page);
      await page.getByRole('button', { name: 'En vivo', exact: true }).click();
      await expect(page.getByLabel('Tiempo por pregunta')).toHaveValue('90');
      await page.getByLabel('Tema', { exact: true }).selectOption('8');
      await page.getByRole('button', { name: 'Abrir la sala' }).click();
      await expect(page.getByText('0 de 2 estudiantes en la sala.')).toBeVisible();

      // La estudiante recibe el aviso, señala su apellido y entra.
      await p1.getByRole('button', { name: 'Entrar a la sala' }).click();
      await expect(p1.getByText('Aparecerás como Rosa Q.')).toBeVisible();
      await revisarPagina(p1);
      await p1.getByRole('button', { name: 'Confirmar nombre' }).click();
      await expect(p1.getByText('Ya estás en la sala.')).toBeVisible();
      await ingresar(p2, luis.correo);
      await p2.getByRole('button', { name: 'Entrar a la sala' }).click();
      await p2.getByRole('button', { name: 'Confirmar nombre' }).click();
      await expect(p2.getByText('Ya estás en la sala.')).toBeVisible();
      await expect(page.getByText('2 de 2 estudiantes en la sala.')).toBeVisible();

      // Pregunta 1: nadie ve la solución hasta que la docente cierra.
      await page.getByRole('button', { name: 'Lanzar la primera pregunta' }).click();
      await expect(p1.getByText('Pista:')).toBeVisible();
      await expect(page.getByText('Pista:')).toBeVisible();
      await responder(p1, 'Crece');
      await responder(p2, 'Decrece');
      await expect(page.getByText('Respondieron 2 de 2.')).toBeVisible();
      await expect(p1.getByText('Por qué:')).toHaveCount(0);
      await expect(page.getByText('Por qué:')).toHaveCount(0);
      await revisarPagina(p1);
      await revisarPagina(page);
      await page.getByRole('button', { name: 'Cerrar la pregunta y ver la respuesta' }).click();
      await expect(p1.getByText(/¡Correcto! \+(9|10) puntos/)).toBeVisible();
      await expect(p1.getByText('Por qué:')).toBeVisible();
      await expect(p2.getByText('Esta vez no.')).toBeVisible();
      await expect(page.getByRole('list', { name: 'Ranking' }).getByRole('listitem').first()).toContainText('Rosa Q.');
      await expect(page.getByText('QUISPE')).toHaveCount(0);
      await revisarPagina(page);
      await revisarPagina(p1);

      // Pregunta 2: Luis se queda sin señal, vuelve y alcanza a responder.
      await contextos[1]?.setOffline(true);
      await page.getByRole('button', { name: 'Lanzar la siguiente pregunta' }).click();
      await responder(p1, 'Crece');
      await contextos[1]?.setOffline(false);
      await responder(p2, 'Decrece');

      // La docente recarga la página y sigue en la misma sala.
      await page.reload();
      await page.getByRole('button', { name: 'En vivo', exact: true }).click();
      await expect(page.getByText('Pregunta 2 de 5')).toBeVisible();
      await page.getByRole('button', { name: 'Cerrar la pregunta y ver la respuesta' }).click();
      await expect(p2.getByText(/¡Correcto!/)).toBeVisible();

      // Termina antes de la última y todos ven el ranking.
      page.once('dialog', (d) => void d.accept());
      await page.getByRole('button', { name: 'Terminar la sala' }).click();
      await expect(p1.getByText('¡Ronda terminada!')).toBeVisible();
      await expect(p1.getByRole('list', { name: 'Ranking' }).getByRole('listitem')).toHaveCount(2);
      await revisarPagina(p1);

      // Otra sala: la estudiante puede no entrar y seguir con sus temas.
      await page.getByRole('button', { name: 'Abrir la sala' }).click();
      await expect(p1.getByRole('button', { name: 'Entrar a la sala' })).toBeVisible();
      await p1.getByRole('button', { name: 'Ahora no, volver al inicio' }).click();
      await expect(p1.getByRole('heading', { name: 'Tus temas' })).toBeVisible();
      expect(
        avisos.some((a) => a.includes('sala{')),
        'el aviso llegó por el canal en vivo',
      ).toBe(true);
      expect(avisos.join(' '), 'el canal no lleva contenido').not.toMatch(/Crece|correcta/);
      expect(errores).toEqual([]);
      expect(erroresAlumna).toEqual([]);
    } finally {
      await Promise.all(contextos.map((c) => c.close()));
      await borrarDocente(docente);
      for (const id of ids) await servidor(`/auth/v1/admin/users/${id}`, { method: 'DELETE' });
    }
  });
});
