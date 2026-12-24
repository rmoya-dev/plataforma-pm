import { expect, test } from '@playwright/test';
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

      // Pegar: primero con un error, que no guarda nada; luego corregido.
      await page.getByRole('button', { name: 'Pegar varios' }).click();
      const area = page.getByLabel('Ejercicios', { exact: true });
      await area.fill(PEGADO.replace('Carrera: Ambas', 'Carrera: Medicina'));
      await page.getByRole('button', { name: 'Revisar' }).click();
      await expect(page.getByText('Ejercicio 2 («Pegado dos»): Carrera no válida')).toBeVisible();
      await expect(page.getByRole('button', { name: /^Guardar/ })).toHaveCount(0);
      await area.fill(PEGADO);
      await page.getByRole('button', { name: 'Revisar' }).click();
      await revisarPagina(page);
      await page.getByRole('button', { name: 'Guardar 2 ejercicios' }).click();
      await expect(page.getByText('Se guardaron 2 ejercicios.')).toBeVisible();
      await page.getByLabel('Tema', { exact: true }).selectOption('14');
      await expect(visibles).toContainText('Pegado uno');
      await visibles.getByText('Pegado uno').click();
      // El banco puede tener más ejercicios: se mira solo el recién pegado.
      const pegado = visibles.getByRole('listitem').filter({ hasText: 'Pegado uno' });
      await expect(pegado.locator('.katex').first()).toBeVisible();
      await expect(pegado.getByText('Clave de respuestas (solo la ves tú)')).toBeVisible();
      await revisarPagina(page);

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
      await page.getByLabel('Enunciado').fill('Resuelve $x^2 = 9$');
      await page.getByLabel('Preguntas (una por línea)').fill('a) Una\nb) Otra');
      await expect(page.getByRole('region', { name: 'Vista previa' }).locator('.katex')).toBeVisible();
      await expect(page.getByText('¿Dónde se guarda?')).toHaveCount(0);
      await revisarPagina(page);
      await page.getByRole('button', { name: 'Guardar ejercicio' }).click();
      await expect(visibles).toContainText('Agregado a mano');

      // Editar uno del banco base crea la versión propia.
      await page.getByRole('button', { name: `Editar ${titulo}` }).click();
      await page.getByLabel('Título').fill(`${titulo} mío`);
      await page.getByRole('button', { name: 'Guardar ejercicio' }).click();
      const mia = visibles.getByRole('listitem').filter({ hasText: `${titulo} mío` });
      await expect(mia).toContainText('Tu versión');
      const [original] = (await servidor(`/rest/v1/ejercicios?id=eq.${base?.id}`)) as { titulo: string }[];
      expect(original?.titulo).toBe(titulo);

      // Ocultar y restaurar.
      await page.getByRole('button', { name: `Ocultar ${titulo} mío` }).click();
      await expect(ocultos).toContainText(`${titulo} mío`);
      await expect(visibles).not.toContainText(titulo);
      await page.getByRole('button', { name: `Restaurar ${titulo} mío` }).click();
      await expect(mia).toBeVisible();

      // Volver al original.
      page.once('dialog', (d) => void d.accept());
      await page.getByRole('button', { name: `Volver al original de ${titulo} mío` }).click();
      await expect(visibles.getByRole('listitem').filter({ hasText: titulo })).toContainText('Banco base');
      await expect(visibles).not.toContainText(`${titulo} mío`);
      expect(errores).toEqual([]);
    } finally {
      await borrarDocente(docente);
      if (base) await servidor(`/rest/v1/ejercicios?id=eq.${base.id}`, { method: 'DELETE' });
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
      await page.getByLabel('Preguntas (una por línea)').fill('a) Una');
      await page.getByRole('radio', { name: 'En el banco base, para todos los docentes' }).check();
      await page.getByRole('button', { name: 'Guardar ejercicio' }).click();
      const fila = page
        .getByRole('list', { name: 'Ejercicios visibles' })
        .getByRole('listitem')
        .filter({ hasText: titulo });
      await expect(fila).toContainText('Banco base');

      // Al editar un ejercicio base, por defecto solo cambia en sus secciones.
      await page.getByRole('button', { name: `Editar ${titulo}` }).click();
      await expect(page.getByRole('radio', { name: 'Solo en mis secciones' })).toBeChecked();
      await page.getByRole('radio', { name: 'En el banco base, para todos los docentes' }).check();
      await page.getByLabel('Título').fill(`${titulo} corregido`);
      await page.getByRole('button', { name: 'Guardar ejercicio' }).click();
      await expect(fila).toContainText('corregido');
      await expect(fila).toContainText('Banco base');
      expect(errores).toEqual([]);
    } finally {
      await servidor(`/rest/v1/ejercicios?titulo=like.${encodeURIComponent(`${titulo}*`)}`, { method: 'DELETE' });
      await borrarDocente(admin);
    }
  });
});
