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

const marcador = (page: Page) => page.getByTestId('marcador');
const alternativa = (page: Page, texto: RegExp) =>
  page.getByRole('group', { name: 'Alternativas' }).getByRole('button', { disabled: false }).filter({ hasText: texto });
const siguiente = (page: Page) => page.getByRole('button', { name: 'Siguiente reto' }).click();
/** Arrastra un punto de la gráfica en vertical, en píxeles. */
async function arrastrar(page: Page, punto: string, dy: number) {
  const tirador = page.locator(punto);
  await tirador.scrollIntoViewIfNeeded();
  const caja = await tirador.boundingBox();
  if (!caja) throw new Error(`no se ve ${punto}`);
  const [x, y] = [caja.x + caja.width / 2, caja.y + caja.height / 2];
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x, y + dy, { steps: 5 });
  await page.mouse.up();
}
async function numero(page: Page, campo: string, valor: string) {
  await page.getByRole('textbox', { name: campo }).fill(valor);
  await page.getByRole('button', { name: 'Comprobar' }).click();
}

test.describe('certificación corta de Modelado exponencial (H2)', () => {
  test.skip(!HAY_SERVIDOR && !process.env.CI, 'Necesita Supabase local y E2E_SUPABASE_SECRET_KEY en .env');

  test('el estudiante la completa, sigue sin conexión, retoma y repasa', async ({ page, context }) => {
    test.setTimeout(120_000);
    const errores = vigilarErrores(page);
    const docente = await crearDocente();
    const correo = correoNuevo('e2e-cer');
    try {
      const [seccion] = (await servidor(`/rest/v1/secciones?docente_id=eq.${docente.id}`)) as { id: string }[];
      if (!seccion) throw new Error('la docente de prueba no tiene sección');
      await matricular(correo, seccion.id);
      await servidor(`/rest/v1/matriculas?correo=eq.${encodeURIComponent(correo)}`, {
        method: 'PATCH',
        body: JSON.stringify({ nombres_moodle: 'Lucía Prueba Moodle' }),
      });
      await servidor('/rest/v1/aperturas', {
        method: 'POST',
        body: JSON.stringify({ seccion_id: seccion.id, tema: 8, actividad: 'certificacion' }),
      });
      await ingresar(page, correo);
      await aceptarAvisoSiAparece(page);
      await page.getByText('Derecho', { exact: true }).click();
      await page
        .getByRole('button')
        .filter({ hasText: /Guardar|Continuar|Confirmar/ })
        .click();
      await page.getByRole('button', { name: /^Empezar certificación/ }).click();
      await expect(marcador(page)).toContainText('0 de 9 retos');
      await expect(page.getByRole('button', { name: '2. Grafica' })).toBeDisabled();
      await expect(page.locator('.grafica-lienzo svg')).toHaveCount(2);

      // Laboratorio: al bajar de 1, la curva decrece.
      await page.getByRole('slider', { name: /Base/ }).fill('0.5');
      await expect(page.getByLabel('Laboratorio')).toContainText('decrece');

      // El punto también se arrastra: hacia arriba la base sube y la curva vuelve a crecer.
      await arrastrar(page, '.tirador-curva', -60);
      await expect(page.getByLabel('Laboratorio')).toContainText('crece.');
      expect(Number(await page.getByRole('slider', { name: /Base/ }).inputValue())).toBeGreaterThan(1.5);
      await page.getByRole('button', { name: 'Reiniciar gráfica' }).click();
      await expect(page.getByRole('slider', { name: /Base/ })).toHaveValue('2');
      await page.getByText('Teoría: La función exponencial').click();
      await revisarPagina(page);

      // Fase 1: un error da pista y no quita nada.
      await alternativa(page, /^Decrece/).click();
      await expect(page.getByRole('alert')).toContainText('Pista');
      await alternativa(page, /^Crece/).click();
      await expect(marcador(page)).toContainText('1 de 9 retos · 10 de 165 XP');
      await expect(page.getByText('Avance guardado.')).toBeVisible();
      await siguiente(page);

      // Sin conexión se sigue resolviendo, y al volver se guarda solo.
      await context.setOffline(true);
      await alternativa(page, /^Decrece/).click();
      await expect(page.getByText('Tu avance quedó en este dispositivo')).toBeVisible({ timeout: 20_000 });
      await context.setOffline(false);
      await expect(page.getByText('Avance guardado.')).toBeVisible({ timeout: 20_000 });
      await siguiente(page);
      await alternativa(page, /\(0,\s*1\)/).click();
      await expect(marcador(page)).toContainText('55 de 165 XP');

      // Otro dispositivo: sin nada guardado en el navegador, retoma desde el servidor.
      await expect
        .poll(
          async () =>
            ((await servidor(`/rest/v1/avances?seccion_id=eq.${seccion.id}`)) as { retos: string[] }[])[0]?.retos
              .length,
        )
        .toBe(3);
      await page.evaluate(() => {
        Object.keys(localStorage)
          .filter((k) => k.startsWith('pm-avance:'))
          .forEach((k) => localStorage.removeItem(k));
      });
      await page.reload();
      await page.getByRole('button', { name: /^Continuar certificación/ }).click();
      await expect(marcador(page)).toContainText('3 de 9 retos');
      await expect(page.getByRole('button', { name: 'Reto 1', exact: true })).toBeVisible();

      // Fase 2
      await expect(page.getByRole('slider', { name: /Desplazamiento/ })).toBeVisible();
      await arrastrar(page, '.tirador-asintota', -40);
      expect(Number(await page.getByRole('slider', { name: /Desplazamiento/ }).inputValue())).toBeGreaterThan(0);
      await alternativa(page, /Rango.*[−-]2,.*∞.*Asíntota/).click();
      await siguiente(page);
      await alternativa(page, /Dominio.*Rango.*\(1,/).click();
      await siguiente(page);
      await alternativa(page, /^Decaimiento desplazado/).click();
      await numero(page, 'Porcentaje', '40');
      await expect(marcador(page)).toContainText('6 de 9 retos');
      await siguiente(page);

      // Fase 3
      await alternativa(page, /^Crecimiento puro/).click();
      await numero(page, 'Personas', '50');
      await siguiente(page);
      await alternativa(page, /^No, tiene un error/).click();
      await siguiente(page);
      await alternativa(page, /^Decaimiento puro/).click();
      await numero(page, 'Fármaco a las 8 h (mg)', '8');
      await numero(page, 'Fármaco a las 8 h (mg)', '7.6');
      await expect(page.getByText('Paso a paso')).toBeVisible();
      await revisarPagina(page);
      await numero(page, 'Fármaco a las 8 h (mg)', '7,52');
      await alternativa(page, /el fármaco sigue presente/).click();
      await numero(page, 'Cantidad (mg)', '0');
      await expect(page.getByText('Dictamen', { exact: true })).toBeVisible();
      await expect(marcador(page)).toContainText('9 de 9 retos · 165 de 165 XP · Maestro de Exponenciales');
      await expect(page.getByText('¡Completaste la certificación!')).toBeVisible();

      // La constancia usa el nombre de la lista de Moodle, porque el enlace por correo no lo trae.
      const constancia = page.getByRole('list', { name: 'Mis constancias' });
      await constancia.getByText('Constancia:').click();
      const imagen = constancia.getByRole('img', { name: /Lucía Prueba Moodle completó la certificación del tema 8/ });
      await expect(imagen).toBeVisible();
      expect(await imagen.evaluate((i: HTMLImageElement) => [i.naturalWidth, i.naturalHeight])).toEqual([1080, 1350]);
      await revisarPagina(page);
      const espera = page.waitForEvent('download');
      await constancia.getByRole('link', { name: 'Descargar constancia' }).click();
      expect((await espera).suggestedFilename()).toBe('constancia-tema-8-lucia-prueba-moodle.png');

      // Repaso de un reto anterior, con su respuesta y explicación.
      await page.getByRole('button', { name: '1. Explora' }).click();
      await page.getByRole('button', { name: 'Reto 2, resuelto' }).click();
      await expect(page.getByText('Es el modelo clásico de la curva del olvido')).toBeVisible();
      await revisarPagina(page);
      await expect(page.getByText('Avance guardado.')).toBeVisible();
      await page.getByRole('button', { name: 'Volver', exact: true }).click();
      await expect(page.getByRole('button', { name: /^Repasar certificación/ })).toBeVisible();

      // Aunque la docente quite el tema, la constancia sigue en el inicio.
      await servidor(`/rest/v1/aperturas?seccion_id=eq.${seccion.id}`, { method: 'DELETE' });
      await page.reload();
      await expect(page.getByText('Tu docente todavía no abre ningún tema')).toBeVisible();
      await expect(page.getByRole('heading', { name: 'Mis constancias' })).toBeVisible();
      await page.getByText('Constancia:').click();
      await expect(imagen).toBeVisible();
      expect(errores.filter((e) => !e.includes('ERR_INTERNET_DISCONNECTED'))).toEqual([]);
    } finally {
      await context.setOffline(false);
      await borrarDocente(docente);
    }
  });

  test('la docente la recorre completa sin fechas ni guardado', async ({ page }) => {
    test.setTimeout(60_000);
    const errores = vigilarErrores(page);
    const docente = await crearDocente();
    try {
      await ingresar(page, docente.correo);
      await aceptarAvisoSiAparece(page);
      await page.getByRole('button', { name: 'Certificaciones', exact: true }).click();
      await page.getByRole('list', { name: 'Certificaciones' }).getByRole('button').click();
      await expect(page.getByText('tus respuestas no se guardan')).toBeVisible();
      await page.getByRole('button', { name: '3. Aplica' }).click();
      await page.getByRole('button', { name: 'Reto 3', exact: true }).click();
      await expect(page.getByText('Tu peritaje decide.')).toBeVisible();
      await expect(page.locator('.grafica-lienzo svg')).toHaveCount(1);
      await revisarPagina(page);
      expect(errores).toEqual([]);
    } finally {
      await borrarDocente(docente);
    }
  });
});
