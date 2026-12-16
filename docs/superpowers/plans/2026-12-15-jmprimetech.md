# JM PrimeTech: plan de construcción

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Sitio estático de la marca JM PrimeTech en `https://jmprimetech.marcovinir.dev/` (ES) y `/en/` (EN), con servicios sin precios, quiz, trabajos y bloque «Hecho por»; después, mudar `/servicios` del portafolio de Marco hacia él.

**Architecture:** Repo nuevo Astro 7 en `C:\Users\marco\Proyectos\jmprimetech`, publicado con GitHub Pages (Actions) y `public/CNAME`. Los datos viven en `src/data/*.ts` como `Record<Lang, …>` y las páginas son envoltorios finos de un componente que recibe `lang`, igual que el portafolio. El código de servicios y quiz se porta desde `C:\Users\marco\Proyectos\marcovinir.github.io` y se le quitan los precios.

**Tech Stack:** Astro ^7.4.4, `@fontsource-variable/inter`, Vitest ^5, `@playwright/test` 1.64, Node ≥ 22, GitHub Actions + Pages.

**Spec:** `docs/superpowers/specs/2026-12-15-jmprimetech-design.md`

## Global Constraints

- Idiomas: español en `/`, inglés en `/en/`; cada página tiene su par.
- Sin emojis; nunca las palabras agua/tierra/fuego/aire ni water/earth/fire/air; sin «Alajuela» ni «Costa Rica».
- Sin precios: ningún `₡`, «colones», «Desde», montos, rangos ni porcentajes de pago en el sitio.
- Contacto único: WhatsApp `50686877280`. El amigo no aparece por nombre; no enlazar `github.com/julou1705-dev`.
- Sin sección «Quiénes somos».
- Voz de marca en plural («hacemos», «te ayudamos»), tuteando.
- Colores: tomados de `docs/marca/logo-jmprimetech.png` (azul marino ~`#0b2447`, azul eléctrico ~`#0b5fde`).
- `SITE_URL = 'https://jmprimetech.marcovinir.dev'` en un solo lugar (`src/data/marca.ts`) y en `astro.config.mjs` + `public/CNAME`.
- Cerro El Encanto no aparece en ninguna parte.
- Nada se publica (repo público, push a `main`, merge en el portafolio) sin aprobación de Marco en el chat, con vista previa antes.
- Commits terminan con `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.

## Review Focus

1. **Navegador sin JavaScript:** el quiz se oculta y los botones «Cotizar» siguen siendo enlaces `wa.me` válidos → test e2e con `javaScriptEnabled: false` en Task 4.
2. **Fuga de precios desde el código portado:** un texto con `₡`, «colones» o «Desde» se cuela en ES o EN → regla en `check-dist` (Task 1) y test de datos (Task 2).
3. **Celular de 375 px:** tarjetas de trabajos, quiz y bloque «Hecho por» sin scroll horizontal → test e2e en Task 4 y Task 5.
4. **Enlaces viejos del portafolio** (`/servicios/#paquete-catalogo`, `/en/services/`) llegan al sitio nuevo en el idioma correcto → test e2e en Task 8.
5. **Mensaje de WhatsApp en inglés con caracteres especiales** (comillas «», tildes) se codifica bien → test unitario de `enlaceWhatsapp` en Task 2.

---

### Task 1: Esqueleto del repo, layout base y CI

**Files:**
- Create: `package.json`, `astro.config.mjs`, `tsconfig.json`, `.gitignore`, `playwright.config.ts`, `vitest.config.ts`, `public/CNAME`, `src/layouts/Base.astro`, `src/styles/global.css`, `src/pages/index.astro`, `src/pages/en/index.astro`, `scripts/check-dist.mjs`, `.github/workflows/deploy.yml`, `README.md`
- Test: `tests/e2e/smoke.spec.ts`

**Interfaces:**
- Produces: `Base.astro` props `{ title: string; description: string; lang: 'es' | 'en'; pairs: { es: string; en: string } }` (pone `<html lang>`, `hreflang` alternos, canonical, og:image `/og/jmprimetech-{lang}.png` absoluta, favicon). Variables CSS en `global.css`: `--marino`, `--electrico`, `--fondo`, `--texto`.

