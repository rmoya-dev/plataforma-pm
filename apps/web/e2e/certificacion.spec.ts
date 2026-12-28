import { expect, test, type Locator, type Page } from '@playwright/test';
import { prepararPrediccion } from '../../../content/prediccion.ts';
import { ajustarParametro, valorEn, valoresIniciales, type Dibujo, type Laboratorio } from '../../../content/tipos.ts';
import { PUBLICADAS } from '../src/certificaciones.ts';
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

const marcador = (page: Page) => page.getByTestId('marcador');
const alternativa = (page: Page, texto: RegExp) =>
  page.getByRole('group', { name: 'Alternativas' }).getByRole('button', { disabled: false }).filter({ hasText: texto });
const responder = async (page: Page, texto: RegExp) => {
  await alternativa(page, texto).click();
  await page.getByRole('article').getByRole('button', { name: 'Comprobar' }).click();
};
const siguiente = async (page: Page) => {
  await page.getByRole('button', { name: /^(Siguiente reto|Ir a la fase)/ }).click();
  await verParte(page, 'Tu reto');
};
/** Arrastra un punto de la gráfica, en píxeles. */
async function arrastrar(page: Page, tirador: Locator, dx: number, dy: number) {
  // Al centro: arriba, la barra fija de partes taparía el punto.
  await tirador.evaluate((e) => e.scrollIntoView({ block: 'center' }));
  const caja = await tirador.boundingBox();
  if (!caja) throw new Error(`no se ve el punto`);
  const [x, y] = [caja.x + caja.width / 2, caja.y + caja.height / 2];
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x + dx, y + dy, { steps: 5 });
  await page.mouse.up();
}
/** Cada punto del laboratorio mueve algún valor al arrastrarlo, y el botón los devuelve al inicio. */
async function arrastrarPuntos(page: Page) {
  const valores = () =>
    page.getByRole('slider').evaluateAll((s) => s.map((e) => `${e.id} ${(e as HTMLInputElement).value}`));
  const reiniciar = page.getByRole('button', { name: 'Reiniciar gráfica' });
  for (const punto of await page.locator('.tirador').all()) {
    const inicio = await valores();
    await arrastrar(page, punto, 40, 40);
    if ((await valores()).join() === inicio.join()) await arrastrar(page, punto, -40, -40);
    expect(await valores()).not.toEqual(inicio);
    await reiniciar.click();
    // Si al arrastrar se logró la meta del caso, aparecen los demás controles.
    expect(await valores()).toEqual(expect.arrayContaining(inicio));
  }
}
/** Cada curva se dibujó de verdad: hay un trazo con recorrido por cada función. */
async function revisarCurvas(page: Page, zona: string, dibujo: Dibujo) {
  for (const [variable, minimo] of Object.entries({
    '--acento': Math.min(1, dibujo.trazos.length),
    '--trazo-2': dibujo.trazos.length > 1 ? 1 : 0,
  }))
    await expect
      .poll(() =>
        page.locator(`${zona} .grafica-lienzo path`).evaluateAll((trazos, v) => {
          const color = getComputedStyle(document.documentElement).getPropertyValue(v).trim();
          return trazos.filter((t) => t.getAttribute('stroke') === color && (t.getAttribute('d')?.length ?? 0) > 20)
            .length;
        }, variable),
      )
      .toBeGreaterThanOrEqual(minimo);
}
/** Predice y comprueba: la curva real aparece solo al comprobar, y después se vuelve a explorar. */
async function predecir(page: Page, laboratorio: Laboratorio) {
  const zona = page.getByRole('region', { name: 'Laboratorio' });
  await zona.getByRole('button', { name: 'Predice' }).click();
  for (const i of (laboratorio.predicciones ?? []).keys()) {
    const p = prepararPrediccion(laboratorio, i);
    if (!p) throw new Error('no hay curva que predecir');
    const puntos = zona.locator('.tirador-prediccion');
    await expect(puntos).toHaveCount(p.puntos.length);
    await expect(zona.locator('.grafica-lienzo svg')).toBeVisible();
    const visibles = p.oculto.trazos.filter((t) => !Number.isNaN(valorEn(t.funcion, 1))).length;
    expect(await contarCurvas(page, '.laboratorio')).toBe(visibles);
    await expect(zona.getByText('Curva real')).toHaveCount(0);

    // Con el dedo se mueve un punto; con los controles, los tres quedan donde pasa la curva.
    if (i === 0) {
      const antes = await puntos.first().getAttribute('style');
      await arrastrar(page, puntos.first(), 0, 30);
      if ((await puntos.first().getAttribute('style')) === antes) await arrastrar(page, puntos.first(), 0, -30);
      expect(await puntos.first().getAttribute('style')).not.toBe(antes);
    }
    await zona.getByText('Mover los puntos con controles').click();
    for (const [n, q] of p.puntos.entries()) {
      const { [q.clave]: altura } = ajustarParametro(p.puntos, { [q.clave]: valorEn(p.trazo.funcion, q.x) });
      await zona.getByRole('slider').nth(n).fill(String(altura));
    }
    await revisarPagina(page);
    await zona.getByRole('button', { name: 'Comprobar predicción' }).click();
    await expect(zona.getByText(`${p.puntos.length} de ${p.puntos.length} puntos muy cerca`)).toBeVisible();
    await revisarCurvas(page, '.laboratorio', p.real);
    await revisarPagina(page);
    await zona.getByRole('button', { name: /^(Siguiente predicción|Terminar)$/ }).click();
  }
  await terminarPredicciones(page);
}
/** Curvas con recorrido, de cualquiera de los colores de trazo. */
function contarCurvas(page: Page, zona: string) {
  return page.locator(`${zona} .grafica-lienzo path`).evaluateAll((trazos) => {
    const estilo = getComputedStyle(document.documentElement);
    const colores = ['--acento', '--trazo-2', '--trazo-3'].map((v) => estilo.getPropertyValue(v).trim());
    return trazos.filter(
      (t) => colores.includes(t.getAttribute('stroke') ?? '') && (t.getAttribute('d')?.length ?? 0) > 20,
    ).length;
  });
}
/** Las fórmulas en grande se ven enteras, sin tener que deslizarlas. */
async function revisarFormulas(page: Page) {
  const cortadas = await page
    .locator('.cuadro-formula .formula')
    .evaluateAll((f) => f.filter((e) => e.scrollWidth > e.clientWidth + 1).map((e) => e.textContent));
  expect(cortadas, 'fórmulas cortadas').toEqual([]);
}
/** Al final hay un cierre, no la primera predicción otra vez; se conserva al cambiar de modo y se puede repetir. */
async function terminarPredicciones(page: Page, otro = 'Explora') {
  const zona = page.getByRole('region', { name: 'Laboratorio' });
  await expect(zona.getByText('Terminaste las predicciones')).toBeVisible();
  await expect(zona.getByRole('button', { name: 'Comprobar predicción' })).toHaveCount(0);
  await revisarPagina(page);
  await zona.getByRole('button', { name: otro, exact: true }).click();
  await zona.getByRole('button', { name: /^Predice ?, terminado$/ }).click();
  await expect(zona.getByText('Terminaste las predicciones')).toBeVisible();
  await zona.getByRole('button', { name: 'Repetir las predicciones' }).click();
  await expect(zona.getByText(/^Predicción 1 de /)).toBeVisible();
  await zona.getByRole('button', { name: otro, exact: true }).click();
}
/** Predicciones a partir de un caso: la figura y la explicación aparecen solo al comprobar. */
async function apostar(page: Page, laboratorio: Laboratorio) {
  const zona = page.getByRole('region', { name: 'Laboratorio' });
  await zona.getByRole('button', { name: 'Predice' }).click();
  for (const [i, a] of (laboratorio.apuestas ?? []).entries()) {
    const comprobar = zona.getByRole('button', { name: 'Comprobar predicción' });
    await expect(comprobar).toBeDisabled();
    await expect(zona.locator('.grafica-lienzo, .barras, .rectangulo')).toHaveCount(0);
    const elegida = a.opciones.find((o) => (o.clave === a.correcta) === (i === 0));
    const texto = elegida?.texto.replace(/\s/g, ' ') ?? '';
    // Con fórmulas, el nombre accesible no es el texto escrito: se compara con el LaTeX de cada alternativa.
    const alternativas = zona.getByRole('group', { name: 'Tu predicción' }).getByRole('button');
    const escritas = await alternativas.evaluateAll((botones) =>
      botones.map((boton) => {
        const copia = boton.cloneNode(true) as Element;
        for (const k of copia.querySelectorAll('.katex'))
          k.replaceWith(`$${k.querySelector('annotation')?.textContent ?? ''}$`);
        return copia.textContent.replace(/\s/g, ' ');
      }),
    );
    expect(escritas).toContain(texto);
    await alternativas.nth(escritas.indexOf(texto)).click();
    await comprobar.click();
    await expect(zona.getByText(i === 0 ? '¡Lo predijiste!' : 'No era esa.')).toBeVisible();
    const { dibujo, barras, rectangulo, medidores } = laboratorio;
    const figura = dibujo || barras || rectangulo ? '.grafica-lienzo svg, .barras, .rectangulo' : null;
    await expect(zona.locator(figura ?? (medidores ? '.medidores' : '.lectura'))).toHaveCount(1);
    await expect(zona.locator('.alternativa-correcta')).toHaveCount(1);
    await revisarPagina(page);
    await zona.getByRole('button', { name: /^(Siguiente predicción|Terminar)$/ }).click();
  }
  await terminarPredicciones(page, laboratorio.sinExplorar ? 'Despeja' : 'Explora');
}
async function numero(page: Page, campo: string, valor: string) {
  const reto = page.getByRole('article');
  await reto.getByRole('textbox', { name: campo }).fill(valor);
  await reto.getByRole('button', { name: 'Comprobar' }).click();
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
      await desplegarTema(page, 8);
      await page.getByRole('button', { name: /^Empezar certificación/ }).click();
      await expect(marcador(page)).toContainText('0 de 9 retos');
      await expect(page.getByRole('button', { name: '2. Grafica' })).toBeDisabled();
      await expect(page.locator('.reto .grafica-lienzo svg')).toHaveCount(1);
      await page.getByText(/^Teoría:/).click();
      await expect(page.getByText('Idea clave:')).toBeHidden();
      await page.getByText(/^Teoría:/).click();
      await expect(page.getByText('Idea clave:')).toBeVisible();
      await revisarPagina(page);

      await verParte(page, 'Laboratorio');
      await page.getByRole('button', { name: 'Explora', exact: true }).click();
      await expect(page.locator('.laboratorio .grafica-lienzo svg')).toHaveCount(1);
      // Laboratorio: al bajar de 1, la curva decrece.
      await page.getByRole('slider', { name: /Base/ }).fill('0.5');
      await expect(page.getByRole('region', { name: 'Laboratorio' })).toContainText('decrece');

      // El punto también se arrastra: hacia arriba la base sube y la curva vuelve a crecer.
      await arrastrar(page, page.locator('.tirador'), 0, -60);
      await expect(page.getByRole('region', { name: 'Laboratorio' })).toContainText('crece.');
      expect(Number(await page.getByRole('slider', { name: /Base/ }).inputValue())).toBeGreaterThan(1.5);
      await page.getByRole('button', { name: 'Reiniciar gráfica' }).click();
      await expect(page.getByRole('slider', { name: /Base/ })).toHaveValue('2');
      await revisarPagina(page);

      // Fase 1: elegir no responde; un error da pista, no quita nada y pide leerla antes de seguir.
      await verParte(page, 'Tu reto');
      await expect(page.getByRole('article').getByRole('button', { name: 'Comprobar' })).toBeDisabled();
      await expect(page.getByRole('button', { name: 'Siguiente reto' })).toBeDisabled();
      await responder(page, /^Decrece/);
      await expect(page.getByRole('alert')).toContainText('cada semana se agranda');
      await expect(page.getByRole('alert')).not.toContainText('Pista');
      await alternativa(page, /^Crece/).click();
      await expect(page.getByRole('button', { name: /^Lee el mensaje/ })).toBeDisabled();
      // Cambiar de fase y volver no borra la espera.
      await page.getByRole('button', { name: '1. Comprende' }).click();
      await verParte(page, 'Tu reto');
      await expect(page.getByRole('button', { name: /^Lee el mensaje/ })).toBeDisabled();
      await expect(page.getByRole('article').getByRole('button', { name: 'Comprobar' })).toBeVisible({
        timeout: 15_000,
      });
      await responder(page, /^Crece/);
      await expect(marcador(page)).toContainText('1 de 9 retos · 10 de 165 XP');
      await expect(page.getByText('Avance guardado.')).toBeVisible();
      await siguiente(page);

      // Sin conexión se sigue resolviendo, y al volver se guarda solo.
      await context.setOffline(true);
      await responder(page, /^Decrece/);
      await expect(page.getByText('Tu avance quedó en este dispositivo')).toBeVisible({ timeout: 20_000 });
      await context.setOffline(false);
      await expect(page.getByText('Avance guardado.')).toBeVisible({ timeout: 20_000 });
      await siguiente(page);
      await responder(page, /\(0,\s*1\)/);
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
      await desplegarTema(page, 8);
      await page.getByRole('button', { name: /^Continuar certificación/ }).click();
      await expect(marcador(page)).toContainText('3 de 9 retos');
      await expect(page.getByRole('button', { name: 'Reto 1', exact: true })).toBeVisible();

      // Fase 2
      await verParte(page, 'Laboratorio');
      await page.getByRole('button', { name: 'Explora', exact: true }).click();
      await expect(page.getByRole('slider', { name: /Desplazamiento/ })).toBeVisible();
      await arrastrar(page, page.locator('.tirador-guia'), 0, -40);
      expect(Number(await page.getByRole('slider', { name: /Desplazamiento/ }).inputValue())).toBeGreaterThan(0);
      await verParte(page, 'Tu reto');
      await responder(page, /Rango.*[−-]2,.*∞.*Asíntota/);
      await siguiente(page);
      await responder(page, /Dominio.*Rango.*\(1,/);
      await siguiente(page);
      await responder(page, /^Decaimiento desplazado/);
      await numero(page, 'Porcentaje', '40');
      await expect(marcador(page)).toContainText('6 de 9 retos');
      await siguiente(page);

      // Fase 3
      await responder(page, /^Crecimiento puro/);
      await numero(page, 'Personas', '50');
      await siguiente(page);
      await responder(page, /^No, tiene un error/);
      await siguiente(page);
      await responder(page, /^Decaimiento puro/);
      await numero(page, 'Fármaco a las 8 h (mg)', '8');
      await numero(page, 'Fármaco a las 8 h (mg)', '7.6');
      await expect(page.getByText('Paso a paso', { exact: true })).toBeVisible();
      await revisarPagina(page);
      await numero(page, 'Fármaco a las 8 h (mg)', '7,52');
      await responder(page, /el fármaco sigue presente/);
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
      await page.getByRole('button', { name: '1. Comprende' }).click();
      await page.getByRole('button', { name: 'Reto 2, resuelto' }).click();
      await expect(page.getByText('Es el modelo clásico de la curva del olvido')).toBeVisible();
      await revisarPagina(page);
      await expect(page.getByText('Avance guardado.')).toBeVisible();
      await page.getByRole('button', { name: 'Volver', exact: true }).click();
      // Terminada, ya no aparece como algo por hacer.
      await expect(page.getByRole('heading', { name: 'Estás al día' })).toBeVisible();
      await expect(page.getByRole('button', { name: 'Unidad 3, al día' })).toBeVisible();
      await expect(page.getByRole('button', { name: /^(Empezar|Continuar) certificación/ })).toHaveCount(0);
      await desplegarTema(page, 8, 'Completo');
      await expect(page.getByRole('button', { name: /^Ver de nuevo la certificación/ })).toBeVisible();
      await revisarPagina(page);

      // Aunque la docente quite el tema, la constancia sigue en el inicio.
      await servidor(`/rest/v1/aperturas?seccion_id=eq.${seccion.id}`, { method: 'DELETE' });
      await page.reload();
      await expect(page.getByText('Tu docente todavía no abre ningún tema')).toBeVisible();
      await page.getByRole('button', { name: 'Constancias', exact: true }).click();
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
      await page.getByRole('button', { name: 'Clase', exact: true }).click();
      await desplegarUnidades(page);
      await page
        .getByRole('list', { name: 'Certificaciones' })
        .getByRole('button', { name: /^Proyectar: Modelado exponencial/ })
        .click();
      await expect(page.getByText('tus respuestas no se guardan')).toBeVisible();
      await page.getByRole('button', { name: '3. Aplica' }).click();
      await page.getByRole('button', { name: 'Reto 3', exact: true }).click();
      await verParte(page, 'Tu reto');
      await expect(page.getByText('Tu peritaje decide.')).toBeVisible();
      await expect(page.locator('.grafica-lienzo svg')).toHaveCount(1);
      await revisarPagina(page);
      expect(errores).toEqual([]);
    } finally {
      await borrarDocente(docente);
    }
  });

  test('el laboratorio del tema 1 responde: despejar, estirar el terreno y comparar barras', async ({ page }) => {
    const errores = vigilarErrores(page);
    const docente = await crearDocente();
    try {
      await ingresar(page, docente.correo);
      await aceptarAvisoSiAparece(page);
      await page.getByRole('button', { name: 'Clase', exact: true }).click();
      await desplegarUnidades(page);
      await page
        .getByRole('list', { name: 'Certificaciones' })
        .getByRole('button', { name: /^Proyectar/ })
        .first()
        .click();

      await page.getByRole('button', { name: 'Reto 2', exact: true }).click();
      await verParte(page, 'Laboratorio');
      await page.getByRole('button', { name: 'Explora', exact: true }).click();
      // El perímetro se recorre lado por lado.
      for (const boton of ['Recorrer el perímetro', 'Otro lado', 'Otro lado', 'Otro lado'])
        await page.getByRole('button', { name: boton }).click();
      await expect(page.getByText('80 + 45 + 80 + 45 = 250 m: la vuelta completa')).toBeVisible();
      await arrastrar(page, page.locator('.rectangulo-toque'), -40, 30);
      expect(Number(await page.getByRole('slider', { name: /Largo/ }).inputValue())).toBeLessThan(80);
      expect(Number(await page.getByRole('slider', { name: /Ancho/ }).inputValue())).toBeGreaterThan(45);

      await page.getByRole('button', { name: '2. Resuelve' }).click();
      await page.getByRole('button', { name: 'Reto 3', exact: true }).click();
      await verParte(page, 'Laboratorio');
      await page.getByRole('button', { name: 'Despeja', exact: true }).click();
      const aplicar = async (que: string, cuanto: string, conX = false) => {
        await page.getByRole('button', { name: que, exact: true }).click();
        await page.getByLabel('Número para los dos lados').fill(cuanto);
        if (conX) await page.getByLabel('Con la incógnita').check();
        await page.getByRole('button', { name: 'Aplicar' }).click();
      };
      // Un paso válido que no ayuda se avisa sin borrarlo.
      await aplicar('Sumar', '7');
      await expect(page.getByRole('alert')).toContainText('La igualdad sigue siendo cierta');
      await page.getByRole('button', { name: 'Deshacer' }).click();
      await aplicar('Restar', '2', true);
      await aplicar('Sumar', '3');
      await aplicar('Dividir', '2');
      await expect(page.getByText('¡Quedó sola!')).toBeVisible();
      const comprobacion = page.locator('.comprobacion');
      await comprobacion.getByLabel('Valor del lado izquierdo').fill('20');
      await comprobacion.getByLabel('Valor del lado derecho').fill('21');
      await comprobacion.getByRole('button', { name: 'Comprobar' }).click();
      await expect(comprobacion).toContainText('Revisa el lado izquierdo');
      await comprobacion.getByLabel('Valor del lado izquierdo').fill('21');
      await comprobacion.getByRole('button', { name: 'Comprobar' }).click();
      await expect(comprobacion).toContainText('es la solución');
      await revisarPagina(page);

      // Las ecuaciones se terminan: no vuelven a empezar solas, y se recuerda dónde iba.
      const zona = page.getByRole('region', { name: 'Laboratorio' });
      for (const [i, [quita, suma, divide]] of (
        [
          ['3', '4', '4'],
          ['2', '5', '4'],
          ['3', '9', '5'],
        ] as const
      ).entries()) {
        await zona.getByRole('button', { name: 'Siguiente ecuación' }).click();
        await expect(zona).toContainText(`Ecuación ${i + 2} de 4`);
        await aplicar('Restar', quita, true);
        await aplicar('Sumar', suma);
        await aplicar('Dividir', divide);
      }
      await zona.getByRole('button', { name: 'Terminar' }).click();
      await expect(zona).toContainText('Resolviste las 4 ecuaciones.');
      await revisarPagina(page);
      await zona.getByRole('button', { name: 'Predice', exact: true }).click();
      await zona.getByRole('button', { name: 'Despeja', exact: true }).click();
      await expect(zona).toContainText('Resolviste las 4 ecuaciones.');
      await verParte(page, 'Tu reto');
      await expect(page.getByText('Solo tú puedes avanzar sin resolver')).toBeVisible();

      await page.getByRole('button', { name: '3. Aplica' }).click();
      await verParte(page, 'Laboratorio');
      await page.getByRole('button', { name: 'Explora', exact: true }).click();
      await page.getByRole('slider', { name: /Valor sin impuesto/ }).fill('1000');
      await expect(page.getByRole('list', { name: 'Comparación' })).toContainText('S/ 180');
      await page.getByRole('slider', { name: /Valor sin impuesto/ }).fill('700');
      await expect(page.getByText('¡Lo lograste!')).toBeVisible();

      // Los años de uso no pasan de la vida útil.
      await page.getByRole('button', { name: 'Reto 3', exact: true }).click();
      await verParte(page, 'Laboratorio');
      await page.getByRole('button', { name: 'Explora', exact: true }).click();
      await expect(page.getByRole('slider')).toHaveCount(1);
      await page.getByRole('slider', { name: /Años de uso/ }).fill('6');
      await expect(page.getByText('¡Lo lograste!')).toBeVisible();
      await page.getByRole('slider', { name: /Vida útil/ }).fill('5');
      await expect(page.getByRole('slider', { name: /Años de uso/ })).toHaveValue('5');
      expect(errores).toEqual([]);
    } finally {
      await borrarDocente(docente);
    }
  });

  test('el tema 1 parte de casos: curiosidad, meta del laboratorio, términos y práctica', async ({ page }) => {
    test.setTimeout(60_000);
    const errores = vigilarErrores(page);
    const docente = await crearDocente();
    const correo = correoNuevo('e2e-caso');
    try {
      const [seccion] = (await servidor(`/rest/v1/secciones?docente_id=eq.${docente.id}`)) as { id: string }[];
      if (!seccion) throw new Error('la docente de prueba no tiene sección');
      await matricular(correo, seccion.id);
      await servidor('/rest/v1/aperturas', {
        method: 'POST',
        body: JSON.stringify({ seccion_id: seccion.id, tema: 1, actividad: 'certificacion' }),
      });
      await ingresar(page, correo);
      await aceptarAvisoSiAparece(page);
      await page.getByText('Derecho', { exact: true }).click();
      await page
        .getByRole('button')
        .filter({ hasText: /Guardar|Continuar|Confirmar/ })
        .click();
      await desplegarTema(page, 1);
      await page.getByRole('button', { name: /^Empezar certificación/ }).click();

      // «Atrás» del celular regresa al inicio, sin salir de la plataforma; después no queda una pulsación en falso.
      const inicio = page.getByRole('region', { name: 'Lo siguiente' });
      await page.goBack();
      await expect(inicio).toBeVisible();
      await page.getByRole('button', { name: 'Mis notas', exact: true }).click();
      await page.goBack();
      await expect(inicio).toBeVisible();
      await inicio.getByRole('button').click();
      await page.getByRole('button', { name: 'Volver', exact: true }).click();
      await expect(inicio).toBeVisible();
      await expect.poll(() => page.evaluate(() => history.state as unknown)).toBeNull();
      await inicio.getByRole('button').click();

      // Curiosidad: se apuesta, se recuerda y la respuesta espera al final.
      const curiosidad = page.getByRole('region', { name: /^Una abogada cobra/ });
      await curiosidad.getByRole('button', { name: 'Cuestan lo mismo' }).click();
      await expect(curiosidad).toHaveCount(0);
      await expect(page.getByText(/Tu apuesta: Cuestan lo mismo\.\s+Lo descubrirás al final/)).toBeVisible();
      await expect(page.getByText('270')).toHaveCount(0);

      // Revisa tu base: la explicación sale en el acto y no cambia los XP.
      const base = page.getByRole('region', { name: 'Revisa tu base' });
      for (const [respuesta, dice] of [
        ['7', 'Para repasar:'],
        ['0,18', 'Correcto.'],
        ['470', 'Correcto.'],
      ] as const) {
        await base.getByRole('textbox').fill(respuesta);
        await base.getByRole('button', { name: 'Comprobar' }).click();
        await expect(base).toContainText(dice);
        await revisarPagina(page);
        await base.getByRole('button', { name: /^(Siguiente pregunta|Terminar)$/ }).click();
      }
      await expect(base).toContainText('Acertaste 2 de 3');
      await expect(marcador(page)).toContainText('0 de 165 XP');
      await expect(page.getByText('Avance guardado.')).toBeVisible();
      await expect(page.getByRole('heading', { name: /^Practica más/ })).toHaveCount(0);
      // Sin resolver no se avanza; lo demás es opcional.
      await expect(page.getByRole('button', { name: 'Siguiente reto', includeHidden: true })).toBeDisabled();
      await expect(page.getByRole('button', { name: 'Reto 2', exact: true })).toBeDisabled();
      await expect(page.getByRole('button', { name: /2\. Resuelve/ })).toBeDisabled();

      // Primero la teoría general y después el ejemplo del caso, los dos abiertos.
      await expect(page.getByText('Forma general:')).toBeVisible();
      await expect(page.getByText('Para este reto: Un pago con parte fija')).toBeVisible();
      await expect(page.getByText('sale de pensar cómo se cobra')).toBeVisible();
      // El término se amplía en una tarjeta flotante y se cierra con Esc.
      await page.getByRole('button', { name: 'incógnita', exact: true }).click();
      const tarjeta = page.getByRole('dialog', { name: 'incógnita' });
      await expect(tarjeta).toContainText('Es el dato que todavía no conoces');
      // Queda pegada a la palabra, sin taparla.
      await expect(tarjeta).toBeVisible();
      const palabra = await page.getByRole('button', { name: 'incógnita', exact: true }).boundingBox();
      const caja = await tarjeta.boundingBox();
      if (!palabra || !caja) throw new Error('no se ve la definición');
      const hueco = Math.max(caja.y - (palabra.y + palabra.height), palabra.y - (caja.y + caja.height));
      expect(hueco).toBeGreaterThanOrEqual(0);
      expect(hueco).toBeLessThan(16);
      expect(caja.x).toBeLessThanOrEqual(palabra.x + palabra.width);
      expect(caja.x + caja.width).toBeGreaterThan(palabra.x);
      await revisarPagina(page);
      await page.keyboard.press('Escape');
      await expect(tarjeta).toBeHidden();
      await page.getByText('Problemas distintos, una misma forma').click();
      await expect(page.getByText('Edades:')).toBeVisible();
      await revisarPagina(page);

      // Laboratorio: la meta se cumple al mover el control.
      await verParte(page, 'Laboratorio');
      const zona = page.getByRole('region', { name: 'Laboratorio' });
      await expect(zona).toContainText('Una psicóloga cobra');
      for (const boton of ['Siguiente predicción', 'Terminar']) {
        await zona.getByRole('group', { name: 'Tu predicción' }).getByRole('button').first().click();
        await zona.getByRole('button', { name: 'Comprobar predicción' }).click();
        await zona.getByRole('button', { name: boton }).click();
      }
      await expect(zona).toContainText('Terminaste las predicciones');
      await zona.getByRole('button', { name: 'Ahora, explora' }).click();
      await expect(zona).toContainText('Tu meta:');
      // Hasta lograr la meta solo se mueven las horas.
      await expect(zona.getByRole('slider')).toHaveCount(1);
      await zona.getByRole('slider', { name: /Horas/ }).fill('15');
      await expect(zona).toContainText('¡Lo lograste!');
      await expect(zona.getByRole('slider')).toHaveCount(3);
      await revisarPagina(page);

      // Cada error dice qué pasó; la pista llega si con eso no bastó.
      await verParte(page, 'Tu reto');
      const paso = page.locator('.paso').first();
      const equivocada = paso.getByRole('button').filter({ has: page.locator('annotation', { hasText: '560x' }) });
      await equivocada.click();
      await paso.getByRole('button', { name: 'Comprobar' }).click();
      await expect(paso.getByRole('alert')).toContainText('Así los 500 se cobran en cada hora');
      await expect(paso.getByRole('alert')).not.toContainText('Pista');
      await revisarPagina(page);

      // Al completar los retos de otra visita, se descubre la respuesta y se abre la práctica.
      const { contenido } = await (PUBLICADAS[0]?.cargar() ?? Promise.reject(new Error('sin tema 1')));
      await servidor(`/rest/v1/avances?seccion_id=eq.${seccion.id}`, {
        method: 'PATCH',
        body: JSON.stringify({
          retos: contenido.fases.flatMap((f) => f.retos.map((r) => r.clave)),
          completado_en: new Date().toISOString(),
        }),
      });
      await page.reload();
      await desplegarTema(page, 1, 'Completo');
      await page.getByRole('button', { name: /^Ver de nuevo la certificación/ }).click();
      await expect(curiosidad).toContainText('Sorprende, ¿verdad? La de S/ 90 por hora.');
      await verParte(page, 'Laboratorio');
      await zona.getByRole('button', { name: /^Predice ?, terminado$/ }).click();
      await expect(zona).toContainText('Terminaste las predicciones');
      await expect(curiosidad).toContainText('Tu apuesta: Cuestan lo mismo');
      const practica = page.getByRole('region', { name: /^Practica más/ });
      await practica.getByRole('button', { name: 'Empezar a practicar' }).click();
      for (let n = 0; n < 3; n++) {
        while ((await practica.locator('.explicacion').count()) === 0) {
          await practica
            .getByRole('group', { name: 'Alternativas' })
            .getByRole('button', { disabled: false })
            .first()
            .click();
          await practica.getByRole('button', { name: 'Comprobar' }).click();
        }
        await revisarPagina(page);
        await practica.getByRole('button', { name: /^(Siguiente ejercicio|Terminar)$/ }).click();
      }
      await expect(practica).toContainText('Resolviste 3 de 3');
      await expect(practica.getByRole('group', { name: 'Alternativas' })).toHaveCount(0);
      await revisarPagina(page);

      // Cierre: lo escrito se queda en este dispositivo.
      await page.getByRole('button', { name: /^3\. Aplica/ }).click();
      await page.getByRole('button', { name: /^Reto 3/ }).click();
      await page.getByLabel(/^Un compañero no entiende/).fill('Quito lo que suma y después divido.');
      await revisarPagina(page);
      await page.reload();
      await desplegarTema(page, 1, 'Completo');
      await page.getByRole('button', { name: /^Ver de nuevo la certificación/ }).click();
      await page.getByRole('button', { name: /^3\. Aplica/ }).click();
      await page.getByRole('button', { name: /^Reto 3/ }).click();
      await expect(page.getByLabel(/^Un compañero no entiende/)).toHaveValue('Quito lo que suma y después divido.');
      await expect(marcador(page)).toContainText('9 de 9 retos');
      expect(errores).toEqual([]);
    } finally {
      await borrarDocente(docente);
    }
  });

  test('si el tema no carga, se ofrece actualizar en vez de un error sin salida', async ({ page }) => {
    const docente = await crearDocente();
    const programa = '**/content/ecuaciones-lineales/index.ts*';
    try {
      await ingresar(page, docente.correo);
      await aceptarAvisoSiAparece(page);
      await page.route(programa, (r) => r.abort());
      const abrir = async () => {
        await page.getByRole('button', { name: 'Clase', exact: true }).click();
        await desplegarUnidades(page);
        await page
          .getByRole('list', { name: 'Certificaciones' })
          .getByRole('button', { name: /^Proyectar/ })
          .first()
          .click();
      };
      await abrir();
      await expect(page.getByRole('alert')).toContainText('Tu avance está guardado');
      await revisarPagina(page);
      await page.unroute(programa);
      await page.getByRole('button', { name: 'Actualizar', exact: true }).click();
      await abrir();
      await expect(marcador(page)).toContainText('0 de 9 retos');
    } finally {
      await borrarDocente(docente);
    }
  });

  test('la calculadora se mueve, resuelve logaritmos y pasa el resultado a la respuesta', async ({ page }) => {
    test.setTimeout(90_000);
    const errores = vigilarErrores(page);
    const docente = await crearDocente();
    try {
      await ingresar(page, docente.correo);
      await aceptarAvisoSiAparece(page);
      await page.getByRole('button', { name: 'Clase', exact: true }).click();
      await desplegarUnidades(page);
      await page
        .getByRole('list', { name: 'Certificaciones' })
        .getByRole('button', { name: /^Proyectar/ })
        .first()
        .click();
      await page.getByRole('button', { name: '2. Resuelve' }).click();
      await verParte(page, 'Tu reto');

      const calculadora = page.getByRole('dialog', { name: 'Calculadora' });
      const abrir = page.getByRole('button', { name: 'Calculadora', exact: true });
      const tocar = async (...teclas: string[]) => {
        for (const t of teclas) await calculadora.getByRole('button', { name: t, exact: true }).click();
      };
      await abrir.click();
      await expect(calculadora).toBeInViewport({ ratio: 1 });
      await revisarPagina(page);

      // ln(1.5) ÷ ln(1.05), con las teclas.
      await tocar('Logaritmo natural', '1', 'Punto decimal', '5', 'Cerrar paréntesis', 'Entre');
      await tocar('Logaritmo natural', '1', 'Punto decimal', '0', '5', 'Igual');
      const resultado = calculadora.getByTestId('resultado').locator('annotation');
      await expect(resultado).toHaveText('=8.31038622');
      await revisarPagina(page);

      // Un signo sigue con el resultado; un número empieza otra operación.
      await tocar('Por', '2', 'Igual');
      await expect(resultado).toHaveText('=16.62077245');
      await tocar('5', 'Entre', '0', 'Igual');
      await expect(calculadora.getByRole('alert')).toHaveText('No se puede dividir entre cero.');
      await tocar('Limpiar');

      // Se arrastra desde la barra, sin salirse de la pantalla; con un toque vuelve a su lugar.
      const asa = calculadora.getByRole('button', { name: 'Mover la calculadora' });
      const alto = async () => (await calculadora.boundingBox())?.y ?? NaN;
      const inicio = await alto();
      await arrastrar(page, asa, 0, -100);
      expect(await alto()).toBeCloseTo(inicio - 100, 0);
      await arrastrar(page, asa, 0, -2000);
      expect(await alto()).toBe(0);
      await expect(calculadora).toBeInViewport({ ratio: 1 });
      await asa.focus();
      await page.keyboard.press('ArrowDown');
      expect(await alto()).toBe(24);

      // Con el teclado de la computadora; cerrar no borra la operación.
      await page.keyboard.type('(540-240)/2');
      await calculadora.getByRole('button', { name: 'Cerrar la calculadora' }).click();
      await expect(calculadora).toBeHidden();
      await abrir.click();
      await expect(resultado).toHaveText('=150');
      await tocar('Pasar a mi respuesta');
      await expect(calculadora).toBeHidden();
      await expect(page.getByRole('textbox', { name: 'Horas' })).toHaveValue('150');
      expect(errores).toEqual([]);
    } finally {
      await borrarDocente(docente);
    }
  });

  for (const c of PUBLICADAS) {
    test(`el tema ${c.tema} se resuelve completo`, async ({ page }, info) => {
      // En GitHub, el recorrido completo va en los dos extremos: el celular más angosto y el escritorio oscuro.
      test.skip(!!process.env.CI && !['movil-320-claro', 'escritorio-1200-oscuro'].includes(info.project.name));
      test.setTimeout(90_000);
      const errores = vigilarErrores(page);
      const docente = await crearDocente();
      const { contenido, respuestas, graficas, laboratorios, laboratoriosReto, apoyos, despejes, guiado } =
        await c.cargar();
      try {
        await ingresar(page, docente.correo);
        await aceptarAvisoSiAparece(page);
        await page.getByRole('button', { name: 'Clase', exact: true }).click();
        await desplegarUnidades(page);
        await page
          .getByRole('list', { name: 'Certificaciones' })
          .getByRole('button', { name: `Proyectar: ${c.titulo}`, exact: true })
          .click();
        await expect(page.getByRole('heading', { name: c.titulo, exact: true, level: 2 })).toBeVisible();
        for (const [i, fase] of contenido.fases.entries()) {
          const primero = fase.retos[0]?.clave ?? '';
          const laboratorio = laboratoriosReto?.[primero] ?? laboratorios[fase.clave];
          if (laboratorio) {
            await verParte(page, 'Laboratorio');
            await expect(page.getByRole('region', { name: 'Laboratorio' })).toBeVisible();
            if (!laboratorio.sinExplorar) {
              if (guiado || despejes?.[primero])
                await page.getByRole('button', { name: 'Explora', exact: true }).click();
              const dibujo = laboratorio.dibujo?.(valoresIniciales(laboratorio));
              if (dibujo) await revisarCurvas(page, '.laboratorio', dibujo);
              await arrastrarPuntos(page);
            }
            if (laboratorio.predicciones) await predecir(page, laboratorio);
            if (laboratorio.apuestas) await apostar(page, laboratorio);
          }
          await verParte(page, 'Tu reto');
          for (const [j, reto] of fase.retos.entries()) {
            const apoyo = apoyos?.[reto.clave];
            if (apoyo) {
              await verParte(page, 'Aprende');
              if (j === 0 && !guiado) await page.getByText(/^Para este reto:/).click();
              for (const n of (apoyo.pistas ?? []).keys())
                await page.getByRole('button', { name: n === 0 ? 'Ver una pista' : 'Ver otra pista' }).click();
              if (apoyo.pistas) await page.getByRole('button', { name: 'Necesito ver el ejemplo' }).click();
              const { pasos: delEjemplo, completar } = apoyo.ejemplo;
              if (completar) {
                const huecos = [...completar.join(' ').matchAll(/\{\{(.+?)\}\}/g)];
                for (const [n, h] of huecos.entries())
                  await page.getByRole('textbox', { name: `Espacio ${n + 1} de` }).fill(h[1] ?? '');
                await page.getByRole('button', { name: 'Comprobar el ejemplo' }).click();
                await expect(page.getByText('¡Ejemplo completo!')).toBeVisible();
              } else {
                for (let n = 0; n < delEjemplo.length; n++)
                  await page.getByRole('button', { name: /^Ver el (primer )?paso/ }).click();
                await expect(page.locator('.ejemplo .ejemplo-pasos li')).toHaveCount(delEjemplo.length);
              }
              await revisarFormulas(page);
              await revisarPagina(page);
              if (laboratoriosReto?.[reto.clave] || despejes?.[reto.clave]) {
                await verParte(page, 'Laboratorio');
                await revisarPagina(page);
              }
              await verParte(page, 'Tu reto');
            }
            const pasos = page.locator('.paso');
            for (const [n, paso] of reto.pasos.entries()) {
              const actual = pasos.nth(n);
              const clave = respuestas.retos[reto.clave]?.pasos[paso.clave];
              if (paso.tipo === 'opciones') {
                // Se prueban en el orden en que salen: cada error muestra su pista.
                while ((await actual.locator('.explicacion').count()) === 0) {
                  await actual.getByRole('group').getByRole('button', { disabled: false }).first().click();
                  await actual.getByRole('button', { name: 'Comprobar' }).click();
                }
              } else if (paso.tipo === 'numero' && clave?.tipo === 'numero') {
                // Como en un celular cuyo teclado no trae el signo menos: las cifras y después el botón.
                const campo = actual.getByRole('textbox');
                await campo.fill(Math.abs(clave.valor).toFixed(paso.decimales));
                if (clave.valor < 0) {
                  await actual.getByRole('button', { name: 'Cambiar el signo' }).click();
                  await expect(campo).toHaveValue(clave.valor.toFixed(paso.decimales));
                  await expect(campo).toBeFocused();
                }
                await actual.getByRole('button', { name: 'Comprobar' }).click();
              } else if (paso.tipo === 'clasificar' && clave?.tipo === 'clasificar') {
                for (const e of paso.elementos)
                  await actual
                    .locator(`input[name="${paso.clave}-${e.clave}"]`)
                    .nth(paso.categorias.findIndex((k) => k.clave === clave.correctas[e.clave]))
                    .check();
                await actual.getByRole('button', { name: 'Comprobar' }).click();
              }
              await expect(actual.locator('.explicacion')).toBeVisible();
            }
            const grafica = graficas[reto.clave];
            if (grafica) await revisarCurvas(page, '.reto', grafica);
            await revisarPagina(page);
            if (i < contenido.fases.length - 1 || j < fase.retos.length - 1) await siguiente(page);
          }
        }
        await expect(marcador(page)).toContainText('9 de 9 retos · 165 de 165 XP');
        expect(errores).toEqual([]);
      } finally {
        await borrarDocente(docente);
      }
    });
  }
});
