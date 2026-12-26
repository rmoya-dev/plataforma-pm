import { expect, test, type Page } from '@playwright/test';
import {
  aceptarAvisoSiAparece,
  borrarDocente,
  crearDocente,
  HAY_SERVIDOR,
  ingresar,
  revisarPagina,
  servidor,
  vigilarErrores,
} from './ayudas.ts';

const PEGADO = `Semana: 15
Carrera: Derecho
Dificultad: básico
Título: Pegado uno
Escenario: Caso ficticio con $N = 100 \\cdot 2^x$
Preguntas:
a) Primera
b) Segunda
Ecuación: $x = 3$
===
Semana: 15
Carrera: Ambas
Dificultad: madness
Título: Pegado dos
Escenario: Otro caso ficticio
Preguntas: a) Única`;

const RESPUESTA_IA = `Claro, aquí tienes:

**Tema:** 8. Modelado
**Carrera:** Derecho
**Dificultad:** Intermedio
**Título:** Creado uno
**Enunciado:** Caso ficticio con \\(N = 100 \\cdot 2^x\\)
**Preguntas:**
a) Primera
**Ecuación:** \\[x = 3\\]

---

**Tema:** 8
**Título:** Creado dos
**Enunciado:** Otro caso ficticio
**Preguntas:**
a) Única`;

async function abrirEjercicio(page: Page, titulo: string) {
  await page.locator('.banco-lista').getByRole('button', { name: titulo }).click();
  await expect(page.getByRole('article').getByRole('heading', { name: titulo })).toBeVisible();
}

/** En celular el ejercicio ocupa el lugar de la lista; en computadora están los dos a la vista. */
async function volverALista(page: Page) {
  const volver = page.getByRole('button', { name: 'Volver a la lista' });
  if (await volver.isVisible()) await volver.click();
  await expect(page.locator('.banco-lista')).toBeVisible();
}