- [ ] **Step 1:** `git init` en `C:\Users\marco\Proyectos\jmprimetech` (ya existe `docs/`), rama `main`. `package.json` copiando scripts del portafolio sin `cv` (`dev`, `build`, `preview`, `test`, `test:e2e`, `check`); `npm install`.
- [ ] **Step 2:** `astro.config.mjs` con `site: 'https://jmprimetech.marcovinir.dev'`; `public/CNAME` con `jmprimetech.marcovinir.dev`. `playwright.config.ts` igual al del portafolio (desktop 1280×800, mobile 375×812, `npm run preview -- --port 4322 --force`, baseURL `http://localhost:4322`; puerto distinto para no chocar con el portafolio).
- [ ] **Step 3: Test que falla** `tests/e2e/smoke.spec.ts`:
  - `/` responde 200, `html[lang="es"]`, `<title>` contiene «JM PrimeTech».
  - `/en/` responde 200, `html[lang="en"]`.
  - Cada una tiene `link[rel=alternate][hreflang]` hacia la otra.
- [ ] **Step 4:** Correr `npm run build && npx playwright test smoke` → FAIL.
- [ ] **Step 5:** `Base.astro`, `global.css` y páginas mínimas (solo `<Base>` con un `<h1>`).
- [ ] **Step 6:** `scripts/check-dist.mjs` portado del portafolio: conservar EMOJI, ELEMENTOS (añadir `water|earth|fire|air`), UBICACION, enlaces internos, og:image absoluto que empieza con `https://jmprimetech.marcovinir.dev/` y existe en `dist`. Quitar SIRA, CV y universidad. Añadir `PRECIO = /₡|\bcolones\b|\bDesde ₡/i` y `AMIGO = /julou1705/i` como errores.
- [ ] **Step 7:** `.github/workflows/deploy.yml` igual al del portafolio sin el paso «Generar CV».
- [ ] **Step 8:** `npm run build && npm run check && npx playwright test` → PASS (el og:image se genera en Task 6; hasta entonces `check` puede reportarlo; marcar el chequeo de og como pendiente con un `TODO` que Task 6 quita).
- [ ] **Step 9:** Commit `chore: esqueleto del sitio JM PrimeTech (Astro, pruebas y CI)`.

### Task 2: Datos de marca, servicios y quiz sin precios

**Files:**
- Create: `src/data/index.ts`, `src/data/marca.ts`, `src/data/servicios.ts`, `src/data/quiz.ts`
- Test: `src/data/marca.test.ts`, `src/data/servicios.test.ts`, `src/data/quiz.test.ts`

**Interfaces:**
- Produces:
  - `type Lang = 'es' | 'en'`; `homePath(lang): '/' | '/en/'`; `hechoPorPath(lang): '/hecho-por/' | '/en/made-by/'`.
  - `marca.ts`: `SITE_URL = 'https://jmprimetech.marcovinir.dev'`, `WHATSAPP_NUMERO = '50686877280'`, `enlaceWhatsapp(texto: string): string`.
  - `servicios.ts`: `Servicio = { id: PaqueteId; name; forWho; includes: string[]; time: string; ejemplo?: TrabajoId; featured?: boolean }` (sin `from`); `Servicios` = el tipo del portafolio sin `fromLabel`, `quoteLabel`, `paymentNote` con cifras, ni `emailLabel`/`backLabel`; añade `quoteCta: string` («Cotizar por WhatsApp» / «Get a quote on WhatsApp»). `servicios: Record<Lang, Servicios>`.
  - `quiz.ts`: mismos tipos y `recomendar(q, respuestas): PaqueteId` que el portafolio.
- Consumes: `TrabajoId` de Task 3 (`'glamping' | 'coffee-tour' | 'garaje-ruta' | 'sonrisa-viva'`); declararlo en `src/data/trabajos.ts` ya en esta task como tipo exportado.

- [ ] **Step 1: Tests que fallan**
  - `marca.test.ts`: `enlaceWhatsapp('Hola «Catálogo» ñ')` empieza con `https://wa.me/50686877280?text=` y `decodeURIComponent` del parámetro devuelve el texto original.
  - `servicios.test.ts`: ES y EN tienen los mismos `id` en el mismo orden (`pagina`, `catalogo`, `reservas`, `medida`); `JSON.stringify(servicios)` no coincide con `/₡|colones|\bDesde\b|\bFrom ₡|50 ?%/i`; ningún texto contiene `\bme\b|\bmi\b` en ES de primera persona singular de Marco (comprobar que `lead`, `closingText` y `whatsappText` no contienen «Marco»); textos sin emojis ni palabras de elementos.
  - `quiz.test.ts`: portar los 5 tests del portafolio; añadir: la opción `precio` existe en ES y EN y su `note` no contiene dígitos; `quiz.es.whatsapp` es `Hola, hice el quiz de JM PrimeTech. Tengo {negocio} y quiero {meta}. Me recomendó «{paquete}».`
