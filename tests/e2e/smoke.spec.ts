import { test, expect } from '@playwright/test';

test('portada en español', async ({ page }) => {
  const res = await page.goto('/');
  expect(res?.status()).toBe(200);
  await expect(page.locator('html')).toHaveAttribute('lang', 'es');
  await expect(page).toHaveTitle(/JM PrimeTech/);
  await expect(page.locator('link[rel=alternate][hreflang=en]')).toHaveAttribute('href', 'https://jmprimetech.marcovinir.dev/en/');
});

test('portada en inglés', async ({ page }) => {
  const res = await page.goto('/en/');
  expect(res?.status()).toBe(200);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page).toHaveTitle(/JM PrimeTech/);
  await expect(page.locator('link[rel=alternate][hreflang=es]')).toHaveAttribute('href', 'https://jmprimetech.marcovinir.dev/');
});