test.describe('banco de ejercicios (H5)', () => {
  test.skip(!HAY_SERVIDOR && !process.env.CI, 'Necesita Supabase local y E2E_SUPABASE_SECRET_KEY en .env');

  test('la docente pega, agrega, edita, oculta y restaura sin alterar el banco base', async ({ page }) => {
    test.slow();
    const errores = vigilarErrores(page);
    const docente = await crearDocente();
    const titulo = `Base ${docente.correo.slice(8, 24)}`;
    const [base] = (await servidor('/rest/v1/ejercicios', {
      method: 'POST',
      body: JSON.stringify({ tema: 14, titulo, enunciado: 'Enunciado original', preguntas: ['a) Pregunta'] }),
    })) as { id: string }[];

    try {
      await ingresar(page, docente.correo);
      await aceptarAvisoSiAparece(page);
      await page.getByRole('button', { name: 'Ejercicios', exact: true }).click();
      const visibles = page.getByRole('list', { name: 'Ejercicios visibles' });
      const ocultos = page.getByRole('list', { name: 'Ejercicios ocultos' });

      // Pegar: uno está listo y al otro le falta corregir un dato.
      await page.getByRole('button', { name: 'Pegar varios' }).click();
      const area = page.getByLabel('Ejercicios', { exact: true });
      await area.fill(PEGADO.replace('Carrera: Ambas', 'Carrera: Medicina'));
      await page.getByRole('button', { name: 'Revisar' }).click();
      const porRevisar = page.getByRole('list', { name: 'Ejercicios por revisar' });
      await expect(porRevisar).toContainText('Carrera no válida: «Medicina».');
      await revisarPagina(page);
      await page.getByRole('button', { name: 'Guardar 1 ejercicio' }).click();
      await expect(page.getByText('Se guardó 1 ejercicio.')).toBeVisible();
      await expect(porRevisar).not.toContainText('Pegado uno');
      await page.getByRole('button', { name: 'Corregir Pegado dos' }).click();
      await page.getByRole('button', { name: 'Listo', exact: true }).click();
      await page.getByRole('button', { name: 'Guardar 1 ejercicio' }).click();
      await expect(page.getByText('Se guardaron 2 ejercicios.')).toBeVisible();
      // Lo recién pegado se muestra aparte del banco base.
      await expect(page.getByLabel('Origen')).toHaveValue('mios');
      await expect(visibles.getByRole('listitem')).toHaveCount(2);
      await expect(visibles.getByText('Tuyo', { exact: true })).toHaveCount(2);
      await page.getByLabel('Tema', { exact: true }).selectOption('14');
      await page.getByLabel('Origen').selectOption('base');
      await expect(visibles).toContainText(titulo);
      await expect(visibles).not.toContainText('Pegado uno');
      await page.getByLabel('Origen').selectOption('todos');
      await expect(visibles).toContainText('Pegado uno');
      await revisarPagina(page);
      await abrirEjercicio(page, 'Pegado uno');
      const detalle = page.getByRole('article');
      await expect(detalle.locator('.katex').first()).toBeVisible();
      await expect(detalle.getByText('Clave de respuestas (solo la ves tú)')).toBeVisible();
      await revisarPagina(page);
      await volverALista(page);

      // El buscador avisa si lo que se busca está en otro tema.
      await page.getByLabel('Buscar').fill(titulo.toUpperCase());
      await expect(visibles.getByRole('listitem')).toHaveCount(1);
      await page.getByLabel('Tema', { exact: true }).selectOption('1');
      await expect(page.getByText('No encontramos ejercicios con esa búsqueda.')).toBeVisible();
      await page.getByRole('button', { name: 'Ver 1 más en otros temas' }).click();
      await expect(visibles).toContainText(titulo);
      await page.getByLabel('Buscar').fill('');
      await page.getByLabel('Tema', { exact: true }).selectOption('14');

      // El filtro por carrera muestra lo que ve cada una.
      await page.getByLabel('Lo que ve').selectOption('psicologia');
      await expect(visibles).not.toContainText('Pegado uno');
      await expect(visibles).toContainText('Pegado dos');
      await page.getByLabel('Lo que ve').selectOption('todas');

      // Agregar.
      await page.getByRole('button', { name: 'Agregar ejercicio' }).click();
      await page.getByRole('button', { name: 'Guardar ejercicio' }).click();
      await expect(page.getByRole('alert')).toContainText('Falta el título.');
      await page.getByLabel('Título').fill('Agregado a mano');
      await expect(page.getByRole('alert')).toHaveCount(0);
      // Los botones escriben la fórmula, con sus signos $, y dejan elegido el ejemplo para reemplazarlo.
      const enunciado = page.getByLabel('Enunciado');
      await enunciado.fill('Resuelve ');
      await page.getByRole('button', { name: 'Fracción' }).click();
      await expect(enunciado).toBeFocused();
      await page.keyboard.type('x');
      await expect(enunciado).toHaveValue('Resuelve $\\frac{x}{b}$');
      await expect(page.getByRole('region', { name: 'Vista previa' }).locator('.katex')).toBeVisible();
      await revisarPagina(page);
      // Guardar sin preguntas lleva al paso donde faltan.
      await page.getByRole('button', { name: 'Guardar ejercicio' }).click();
      await expect(page.getByRole('alert')).toContainText('Falta al menos una pregunta.');
      await page.getByLabel('Preguntas (una por línea)').fill('a) Una\nb) Otra');
      await revisarPagina(page);
      await page.getByRole('button', { name: 'Siguiente' }).click();
      await page.getByLabel('Interpretación').fill('Vale ');
      await page.getByRole('button', { name: 'Potencia' }).click();
      await expect(page.getByLabel('Interpretación')).toHaveValue('Vale $x^{2}$');
      await expect(page.getByText('¿Dónde se guarda?')).toHaveCount(0);
      await revisarPagina(page);
      await page.getByRole('button', { name: 'Guardar ejercicio' }).click();
      await expect(detalle.getByRole('heading', { name: 'Agregado a mano' })).toBeVisible();

      // Duplicar crea otro ejercicio y conserva el primero.
      await detalle.getByRole('button', { name: 'Duplicar' }).click();
      await expect(page.getByLabel('Título')).toHaveValue('Agregado a mano (copia)');
      await page.getByLabel('Título').fill('Variante');
      await page.getByRole('button', { name: 'Guardar ejercicio' }).click();
      await expect(detalle.getByRole('heading', { name: 'Variante' })).toBeVisible();
      await volverALista(page);
      await expect(visibles).toContainText('Variante');
      await expect(visibles).toContainText('Agregado a mano');

      // Editar uno del banco base crea la versión propia.
      await abrirEjercicio(page, titulo);
      await detalle.getByRole('button', { name: 'Editar' }).click();
      await page.getByLabel('Título').fill(`${titulo} mío`);
      await page.getByRole('button', { name: 'Guardar ejercicio' }).click();
      await expect(detalle).toContainText(`${titulo} mío`);
      await expect(detalle).toContainText('Tu versión');
      const [original] = (await servidor(`/rest/v1/ejercicios?id=eq.${base?.id}`)) as { titulo: string }[];
      expect(original?.titulo).toBe(titulo);

      // Ocultar y restaurar.
      await detalle.getByRole('button', { name: 'Ocultar' }).click();
      await expect(detalle).toContainText('· Oculto');
      await volverALista(page);
      await expect(ocultos).toContainText(`${titulo} mío`);
      await expect(visibles).not.toContainText(titulo);
      await abrirEjercicio(page, `${titulo} mío`);
      await detalle.getByRole('button', { name: 'Restaurar' }).click();
      await expect(detalle.getByRole('button', { name: 'Ocultar' })).toBeVisible();

      // Volver al original.
      page.once('dialog', (d) => void d.accept());
      await detalle.getByRole('button', { name: 'Volver al original' }).click();
      await expect(detalle).toContainText('Banco base');
      await expect(detalle).not.toContainText(`${titulo} mío`);

      // Lo del banco base no se elimina; lo propio sí, y solo si se confirma.
      await expect(detalle.getByRole('button', { name: 'Eliminar' })).toHaveCount(0);
      await expect(detalle).toContainText('puedes ocultarlo, pero no eliminarlo');
      await volverALista(page);
      await abrirEjercicio(page, 'Variante');
      await revisarPagina(page);
      page.once('dialog', (d) => void d.dismiss());
      await detalle.getByRole('button', { name: 'Eliminar' }).click();
      await expect(detalle.getByRole('button', { name: 'Eliminar' })).toBeEnabled();
      await expect(detalle.getByRole('heading', { name: 'Variante' })).toBeVisible();
      page.once('dialog', (d) => void d.accept());
      await detalle.getByRole('button', { name: 'Eliminar' }).click();
      await expect(page.getByText('Se eliminó «Variante».')).toBeVisible();
      await expect(visibles).toBeVisible();
      await expect(visibles).not.toContainText('Variante');
      await expect(visibles).toContainText('Agregado a mano');

      // Varios a la vez: se eliminan solo los propios.
      await page.getByRole('button', { name: 'Seleccionar varios' }).click();
      await visibles.getByRole('checkbox', { name: 'Agregado a mano' }).check();
      await visibles.getByRole('checkbox', { name: 'Pegado uno' }).check();
      await visibles.getByRole('checkbox', { name: titulo }).check();
      await expect(page.getByText('3 seleccionados')).toBeVisible();
      await expect(page.getByRole('button', { name: 'Ocultar (3)' })).toBeVisible();
      await revisarPagina(page);
      let avisoVarios = '';
      page.once('dialog', (d) => {
        avisoVarios = d.message();
        void d.accept();
      });
      await page.getByRole('button', { name: 'Eliminar (2)' }).click();
      await expect(page.getByText('Se eliminaron 2 ejercicios.')).toBeVisible();
      expect(avisoVarios).toContain('1 no se eliminará');
      await expect(visibles).not.toContainText('Agregado a mano');
      await expect(visibles).toContainText(titulo);
      await page.getByRole('button', { name: 'Seleccionar varios' }).click();
      await visibles.getByRole('checkbox', { name: titulo }).check();
      await page.getByRole('button', { name: 'Ocultar (1)' }).click();
      await expect(ocultos).toContainText(titulo);
      expect(errores).toEqual([]);
    } finally {
      await borrarDocente(docente);
      if (base) await servidor(`/rest/v1/ejercicios?id=eq.${base.id}`, { method: 'DELETE' });
    }
  });

  test('la docente copia el prompt, pega la respuesta de la IA y guarda', async ({ page, context }) => {
    const errores = vigilarErrores(page);
    const docente = await crearDocente();
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    try {
      await ingresar(page, docente.correo);
      await aceptarAvisoSiAparece(page);
      await page.getByRole('button', { name: 'Ejercicios', exact: true }).click();
      await page.getByRole('button', { name: 'Crear con ayuda de IA' }).click();
      await page.getByLabel('Tema', { exact: true }).selectOption('8');
      await page.getByLabel('Carrera', { exact: true }).selectOption('derecho');
      await page.getByLabel('Cantidad').selectOption('2');
      await page.getByRole('button', { name: 'Copiar prompt' }).click();
      await expect(page.getByText('Copiado.')).toBeVisible();
      const copiado = await page.evaluate(() => navigator.clipboard.readText());
      expect(copiado).toContain('- Tema: 8. ');
      expect(copiado).toContain('- Cantidad: 2');
      await page.getByText('Ver el prompt').click();
      await expect(page.getByLabel('Prompt para la IA')).toHaveValue(copiado.replaceAll('\r\n', '\n'));
      await revisarPagina(page);

      // Respuesta con las costumbres de una IA: saludo, negritas, «---» y otros delimitadores.
      await page.getByLabel('Respuesta de la IA').fill(RESPUESTA_IA);
      await page.getByRole('button', { name: 'Revisar' }).click();
      const porRevisar = page.getByRole('list', { name: 'Ejercicios por revisar' });
      await expect(porRevisar.getByRole('listitem').filter({ hasText: 'Listo' })).toHaveCount(2);
      await porRevisar.getByText('Creado uno').click();
      await expect(porRevisar.locator('.katex').first()).toBeVisible();
      await revisarPagina(page);
      await page.getByRole('button', { name: 'Quitar Creado dos' }).click();
      await page.getByRole('button', { name: 'Guardar 1 ejercicio' }).click();
      const visibles = page.getByRole('list', { name: 'Ejercicios visibles' });
      await expect(visibles).toContainText('Creado uno');
      await expect(visibles).not.toContainText('Creado dos');

      // Pegar lo mismo otra vez avisa que ya está, sin impedirlo.
      await page.getByRole('button', { name: 'Pegar varios' }).click();
      await page.getByLabel('Ejercicios', { exact: true }).fill(RESPUESTA_IA);
      await page.getByRole('button', { name: 'Revisar' }).click();
      await expect(porRevisar.getByRole('listitem').filter({ hasText: 'Puede estar repetido' })).toHaveCount(1);
      await expect(page.getByRole('button', { name: 'Guardar 2 ejercicios' })).toBeVisible();
      await revisarPagina(page);
      expect(errores).toEqual([]);
    } finally {
      await borrarDocente(docente);
    }
  });

  test('la lista muestra las entregas y avisa antes de eliminar', async ({ page }) => {
    const errores = vigilarErrores(page);
    const docente = await crearDocente();
    try {
      const comun = { tema: 14, enunciado: 'Caso ficticio', preguntas: ['a) Una'] };
      const [ej] = (await servidor('/rest/v1/ejercicios', {
        method: 'POST',
        body: JSON.stringify({ ...comun, docente_id: docente.id, titulo: 'Con entrega' }),
      })) as { id: string }[];
      const [seccion] = (await servidor(`/rest/v1/secciones?docente_id=eq.${docente.id}&select=id`)) as {
        id: string;
      }[];
      await servidor('/rest/v1/entregas', {
        method: 'POST',
        body: JSON.stringify({
          ...comun,
          titulo: 'Con entrega',
          ejercicio_id: ej?.id,
          seccion_id: seccion?.id,
          estudiante_id: docente.id,
          fotos: ['ficticia.jpg'],
        }),
      });
      await ingresar(page, docente.correo);
      await aceptarAvisoSiAparece(page);
      await page.getByRole('button', { name: 'Ejercicios', exact: true }).click();
      await page.getByLabel('Tema', { exact: true }).selectOption('14');
      const fila = page.locator('.banco-lista').getByRole('button', { name: 'Con entrega' });
      await expect(fila).toContainText('1 entrega');
      await fila.click();
      let aviso = '';
      page.once('dialog', (d) => {
        aviso = d.message();
        void d.dismiss();
      });
      await page.getByRole('article').getByRole('button', { name: 'Eliminar' }).click();
      await expect.poll(() => aviso).toContain('Ya tiene 1 entrega, que se conserva');
      expect(errores).toEqual([]);
    } finally {
      await borrarDocente(docente);
    }
  });

  test('la administradora puede guardar en el banco base', async ({ page }) => {
    const errores = vigilarErrores(page);
    const admin = await crearDocente('administrador');
    const titulo = `Común ${admin.correo.slice(8, 24)}`;
    try {
      await ingresar(page, admin.correo);
      await aceptarAvisoSiAparece(page);
      await page.getByRole('button', { name: 'Ejercicios', exact: true }).click();
      await page.getByRole('button', { name: 'Agregar ejercicio' }).click();
      await page.getByLabel('Título').fill(titulo);
      await page.getByLabel('Enunciado').fill('Caso ficticio');
      await page.getByRole('button', { name: 'Siguiente' }).click();
      await page.getByLabel('Preguntas (una por línea)').fill('a) Una');
      await page.getByRole('radio', { name: 'En el banco base, para todos los docentes' }).check();
      await page.getByRole('button', { name: 'Guardar ejercicio' }).click();
      const detalle = page.getByRole('article');
      await expect(detalle).toContainText(titulo);
      await expect(detalle).toContainText('Banco base');

      // Al editar un ejercicio base, por defecto solo cambia en sus secciones.
      await detalle.getByRole('button', { name: 'Editar' }).click();
      await expect(page.getByRole('radio', { name: 'Solo en mis secciones' })).toBeChecked();
      await page.getByRole('radio', { name: 'En el banco base, para todos los docentes' }).check();
      await page.getByLabel('Título').fill(`${titulo} corregido`);
      await page.getByRole('button', { name: 'Guardar ejercicio' }).click();
      await expect(detalle).toContainText('corregido');
      await expect(detalle).toContainText('Banco base');

      // Eliminar del banco base avisa que afecta a todos.
      let aviso = '';
      page.once('dialog', (d) => {
        aviso = d.message();
        void d.accept();
      });
      await detalle.getByRole('button', { name: 'Eliminar' }).click();
      await expect(page.getByText(`Se eliminó «${titulo} corregido».`)).toBeVisible();
      expect(aviso).toContain('para todos los docentes');
      const quedan = await servidor(`/rest/v1/ejercicios?titulo=eq.${encodeURIComponent(`${titulo} corregido`)}`);
      expect(quedan).toEqual([]);
      expect(errores).toEqual([]);
    } finally {
      await servidor(`/rest/v1/ejercicios?titulo=like.${encodeURIComponent(`${titulo}*`)}`, { method: 'DELETE' });
      await borrarDocente(admin);
    }
  });
});