- [ ] **Step 2:** `npm test` → FAIL.
- [ ] **Step 3:** Portar `servicios.ts` y `quiz.ts` desde `marcovinir.github.io/src/data/`, quitando `colones()`, `from`, montos de extras y la cifra del pago; reescribir a plural. Nota de `precio` ES: «Cotizamos según lo que tu negocio necesita y lo dejamos por escrito, sin sorpresas. Puedes crecer por etapas.» (EN equivalente). Mantener `timeNote` y los tiempos. `quiz.resultTitle`: ES «Te recomendamos: {paquete}», EN «We recommend: {paquete}».
- [ ] **Step 4:** `npm test` → PASS.
- [ ] **Step 5:** Commit `feat: datos de servicios y quiz sin precios (ES/EN)`.

### Task 3: Trabajos y capturas

**Files:**
- Create: `src/data/trabajos.ts`, `src/assets/trabajos/{glamping,coffee-tour,garaje-ruta,sonrisa-viva}/*.jpg`, `scripts/capturas-glamping.mjs`
- Test: `src/data/trabajos.test.ts`

**Interfaces:**
- Produces: `type TipoTrabajo = 'real' | 'listo' | 'muestra'`; `Trabajo = { id: TrabajoId; name: string; tipo: TipoTrabajo; summary: string; href: string; imagen: string /* ruta bajo src/assets/trabajos */; alt: string }`; `trabajos: Record<Lang, Trabajo[]>`; `etiquetaTipo: Record<Lang, Record<TipoTrabajo, string>>` = ES `{ real: 'Trabajo real', listo: 'Listo para lanzar', muestra: 'Proyecto de muestra' }`, EN `{ real: 'Client work', listo: 'Ready to launch', muestra: 'Sample project' }`.

- [ ] **Step 1: Test que falla** `trabajos.test.ts`:
  - Orden y tipos: `glamping`/`listo`, `coffee-tour`/`real`, `garaje-ruta`/`muestra`, `sonrisa-viva`/`muestra`, igual en ES y EN.
  - `href`: `https://glamping-piedra-angel-boceto.risenlime64.chatgpt.site/`, `https://zagala.marcovinir.dev/`, `https://garajeruta.marcovinir.dev/`, `https://sonrisa.marcovinir.dev/`.
  - Ningún texto contiene `/cerro|encanto|julou/i`.
  - Cada `imagen` existe en disco.
- [ ] **Step 2:** `npm test` → FAIL.
- [ ] **Step 3:** Capturas:
  - Glamping: `scripts/capturas-glamping.mjs` (Playwright, 1280×800, JPG calidad 82) sobre la demo; difuminar con CSS (`filter: blur`) nombres, fotos de personas, reseñas y teléfonos antes de capturar. Revisar a ojo la imagen resultante.
  - Coffee Tour: copiar `marcovinir.github.io/src/assets/proyectos/coffee-tour-pura-vista/sitio-escritorio.png`.
  - Garaje Ruta: copiar `.../garaje-ruta/inicio-1280.jpg`.
  - Sonrisa Viva: copiar `C:\Users\marco\Proyectos\sonrisa-viva\docs\capturas\landing.png`.
- [ ] **Step 4:** Escribir `trabajos.ts` con resúmenes de una línea (glamping: sitio, reservas, panel y asistente; coffee tour: tienda de café y reservas de visitas; garaje ruta: catálogo de autos con panel; sonrisa viva: citas en línea para una clínica). `npm test` → PASS.
- [ ] **Step 5:** Commit `feat: trabajos con capturas y etiquetas honestas`.

### Task 4: Página principal (ES/EN)

**Files:**
- Create: `src/components/Inicio.astro`, `src/components/Encabezado.astro`, `src/components/Quiz.astro`, `src/components/Servicios.astro`, `src/components/Trabajos.astro`, `src/components/PieDePagina.astro`, `src/components/WhatsappFlotante.astro`
- Modify: `src/pages/index.astro`, `src/pages/en/index.astro` (solo `<Inicio lang=… />`)
- Test: `tests/e2e/inicio.spec.ts`

