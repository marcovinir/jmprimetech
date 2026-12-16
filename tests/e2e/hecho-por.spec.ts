import { test, expect } from '@playwright/test';

for (const [url, texto, href] of [
  ['/hecho-por/', 'Hecho por JM PrimeTech', 'https://jmprimetech.marcovinir.dev/'],
  ['/en/made-by/', 'Made by JM PrimeTech', 'https://jmprimetech.marcovinir.dev/en/'],
] as const) {
  test(`bloque para copiar en ${url}`, async ({ page, context, browserName }) => {
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    await page.goto(url);
    await expect(page.locator('.muestra.claro a')).toHaveText(texto);
    await expect(page.locator('.muestra.claro a')).toHaveAttribute('href', href);
    const codigo = page.locator('#fragmento');
    await expect(codigo).toContainText(`href="${href}"`);
    await page.getByRole('button', { name: /Copiar|Copy/ }).click();
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(await codigo.textContent());
    await expect(page.getByRole('button', { name: /Copiado|Copied/ })).toBeVisible();
  });
}

test('el bloque no se desborda en el celular', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('/hecho-por/');
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(overflow).toBeLessThanOrEqual(0);
});
