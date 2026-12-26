import { expect, test } from '@playwright/test';
import {
  aceptarAvisoSiAparece,
  borrarDocente,
  correoNuevo,
  crearDocente,
  HAY_SERVIDOR,
  ingresar,
  revisarPagina,
  SEMILLA,
  servidor,
  vigilarErrores,
} from './ayudas.ts';

test.describe('administración (H1)', () => {
  test.skip(!HAY_SERVIDOR && !process.env.CI, 'Necesita Supabase local y E2E_SUPABASE_SECRET_KEY en .env');

  test('la administradora crea un periodo y agrega y anula a un docente', async ({ page }) => {
    const errores = vigilarErrores(page);
    const admin = await crearDocente('administrador');
    const periodo = `P-${Date.now().toString(36)}`;
    const nuevoDocente = correoNuevo('e2e-nuevo-doc');
    try {
      await ingresar(page, admin.correo);
      await aceptarAvisoSiAparece(page);
      const nav = page.getByRole('navigation', { name: 'Administración' });
      await expect(nav).toBeVisible();

      // Periodos
      await nav.getByRole('button', { name: 'Periodos' }).click();
      await expect(page.getByRole('heading', { name: 'Periodos', level: 2 })).toBeVisible();
      await page.getByRole('textbox', { name: 'Nombre', exact: true }).fill(periodo);
      await page.getByLabel('Inicio', { exact: true }).fill('2031-03-01');
      await page.getByLabel('Fin', { exact: true }).fill('2031-02-01');
      await page.getByRole('button', { name: 'Crear periodo' }).click();
      await expect(page.getByRole('alert')).toContainText('posterior');
      await page.getByLabel('Fin', { exact: true }).fill('2031-07-31');
      await page.getByRole('button', { name: 'Crear periodo' }).click();
      await expect(page.getByRole('list', { name: 'Periodos' })).toContainText(periodo);
      await revisarPagina(page);

      // Docentes
      await nav.getByRole('button', { name: 'Docentes' }).click();
      await page.getByRole('textbox', { name: 'Correo del docente' }).fill(nuevoDocente);
      await page.getByRole('button', { name: 'Agregar docente' }).click();
      await expect(page.getByRole('status').filter({ hasText: 'cuando ingrese por primera vez' })).toBeVisible();
      const lista = page.getByRole('list', { name: 'Docentes' });
      const fila = lista.getByRole('listitem').filter({ hasText: nuevoDocente });
      await expect(fila).toContainText('Pendiente');
      await revisarPagina(page);

      page.once('dialog', (d) => void d.accept());
      await fila.getByRole('button', { name: 'Anular invitación' }).click();
      await expect(fila).toHaveCount(0);

      // Sus propias secciones siguen en la primera pestaña.
      await nav.getByRole('button', { name: 'Mis secciones' }).click();
      await expect(page.getByRole('list', { name: 'Mis secciones' })).toContainText(admin.seccion);
      expect(errores).toEqual([]);
    } finally {
      await borrarDocente(admin);
      await servidor(`/rest/v1/periodos?nombre=eq.${encodeURIComponent(periodo)}`, { method: 'DELETE' });
      await servidor(`/rest/v1/docentes_autorizados?correo=eq.${encodeURIComponent(nuevoDocente)}`, {
        method: 'DELETE',
      });
    }
  });

  test('nombra a un responsable, que ve el seguimiento; luego cierra su acceso', async ({ page }) => {
    test.slow(); // tres ingresos por correo
    const errores = vigilarErrores(page);
    const admin = await crearDocente('administrador');
    const docente = await crearDocente();
    const responsable = await crearDocente();
    const nombre = `R-${correoNuevo('p').slice(2, 16)}`;
    const [periodo] = (await servidor('/rest/v1/periodos', {
      method: 'POST',
      body: JSON.stringify({ nombre, inicio: '2033-03-01', fin: '2033-07-31' }),
    })) as { id: string }[];
    const enCurso = `Curso ${nombre}`;
    await servidor('/rest/v1/secciones', {
      method: 'POST',
      body: JSON.stringify({ periodo_id: periodo?.id, docente_id: docente.id, nombre: enCurso }),
    });
    const lista = page.getByRole('list', { name: 'Docentes', exact: true });
    const ficha = (correo: string) => lista.locator(':scope > li').filter({ hasText: correo });
    // Espera la portada: recargar antes interrumpe el cierre de sesión.
    const salir = async () => {
      await page.getByRole('button', { name: 'Salir' }).click();
      await expect(page.getByRole('heading', { name: 'Ingresa con tu correo institucional' })).toBeVisible();
    };
    try {
      await ingresar(page, admin.correo);
      await aceptarAvisoSiAparece(page);
      const nav = page.getByRole('navigation', { name: 'Administración' });
      await nav.getByRole('button', { name: 'Docentes' }).click();
      await expect(ficha(admin.correo)).toContainText('Último uso: hoy');
      await ficha(responsable.correo).getByRole('button', { name: 'Cambiar rol' }).click();
      await expect(page.getByLabel('Correo del docente')).toHaveValue(responsable.correo);
      await page.getByLabel('Rol', { exact: true }).selectOption('responsable');
      await page.getByLabel('Periodo a cargo').selectOption(periodo?.id ?? '');
      await revisarPagina(page);
      await page.getByRole('button', { name: 'Nombrar responsable' }).click();
      await expect(page.getByRole('status').filter({ hasText: 'desde ahora es responsable' })).toBeVisible();
      await expect(ficha(responsable.correo)).toContainText(`Responsable de ${nombre}`);

      // Con una sección en curso no se puede cerrar el acceso.
      page.once('dialog', (d) => void d.accept());
      await ficha(docente.correo).getByRole('button', { name: 'Cerrar acceso' }).click();
      await expect(page.getByRole('alert')).toContainText('un periodo que no ha terminado');
      expect(errores.filter((e) => !e.includes('409'))).toEqual([]);
      errores.length = 0;
      await salir();

      // El responsable: sin «Periodos», sin roles y con los totales de su periodo.
      await ingresar(page, responsable.correo);
      await aceptarAvisoSiAparece(page);
      await expect(page.getByText('Docente y responsable de asignatura')).toBeVisible();
      const menu = page.getByRole('navigation', { name: 'Panel docente' });
      await expect(menu.getByRole('button', { name: 'Periodos' })).toHaveCount(0);
      await menu.getByRole('button', { name: 'Docentes' }).click();
      await expect(ficha(docente.correo)).toContainText(enCurso);
      await expect(ficha(docente.correo)).toContainText('Sin estudiantes');
      await expect(ficha(docente.correo)).not.toContainText('terminado');
      await expect(page.getByLabel('Rol', { exact: true })).toHaveCount(0);
      await expect(page.getByRole('button', { name: 'Cerrar acceso' })).toHaveCount(0);
      await revisarPagina(page);
      await salir();

      // Al cerrar el acceso, pasa a la lista de cerrados y conserva su historial.
      await ingresar(page, admin.correo);
      await nav.getByRole('button', { name: 'Docentes' }).click();
      page.once('dialog', (d) => void d.accept());
      await ficha(responsable.correo).getByRole('button', { name: 'Cerrar acceso' }).click();
      await expect(ficha(responsable.correo)).toHaveCount(0);
      await page.getByText(/^Accesos cerrados/).click();
      const cerrado = page
        .getByRole('list', { name: 'Accesos cerrados' })
        .locator(':scope > li')
        .filter({ hasText: responsable.correo });
      await cerrado.getByText('Historial de cargos').click();
      await expect(cerrado).toContainText(`Responsable de asignatura (${nombre})`);
      await expect(cerrado.getByRole('button', { name: 'Reabrir acceso' })).toBeVisible();
      await revisarPagina(page);
      expect(errores).toEqual([]);
    } finally {
      for (const d of [admin, docente, responsable]) await borrarDocente(d);
      await servidor(`/rest/v1/periodos?id=eq.${periodo?.id}`, { method: 'DELETE' });
    }
  });

  test('la administradora cambia el periodo activo', async ({ page }, info) => {
    // Cambia un dato compartido: se prueba en un solo tamaño para no chocar con las otras ejecuciones en paralelo.
    test.skip(info.project.name !== 'escritorio-1200-claro', 'Solo en un tamaño');
    const admin = await crearDocente('administrador');
    const periodo = `Activo-${Date.now().toString(36)}`;
    const [creado] = (await servidor('/rest/v1/periodos', {
      method: 'POST',
      body: JSON.stringify({ nombre: periodo, inicio: '2032-03-01', fin: '2032-07-31' }),
    })) as { id: string }[];
    try {
      await ingresar(page, admin.correo);
      await aceptarAvisoSiAparece(page);
      await page.getByRole('navigation', { name: 'Administración' }).getByRole('button', { name: 'Periodos' }).click();
      const fila = page.getByRole('list', { name: 'Periodos' }).getByRole('listitem').filter({ hasText: periodo });
      await fila.getByRole('button', { name: 'Marcar como activo' }).click();
      await expect(fila).toContainText('Activo');
      await expect(page.getByText('Activo', { exact: true })).toHaveCount(1);
    } finally {
      // Deja la semilla como estaba: se borra el periodo de prueba y se reactiva el de la semilla.
      await servidor(`/rest/v1/periodos?id=eq.${creado?.id}`, { method: 'DELETE' });
      await servidor(`/rest/v1/periodos?id=eq.${SEMILLA.periodo}`, {
        method: 'PATCH',
        body: JSON.stringify({ activo: true }),
      });
      await borrarDocente(admin);
    }
  });
});