**Interfaces:**
- Consumes: todo lo de Task 2 y Task 3; logo de Task 6 (`src/assets/marca/logo.svg` o `.png`; mientras Task 6 no exista, usar `docs/marca/logo-jmprimetech.png` copiado a `src/assets/marca/logo.png`).
- Produces: anclas `#servicios`, `#trabajos`, `#contacto`, `#servicio-{id}`.

- [ ] **Step 1: Tests que fallan** `inicio.spec.ts`:
  - ES: `h1` visible; nav con «Servicios», «Trabajos», «Contacto» y enlace a `/en/`; 4 tarjetas en `#servicios`, cada una con un enlace que empieza con `https://wa.me/50686877280`; `#trabajos` muestra 4 tarjetas con las etiquetas «Listo para lanzar», «Trabajo real», «Proyecto de muestra» ×2 y enlaces externos con `target="_blank"` y `rel` que incluye `noopener`.
  - `page.content()` no coincide con `/₡|colones/` en `/` ni `/en/`.
  - Quiz: responder las 4 preguntas (mismas opciones que el test actual del portafolio) → «Te recomendamos: Catálogo con WhatsApp»; el enlace de resultado tiene `text=` que decodifica a un mensaje que empieza con «Hola, hice el quiz de JM PrimeTech».
  - EN: mismo flujo, «We recommend: …».
  - Sin JS (`test.use({ javaScriptEnabled: false })`): `[data-quiz]` oculto y los 4 «Cotizar» siguen siendo enlaces `wa.me`.
  - Móvil 375: `document.documentElement.scrollWidth <= 375`.
  - Footer contiene enlace a `/hecho-por/` (ES) y `/en/made-by/` (EN).
- [ ] **Step 2:** `npm run build && npx playwright test inicio` → FAIL.
- [ ] **Step 3:** Portar `ServiciosPage.astro` y `QuizServicios.astro` repartidos en los componentes de la lista; quitar precio de tarjetas y del resultado del quiz (el resultado muestra nombre, notas, «Cotizar por WhatsApp» y «Ver el servicio» → `#servicio-{id}`). El ejemplo de cada servicio enlaza a `#trabajos`. Botón flotante con color literal `#25d366`.
- [ ] **Step 4:** `npm run build && npm run check && npx playwright test` → PASS.
- [ ] **Step 5:** Commit `feat: página principal con servicios, quiz y trabajos (ES/EN)`.

### Task 5: Bloque «Hecho por JM PrimeTech»

**Files:**
- Create: `src/components/HechoPor.astro`, `src/pages/hecho-por.astro`, `src/pages/en/made-by.astro`, `src/data/hechoPor.ts`
- Test: `src/data/hechoPor.test.ts`, `tests/e2e/hecho-por.spec.ts`

**Interfaces:**
- Produces: `fragmentoHechoPor(lang: Lang): string` → HTML de una línea, estilos en línea, sin CSS externo: `<a href="https://jmprimetech.marcovinir.dev/" target="_blank" rel="noopener" style="…">Hecho por JM PrimeTech</a>` (EN «Made by JM PrimeTech»; el `href` EN apunta a `/en/`).

- [ ] **Step 1: Tests que fallan**
  - Unit: el fragmento contiene `SITE_URL`, el texto correcto por idioma, no contiene `<style`, `class=` ni `<script`.
  - e2e: la página muestra una vista previa del enlace y un `<pre>`/`<textarea>` con exactamente `fragmentoHechoPor(lang)`; botón «Copiar» escribe ese texto en el portapapeles (permiso `clipboard-read`/`clipboard-write` en el contexto); sin scroll horizontal a 375 px.
- [ ] **Step 2:** Correr → FAIL.
- [ ] **Step 3:** Implementar; la página no se enlaza desde la nav, solo desde el footer.
- [ ] **Step 4:** `npm test && npm run build && npm run check && npx playwright test` → PASS.
- [ ] **Step 5:** Commit `feat: página con el bloque «Hecho por JM PrimeTech»`.

### Task 6: Logo, favicon e imagen para compartir

**Files:**
- Create: `src/assets/marca/logo.svg` (o `logo.png` con fondo transparente), `public/favicon.svg`, `scripts/generate-og.mjs`, `public/og/jmprimetech-es.png`, `public/og/jmprimetech-en.png`
- Modify: `scripts/check-dist.mjs` (quitar el `TODO` de Task 1), `src/components/Encabezado.astro`, `src/styles/global.css` (colores exactos)

