import { expect, test } from '@playwright/test';
import { revisarPagina, vigilarErrores } from './ayudas.ts';

// Google pide que el inicio y el aviso se vean sin iniciar sesión.
test('el inicio explica la plataforma y lleva al aviso completo', async ({ page }) => {
  const errores = vigilarErrores(page);
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Ingresa con tu correo institucional' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Qué puedes hacer aquí' })).toBeVisible();
  await revisarPagina(page);

  await page.getByRole('link', { name: 'Aviso de privacidad' }).click();
  await expect(page).toHaveURL(/\/privacidad$/);
  await expect(page).toHaveTitle('Aviso de privacidad · Plataforma PM');
  await expect(page.getByRole('heading', { name: 'Qué recibimos de Google' })).toBeVisible();
  await revisarPagina(page);

  await page.getByRole('link', { name: 'Volver al inicio' }).click();
  await expect(page.getByRole('heading', { name: 'Ingresa con tu correo institucional' })).toBeVisible();
  expect(errores).toEqual([]);
});

test('el aviso completo se lee aunque el servidor no responda', async ({ page }) => {
  await page.route('**/{rest,auth}/v1/**', (r) => r.abort());
  await page.goto('/privacidad/');
  await expect(page.getByRole('heading', { name: 'Aviso de privacidad', exact: true })).toBeVisible();
  await expect(page.getByTestId('estado-servidor')).toHaveText('Sin conexión con el servidor.');
  await revisarPagina(page);
});
