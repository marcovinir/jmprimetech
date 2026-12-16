// Captura la portada de la demo del glamping para la sección «Trabajos».
// Uso: node scripts/capturas-glamping.mjs
// Antes de capturar se difuminan reseñas, fotos de personas y teléfonos.
import { chromium } from '@playwright/test';

const URL = 'https://glamping-piedra-angel-boceto.risenlime64.chatgpt.site/';
const SALIDA = 'src/assets/trabajos/glamping/inicio-1280.jpg';

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
await page.goto(URL, { waitUntil: 'load', timeout: 60000 });
await page.addStyleTag({
  content: `img[src*="googleusercontent"], [class*="review" i], [class*="resena" i], [class*="reseña" i], a[href^="tel:"], a[href*="wa.me"] span { filter: blur(8px) !important; }`,
});
await page.waitForTimeout(2500);
await page.screenshot({ path: SALIDA, type: 'jpeg', quality: 82 });
await browser.close();
console.log(`listo: ${SALIDA}`);