- [ ] **Step 1:** Medir los dos azules del PNG (muestrear píxeles del monograma) y fijarlos en `global.css`.
- [ ] **Step 2:** Logo con fondo transparente (SVG redibujado o PNG recortado) y favicon con el monograma «JM».
- [ ] **Step 3:** `scripts/generate-og.mjs` (como el del portafolio): 1200×630, logo + «Páginas web para negocios pequeños» / «Websites for small businesses», sin precios. Ejecutarlo.
- [ ] **Step 4:** `npm run build && npm run check` → PASS con la verificación de og:image activa; `npx playwright test` → PASS.
- [ ] **Step 5:** Commit `feat: logo, favicon e imagen para compartir`.

### Task 7: Publicar el sitio nuevo (primera aprobación)

- [ ] **Step 1:** Capturas de vista previa (ES escritorio, ES móvil, EN, `/hecho-por/`) desde `npm run preview`; mostrarlas a Marco.
- [ ] **Step 2:** **Pedir aprobación en el chat** para: crear el repo público `marcovinir/jmprimetech` y publicar. No seguir sin un sí.
- [ ] **Step 3:** `gh repo create marcovinir/jmprimetech --public --source . --push`; activar Pages con origen GitHub Actions (`gh api -X POST repos/marcovinir/jmprimetech/pages -f build_type=workflow`).
- [ ] **Step 4:** Pedir a Marco que cree en name.com el CNAME `jmprimetech` → `marcovinir.github.io` y que invite a `julou1705-dev` como colaborador si lo desea.
- [ ] **Step 5:** Esperar el deploy cuyo `headSha` coincide; cuando el DNS resuelva, `gh api -X PUT repos/marcovinir/jmprimetech/pages -F https_enforced=true` y verificar con `curl -sI https://jmprimetech.marcovinir.dev/` (200) y `/en/`.

### Task 8: Mudar `/servicios` del portafolio (segunda aprobación)

Repo `C:\Users\marco\Proyectos\marcovinir.github.io`, rama `feat/servicios-a-jmprimetech`. Empezar solo cuando Task 7 esté verificada en vivo.

**Files:**
- Modify: `src/pages/servicios.astro`, `src/pages/en/services.astro` (redirección), `src/components/Footer.astro`, `tests/e2e/servicios.spec.ts`
- Delete: `src/components/ServiciosPage.astro`, `src/components/QuizServicios.astro`, `src/data/servicios.ts`, `src/data/servicios.test.ts`, `src/data/quiz.ts`, `src/data/quiz.test.ts`

- [ ] **Step 1: Tests que fallan** en `tests/e2e/servicios.spec.ts` (reemplazar contenido):
  - `/servicios/` tiene `meta[http-equiv=refresh]` con `url=https://jmprimetech.marcovinir.dev/`, `link[rel=canonical]` igual, y un enlace visible a esa URL; `/en/services/` apunta a `https://jmprimetech.marcovinir.dev/en/`.
  - Un script en la página conserva el hash: con `/servicios/#paquete-catalogo` la redirección va a `…/#servicio-catalogo`.
  - El footer del portafolio (ES y EN) enlaza a `https://jmprimetech.marcovinir.dev/` (ES) / `/en/` (EN) con texto «JM PrimeTech».
- [ ] **Step 2:** Correr → FAIL.
- [ ] **Step 3:** Páginas de redirección con `Base` (noindex), footer con constante `JMPRIMETECH_URL` en `src/data/cv.ts` o un archivo pequeño; borrar los archivos listados y cualquier import restante.
- [ ] **Step 4:** `npm test && npm run build && npm run cv && npm run check && npx playwright test --workers=2` → PASS; CV sigue en una página.
- [ ] **Step 5:** Commit `feat: servicios se mudan a JM PrimeTech`; push de la rama y `gh workflow run deploy.yml --ref feat/servicios-a-jmprimetech`.
- [ ] **Step 6:** Vista previa a Marco y **pedir aprobación**; con el sí, `git merge --ff-only` a `main`, push, esperar el deploy con el `headSha` correcto, `curl` en vivo a `/servicios/` y `/en/services/`, borrar la rama local y remota.
- [ ] **Step 7:** Actualizar la memoria `portafolio-marcovinir.md`: servicios ahora en JM PrimeTech.
