import { test, expect } from '@playwright/test';

for (const [url, texto, href] of [
  ['/hecho-por/', 'Desarrollado por JM PrimeTech', 'https://jmprimetech.marcovinir.dev/'],
  ['/en/made-by/', 'Developed by JM PrimeTech', 'https://jmprimetech.marcovinir.dev/en/'],
] as const) {
  test(`crédito para copiar en ${url}`, async ({ page, context }) => {
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    await page.goto(url);
    for (const fondo of ['claro', 'oscuro']) {
      const bloque = page.locator(`[data-fondo="${fondo}"]`);
      const enlace = bloque.locator('.muestra a');
      await expect(enlace).toHaveAccessibleName(texto);
      await expect(enlace).toHaveAttribute('href', href);
      await expect(enlace.locator('img')).toHaveJSProperty('complete', true);
      expect(await enlace.locator('img').evaluate((i: HTMLImageElement) => i.naturalWidth)).toBeGreaterThan(0);
      const codigo = bloque.locator('code');
      await bloque.getByRole('button', { name: /Copiar|Copy/ }).click();
      expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(await codigo.textContent());
      await expect(bloque.getByRole('button', { name: /Copiado|Copied/ })).toBeVisible();
    }
  });
}

test('el bloque no se desborda en el celular', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('/hecho-por/');
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(overflow).toBeLessThanOrEqual(0);
});
