import { test, expect } from '@playwright/test';

const WA = /^https:\/\/wa\.me\/50686877280\?text=/;

test('portada en español: nav, servicios y trabajos', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  const nav = page.locator('header nav');
  for (const t of ['Servicios', 'Trabajos', 'Contacto']) await expect(nav.getByRole('link', { name: t })).toHaveCount(1);
  await expect(page.locator('header').getByRole('link', { name: 'EN' })).toHaveAttribute('href', '/en/');

  await expect(page.locator('#servicios .servicio')).toHaveCount(4);
  for (const id of ['pagina', 'catalogo', 'reservas', 'medida']) {
    await expect(page.locator(`#servicio-${id}`).getByRole('link', { name: 'Cotizar por WhatsApp' })).toHaveAttribute('href', WA);
  }
  await expect(page.locator('#servicio-catalogo .badge')).toBeVisible();
  await expect(page.locator('.time-note')).toContainText('aproximados');

  const tarjetas = page.locator('#trabajos .trabajo');
  await expect(tarjetas).toHaveCount(4);
  await expect(tarjetas.locator('.etiqueta')).toHaveText(['Listo para lanzar', 'Trabajo real', 'Proyecto de muestra', 'Proyecto de muestra']);
  for (const enlace of await tarjetas.locator('a.ver').all()) {
    await expect(enlace).toHaveAttribute('target', '_blank');
    await expect(enlace).toHaveAttribute('rel', /noopener/);
  }
  await expect(page.locator('#contacto').getByRole('link', { name: /WhatsApp/ })).toHaveAttribute('href', WA);
  await expect(page.locator('.wa-float')).toHaveAttribute('href', WA);
});

test('sin precios en ninguna de las dos portadas', async ({ page }) => {
  for (const url of ['/', '/en/']) {
    await page.goto(url);
    expect(await page.content()).not.toMatch(/₡|colones/);
  }
});

test('quiz en español recomienda y arma el mensaje', async ({ page }) => {
  await page.goto('/');
  const quiz = page.locator('#quiz');
  await expect(quiz).toBeVisible();
  await expect(quiz.locator('.step:visible .progress')).toHaveText('Pregunta 1 de 4');
  await quiz.getByRole('button', { name: /Vendo productos/ }).click();
  await quiz.getByRole('button', { name: /Solo por Facebook/ }).click();
  await quiz.getByRole('button', { name: '← Anterior' }).click();
  await quiz.getByRole('button', { name: /Solo por Facebook/ }).click();
  await quiz.getByRole('button', { name: /Pensé que era muy caro/ }).click();
  await quiz.getByRole('button', { name: /Recibir más consultas/ }).click();
  await expect(quiz.locator('.result-title')).toHaveText('Te recomendamos: Catálogo con WhatsApp');
  await expect(quiz.locator('.notes li')).toHaveCount(2);
  const href = await quiz.locator('.result-wa').getAttribute('href');
  expect(href).toMatch(WA);
  expect(new URL(href!).searchParams.get('text')).toMatch(/^Hola, hice el quiz de JM PrimeTech\. Tengo una tienda/);
  await expect(quiz.locator('.result-see')).toHaveAttribute('href', '#servicio-catalogo');
  await quiz.getByRole('button', { name: 'Volver a empezar' }).click();
  await expect(quiz.locator('.step:visible .progress')).toHaveText('Pregunta 1 de 4');
});

test('quiz en inglés', async ({ page }) => {
  await page.goto('/en/');
  const quiz = page.locator('#quiz');
  await quiz.getByRole('button', { name: /appointments or bookings/ }).click();
  await quiz.getByRole('button', { name: /word of mouth/ }).click();
  await quiz.getByRole('button', { name: /don’t have time/ }).click();
  await quiz.getByRole('button', { name: /Stop booking/ }).click();
  await expect(quiz.locator('.result-title')).toHaveText('We recommend: Online bookings or appointments');
  const href = await quiz.locator('.result-wa').getAttribute('href');
  expect(new URL(href!).searchParams.get('text')).toContain('It recommended “Online bookings or appointments”.');
});

test.describe('sin JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('el quiz se oculta y cotizar sigue funcionando', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('#quiz')).toBeHidden();
    const cotizar = page.locator('#servicios').getByRole('link', { name: 'Cotizar por WhatsApp' });
    await expect(cotizar).toHaveCount(4);
    for (const c of await cotizar.all()) await expect(c).toHaveAttribute('href', WA);
  });
});

test('sin scroll horizontal en el celular', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  for (const url of ['/', '/en/']) {
    await page.goto(url);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(0);
  }
});

test('el pie enlaza al bloque «Hecho por» en cada idioma', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('footer a[href="/hecho-por/"]')).toHaveCount(1);
  await page.goto('/en/');
  await expect(page.locator('footer a[href="/en/made-by/"]')).toHaveCount(1);
});
