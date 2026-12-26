import { expect, test } from '@playwright/test';
import {
  aceptarAvisoSiAparece,
  borrarDocente,
  correoNuevo,
  crearDocente,
  HAY_SERVIDOR,
  ingresar,
  revisarPagina,
  servidor,
  vigilarErrores,
} from './ayudas.ts';

/** Día de Lima (UTC−5) con días de diferencia. */
const dia = (mas: number) => new Date(Date.now() - 5 * 3_600_000 + mas * 86_400_000).toISOString().slice(0, 10);
const instante = (mas: number) => new Date(Date.now() + mas * 86_400_000).toISOString();
const crear = async (tabla: string, fila: unknown) =>
  (await servidor(`/rest/v1/${tabla}`, { method: 'POST', body: JSON.stringify(fila) })) as { id: string }[];

test.describe('cómo va el curso (H6)', () => {
  test.skip(!HAY_SERVIDOR && !process.env.CI, 'Necesita Supabase local y E2E_SUPABASE_SECRET_KEY en .env');

  test('el responsable ve qué atender, el ritmo y el uso por tema, sin nombres de estudiantes', async ({ page }) => {
    const errores = vigilarErrores(page);
    const responsable = await crearDocente();
    const docente = await crearDocente();
    const estudiante = correoNuevo('e2e-est');
    const nombre = `C-${correoNuevo('p').slice(2, 16)}`;
    // Quinta semana de un periodo de 17: el calendario presencial aplica.
    const [periodo] = await crear('periodos', { nombre, inicio: dia(-30), fin: dia(88) });
    const cuenta = (await servidor('/auth/v1/admin/users', {
      method: 'POST',
      body: JSON.stringify({
        email: estudiante,
        email_confirm: true,
        user_metadata: { given_name: 'Zulema', family_name: 'Ficticia' },
      }),
    })) as { id: string };
    try {
      const periodo_id = periodo?.id;
      await crear('responsables', { correo: responsable.correo, periodo_id });
      const [seccion] = await crear('secciones', { periodo_id, docente_id: docente.id, nombre: 'Derecho X' });
      await crear('secciones', { periodo_id, docente_id: responsable.id, nombre: 'Psicología Y' });
      const seccion_id = seccion?.id;
      await crear('matriculas', { seccion_id, periodo_id, correo: estudiante, origen: 'manual' });
      await crear('aperturas', [
        { seccion_id, tema: 1, actividad: 'tutor', abre_en: instante(-28) },
        { seccion_id, tema: 1, actividad: 'certificacion', abre_en: instante(-28) },
        { seccion_id, tema: 2, actividad: 'tutor', abre_en: instante(-20) },
      ]);
      await crear('entregas', {
        seccion_id,
        estudiante_id: cuenta.id,
        tema: 1,
        titulo: 'Prueba',
        enunciado: 'Prueba',
        preguntas: ['Prueba'],
        fotos: ['a.jpg'],
        enviado_en: instante(-9),
      });

      await ingresar(page, responsable.correo);
      await aceptarAvisoSiAparece(page);
      const menu = page.getByRole('navigation', { name: 'Panel docente' });
      await menu.getByRole('button', { name: 'Cómo va el curso' }).click();
      await expect(page.getByText(`${nombre} · Semana 5 de 17 del periodo`)).toBeVisible();
      await expect(page.getByRole('list', { name: 'Resumen del periodo' })).toContainText('2secciones');

      // Primero la sección vacía; después la calificación que espera y el atraso.
      const atender = page.getByRole('list', { name: 'Qué atender hoy' }).getByRole('listitem');
      await expect(atender).toHaveCount(3);
      await expect(atender.nth(0)).toContainText('Psicología Y');
      await expect(atender.nth(0).getByRole('link')).toHaveCount(0); // es su propia sección
      await expect(atender.nth(1)).toContainText('1 tarea espera nota; la más antigua, hace 9 días.');
      await expect(atender.nth(1).getByRole('link')).toHaveAttribute('href', `mailto:${docente.correo}`);
      await expect(atender.nth(2)).toContainText('Va en la semana 5 y falta abrir los temas 3 y 4.');

      const fila = page
        .getByRole('list', { name: 'Avance por sección' })
        .getByRole('listitem')
        .filter({ hasText: 'Derecho X' });
      await expect(fila).toContainText('0 de 1 activos');
      const temas = page.getByRole('list', { name: 'Uso por tema' }).getByRole('listitem');
      await expect(temas).toHaveCount(2);
      await expect(temas.nth(0)).toContainText('Tareas: 1 de 1');
      await expect(temas.nth(0)).toContainText('Certificación: nadie de 1');
      await expect(temas.nth(1)).toContainText('Certificación: sin abrir');

      await expect(page.locator('body')).not.toContainText('Zulema');
      await expect(page.locator('body')).not.toContainText(estudiante);
      await revisarPagina(page);
      expect(errores).toEqual([]);
    } finally {
      await servidor(`/rest/v1/secciones?periodo_id=eq.${periodo?.id}`, { method: 'DELETE' });
      await servidor(`/rest/v1/periodos?id=eq.${periodo?.id}`, { method: 'DELETE' });
      await servidor(`/auth/v1/admin/users/${cuenta.id}`, { method: 'DELETE' });
      for (const d of [responsable, docente]) await borrarDocente(d);
    }
  });

  test('un docente sin encargo no tiene el tablero', async ({ page }) => {
    const docente = await crearDocente();
    try {
      await ingresar(page, docente.correo);
      await aceptarAvisoSiAparece(page);
      const menu = page.getByRole('navigation', { name: 'Panel docente' });
      await expect(menu.getByRole('button', { name: 'Mis secciones' })).toBeVisible();
      await expect(menu.getByRole('button', { name: 'Cómo va el curso' })).toHaveCount(0);
    } finally {
      await borrarDocente(docente);
    }
  });
});
