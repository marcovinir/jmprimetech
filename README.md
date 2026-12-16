# JM PrimeTech

Sitio de la marca JM PrimeTech: páginas web y sistemas a la medida. Publicado en <https://jmprimetech.marcovinir.dev/> (español) y `/en/` (inglés).

Astro 7, sin backend. El contacto es por WhatsApp y todo se cotiza con el cliente: el sitio no muestra precios.

## Comandos

```sh
npm install
npm run dev        # http://localhost:4321
npm test           # pruebas de datos (Vitest)
npm run build
npm run check      # reglas de contenido sobre dist/ (sin precios, sin emojis, enlaces internos)
npm run test:e2e   # pruebas de navegador (Playwright, puerto 4322)
npm run og         # regenera las imágenes para compartir en public/og/
```

## Dónde está cada cosa

- `src/data/`: textos y datos en español e inglés (servicios, quiz, trabajos, bloque «Hecho por»).
- `src/components/`: secciones de la página.
- `docs/superpowers/`: diseño y plan.

## Cambiar de dominio

Actualizar `site` en `astro.config.mjs`, `public/CNAME` y `SITE_URL` en `src/data/marca.ts`.
