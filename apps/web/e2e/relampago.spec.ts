import { expect, test, type Page } from '@playwright/test';
import {
  verParte,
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

/** Capturas para revisar el diseño a ojo: solo si se pide con FOTOS=carpeta. */
const foto = async (page: Page, nombre: string) => {
  if (!process.env.FOTOS) return;
  await page.waitForTimeout(2000);
  await page.screenshot({ path: `${process.env.FOTOS}/${test.info().project.name}-${nombre}.png` });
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
      // Matriculada que no llega a entrar.
      await matricular(correoNuevo('e2e-r3'), seccion.id);
      await servidor('/rest/v1/aperturas', {
        method: 'POST',
        body: JSON.stringify({ seccion_id: seccion.id, tema: 8, actividad: 'certificacion' }),
      });
      const [p1, p2] = (await Promise.all(contextos.map((c) => c.newPage()))) as [Page, Page];
      const erroresAlumna = vigilarErrores(p1);
      const avisos: string[] = [];
      p1.on('websocket', (ws) => ws.on('framereceived', (f) => avisos.push(String(f.payload))));

      await p1.addInitScript(() => {
        const w = window as unknown as { vibraciones: number };
        w.vibraciones = 0;
        navigator.vibrate = () => (w.vibraciones += 1) > 0;
      });
      await ingresar(p1, rosa.correo);
      await expect(p1.getByRole('heading', { name: 'Tus temas' })).toBeVisible();
      const llamado = p1.getByRole('dialog', { name: '¡Empieza un reto en vivo!' });
      await expect(llamado).toHaveCount(0);
      // Está a mitad de una certificación, lejos del inicio de la página.
      await p1.getByRole('region', { name: 'Lo siguiente' }).getByRole('button').click();
      await verParte(p1, 'Laboratorio');
      await p1.getByRole('button', { name: 'Explora', exact: true }).click();
      const grafica = p1.locator('.laboratorio .grafica-lienzo');
      const ancho = (await grafica.boundingBox())?.width ?? 0;
      expect(ancho).toBeGreaterThan(100);
      await p1.evaluate(() => window.scrollTo(0, document.body.scrollHeight));

      // La docente abre la sala.
      await ingresar(page, docente.correo);
      await aceptarAvisoSiAparece(page);
      await page.getByRole('button', { name: 'En vivo', exact: true }).click();
      await expect(page.getByLabel('Tiempo por pregunta')).toHaveValue('90');
      await page.getByLabel('Tema', { exact: true }).selectOption('8');
      await page.getByRole('checkbox', { name: 'Dar puntos por rapidez' }).check();
      await page.getByRole('button', { name: 'Abrir la sala' }).click();
      await expect(page.getByText('0 de 3 estudiantes en la sala.')).toBeVisible();

      // La proyección se abre en otra ventana y muestra cómo entrar.
      const abre = page.waitForEvent('popup');
      await page.getByRole('link', { name: 'Abrir para proyectar' }).click();
      const proyector = await abre;
      const erroresProyector = vigilarErrores(proyector);
      await expect(proyector.getByRole('img', { name: 'Código QR para entrar' })).toBeVisible();
      await expect(proyector.getByText('0 de 3 ya entraron')).toBeVisible();
      await revisarPagina(proyector);
      await foto(proyector, 'proyector-1-espera');

      // La estudiante entra sin llenar nada: su nombre ya está propuesto y puede corregirlo.
      await expect(llamado).toBeInViewport();
      await expect(p1).toHaveTitle(/¡Empezó el reto!/);
      expect(await p1.evaluate(() => (window as unknown as { vibraciones: number }).vibraciones)).toBeGreaterThan(0);
      await revisarPagina(p1);
      await foto(p1, 'estudiante-0-aviso');
      await p1.getByRole('button', { name: 'Ahora no' }).click();
      await expect(llamado).toHaveCount(0);
      await expect(p1).not.toHaveTitle(/reto/);
      const barra = p1.getByRole('complementary', { name: 'Reto en vivo' });
      await expect(barra).toBeInViewport();
      await foto(p1, 'estudiante-0-barra');
      // La barra no tapa la calculadora de la certificación: ni el botón ni la ventana.
      await p1.getByRole('button', { name: 'Calculadora', exact: true }).click();
      const flotante = p1.getByRole('dialog', { name: 'Calculadora' });
      const [abajo, borde] = [await flotante.boundingBox(), await barra.boundingBox()];
      expect((abajo?.y ?? 0) + (abajo?.height ?? Infinity)).toBeLessThanOrEqual(borde?.y ?? 0);
      await expect(flotante).toBeInViewport({ ratio: 1 });
      await flotante.getByRole('button', { name: 'Cerrar la calculadora' }).click();
      await barra.getByRole('button', { name: 'Entrar' }).click();
      await expect(p1.getByText('Ya estás en la sala.')).toBeVisible();
      await expect(p1.getByText('Rosa Q.')).toBeVisible();
      await foto(p1, 'estudiante-1-espera');
      // «Atrás» sin querer no saca de la sala.
      await p1.evaluate(() => history.back());
      await p1.waitForTimeout(300);
      await expect(p1.getByText('Ya estás en la sala.')).toBeVisible();
      await p1.getByRole('button', { name: 'Cambiar', exact: true }).click();
      await p1.getByRole('group', { name: 'Tu nombre' }).getByText('Maria').click();
      await expect(p1.getByText('Aparecerás como Maria Q.')).toBeVisible();
      await revisarPagina(p1);
      await p1.getByRole('button', { name: 'Guardar' }).click();
      await expect(p1.getByText('Maria Q.')).toBeVisible();
      // Quien llega por el QR o el enlace entra directo después de ingresar.
      await p2.goto('/entrar');
      await ingresar(p2, luis.correo);
      await expect(p2.getByText('Ya estás en la sala.')).toBeVisible();
      await expect(page.getByText('2 de 3 estudiantes en la sala.')).toBeVisible();
      await expect(proyector.getByRole('list', { name: 'Ya entraron' }).getByRole('listitem')).toHaveText([
        'Luis E.',
        /^Maria Q\.|^Rosa Q\./,
      ]);
      await expect(proyector.getByText(/e2e-r3|Falta/), 'no se proyecta quién falta').toHaveCount(0);
      await revisarPagina(proyector);
      await foto(proyector, 'proyector-1-entraron');
      await page.getByText('Falta 1 estudiante').click();
      await expect(page.getByText(/e2e-r3.*nunca ingresó/)).toBeVisible();
      await revisarPagina(page);
      await foto(page, 'docente-0-faltan');

      // Pregunta 1: nadie ve la solución hasta que la docente cierra.
      await page.getByRole('button', { name: 'Lanzar la primera pregunta' }).click();
      const enviar = p1.getByRole('button', { name: 'Enviar respuesta' });
      await expect(enviar).toBeInViewport({ timeout: 15_000 });
      await foto(p1, 'estudiante-2-pregunta');
      await p1.getByRole('button', { name: 'Calculadora', exact: true }).click();
      const calculadora = p1.getByRole('dialog', { name: 'Calculadora' });
      await expect(calculadora).toBeInViewport({ ratio: 1 });
      await expect(calculadora.getByRole('button', { name: 'Pasar a mi respuesta' })).toHaveCount(0);
      await foto(p1, 'estudiante-2-calculadora');
      await p1.keyboard.press('Escape');
      await expect(calculadora).toBeHidden();
      await p1.getByText('Ver pista').click();
      await expect(p1.getByText('Compara la base')).toBeVisible();
      await expect(enviar, 'el botón sigue a la vista con la pista abierta').toBeInViewport();
      await expect(page.getByText('Pista:')).toBeVisible();
      await expect(proyector.getByText('Pista:')).toBeVisible();
      await responder(p1, 'Crece');
      await responder(p2, 'Decrece');
      await expect(page.getByText('Respondieron 2 de 2.')).toBeVisible();
      await expect(p1.getByText('Por qué:')).toHaveCount(0);
      await expect(page.getByText('Por qué:')).toHaveCount(0);
      await expect(proyector.getByText('Respondieron 2 de 2')).toBeVisible();
      await expect(proyector.getByText('Por qué:')).toHaveCount(0);
      await revisarPagina(proyector);
      await foto(proyector, 'proyector-2-pregunta');
      const reloj = page.getByRole('timer');
      const segundos = async () => {
        const [m, s] = ((await reloj.textContent()) ?? '0:0').split(':').map(Number);
        return (m ?? 0) * 60 + (s ?? 0);
      };
      await foto(page, 'docente-1-pregunta');
      await page.getByRole('button', { name: '+30 segundos' }).click();
      await expect.poll(segundos, { message: 'el docente suma tiempo' }).toBeGreaterThan(90);
      await revisarPagina(p1);
      await revisarPagina(page);
      await page.getByRole('button', { name: 'Cerrar la pregunta y ver la respuesta' }).click();
      await expect(p1.getByText(/¡Correcto! \+(9|10) puntos/)).toBeVisible();
      await expect(p1.getByText('Por qué:')).toBeVisible();
      await expect(p2.getByText('Esta vez no.')).toBeVisible();
      await expect(page.getByRole('list', { name: 'Ranking' }).getByRole('listitem').first()).toContainText('Maria Q.');
      await expect(page.getByText('QUISPE')).toHaveCount(0);
      await revisarPagina(page);
      await revisarPagina(p1);
      await expect(proyector.getByText('Van adelante')).toBeVisible();
      await revisarPagina(proyector);
      await foto(proyector, 'proyector-3-solucion');
      await foto(p1, 'estudiante-3-solucion');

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
      await expect(p1.getByRole('list', { name: 'Tus respuestas' })).toContainText('1correcta2incorrecta');
      await expect(p1.getByText('Acertaste la pregunta 1, que solo resolvió el 50 % de la clase.')).toBeVisible();
      await p1.getByRole('region', { name: 'Repaso' }).locator('summary').first().click();
      await expect(p1.getByText('Tu respuesta:')).toBeVisible();
      await revisarPagina(p1);
      await expect(page.getByRole('region', { name: 'La pregunta más difícil' })).toContainText('acertaron 1 de 2');
      await revisarPagina(page);
      await expect(proyector.getByText('50 % de aciertos')).toBeVisible();
      await revisarPagina(proyector);
      await foto(proyector, 'proyector-4-final');
      await foto(p1, 'estudiante-4-final');
      await foto(page, 'docente-2-final');

      await expect(proyector.getByRole('region', { name: 'La pregunta más difícil' })).toBeVisible();

      // De la ronda pasa a practicar, y la gráfica sigue completa.
      await p1.getByRole('button', { name: 'Practicar este tema' }).click();
      await expect(p1.getByRole('heading', { name: /Modelado exponencial/ })).toBeVisible();
      expect((await grafica.boundingBox())?.width).toBe(ancho);

      // Otra sala: puede no entrar y seguir con lo suyo.
      await page.getByRole('button', { name: 'Abrir la sala' }).click();
      await expect(llamado).toBeVisible();
      await p1.keyboard.press('Escape');
      await expect(llamado).toHaveCount(0);
      await expect(p1.getByRole('heading', { name: /Modelado exponencial/ })).toBeVisible();
      expect(
        avisos.some((a) => a.includes('sala{')),
        'el aviso llegó por el canal en vivo',
      ).toBe(true);
      expect(avisos.join(' '), 'el canal no lleva contenido').not.toMatch(/Crece|correcta/);
      expect(errores).toEqual([]);
      expect(erroresAlumna).toEqual([]);
      expect(erroresProyector).toEqual([]);
    } finally {
      await Promise.all(contextos.map((c) => c.close()));
      await borrarDocente(docente);
      for (const id of ids) await servidor(`/auth/v1/admin/users/${id}`, { method: 'DELETE' });
    }
  });
});
