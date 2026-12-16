// Genera las imágenes para compartir el enlace (1200×630) en public/og/.
// Uso: npm run og
import { chromium } from '@playwright/test';
import { readFileSync, mkdirSync } from 'node:fs';

const logo = readFileSync('src/assets/marca/logo.png').toString('base64');
const fuente = readFileSync('node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2').toString('base64');
const TEXTOS = {
  es: { titulo: 'Páginas web y sistemas a la medida', sub: 'Tiendas, catálogos con WhatsApp, reservas en línea y software para tu empresa.' },
  en: { titulo: 'Websites and custom systems', sub: 'Shops, WhatsApp catalogs, online bookings and software for your business.' },
};

mkdirSync('public/og', { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
for (const [lang, t] of Object.entries(TEXTOS)) {
  await page.setContent(`<!doctype html><html><head><style>
    @font-face { font-family: Inter; src: url(data:font/woff2;base64,${fuente}) format('woff2'); font-weight: 100 900; }
    * { margin: 0; box-sizing: border-box; }
    body { width: 1200px; height: 630px; font-family: Inter; color: #06244a; padding: 80px 90px;
      background: radial-gradient(70% 90% at 100% 0%, #eaf1fe, #fff 70%); display: flex; flex-direction: column; justify-content: space-between; }
    img { width: 560px; }
    h1 { font-size: 64px; font-weight: 800; letter-spacing: -0.02em; line-height: 1.08; max-width: 900px; }
    p { margin-top: 20px; font-size: 30px; color: #4a5a75; }
    .barra { height: 10px; width: 180px; border-radius: 99px; background: #0459e0; }
  </style></head><body>
    <img src="data:image/png;base64,${logo}" alt="">
    <div><h1>${t.titulo}</h1><p>${t.sub}</p></div>
    <div class="barra"></div>
  </body></html>`);
  await page.screenshot({ path: `public/og/jmprimetech-v2-${lang}.png` });
  console.log(`listo: public/og/jmprimetech-v2-${lang}.png`);
}
await browser.close();
