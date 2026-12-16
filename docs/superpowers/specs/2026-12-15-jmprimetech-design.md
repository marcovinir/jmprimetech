# JM PrimeTech: sitio de la marca

Fecha: 2026-12-15 · Estado: aprobado por Marco (2026-12-15)

## Intención

Marco y su amigo (GitHub `julou1705-dev`) crean la marca **JM PrimeTech** para vender páginas web a negocios pequeños. El sitio sirve para dos cosas:

1. Que un dueño de negocio vea qué servicios dan y trabajos que ya hicieron, y los contacte para cotizar.
2. Ser el destino del crédito «Hecho por JM PrimeTech» que irá en el footer de las páginas que hagan.

La página de servicios que hoy vive en el portafolio de Marco (`marcovinir.dev/servicios` y `/en/services`) se muda a esta marca.

## Objetivos

- Sitio en `https://jmprimetech.marcovinir.dev/` (ES) y `/en/` (EN).
- Servicios sin precios: todo se cotiza con el cliente por WhatsApp.
- Quiz de 4 preguntas que recomienda un servicio y arma el mensaje de WhatsApp.
- Sección de trabajos con proyectos reales y de muestra, cada uno etiquetado con honestidad.
- Bloque «Hecho por JM PrimeTech» listo para copiar en otros sitios.

## No objetivos

- Sección «Quiénes somos», fotos o biografías.
- Precios, montos o rangos en cualquier parte.
- Dominio propio (se comprará después; cambiarlo debe ser trivial).
- Formularios con servidor, cuentas o base de datos.

## Antiobjetivos (sería un fracaso aunque funcione)

- Que un proyecto ficticio parezca un cliente real.
- Mostrar Cerro El Encanto antes de que el cliente acepte.
- Que aparezcan precios heredados de la página actual (incluido el texto «Desde ₡…» o el pago 50/50 con montos).
- Romper el portafolio de Marco o sus pruebas.

## Restricciones

- Reglas de contenido del portafolio que se mantienen: español + inglés, sin emojis, nunca las palabras agua/tierra/fuego/aire (water/earth/fire/air), sin ubicación de Marco.
- Contacto: **solo el WhatsApp de Marco** (`50686877280`). El amigo no aparece por nombre en el sitio.
- Colores del logo: azul marino (~`#0b2447`) y azul eléctrico (~`#0b5fde`); tomar los valores exactos del archivo del logo.
- Flujo de publicación igual que el portafolio: rama, pruebas, vista previa a Marco, publicar solo con su aprobación.
- DNS de `marcovinir.dev` está en name.com; el registro lo crea Marco.

## Enfoques considerados

| Enfoque | A favor | En contra |
|---|---|---|
| **Astro en repo nuevo, GitHub Pages con CNAME `jmprimetech.marcovinir.dev`** (elegido) | Reutiliza casi todo el código de servicios y el quiz, con sus pruebas; mismo stack y flujo que el portafolio; cambiar a dominio propio es editar `CNAME` y `site` | Un repo más que mantener |
| Dentro del repo del portafolio | Nada nuevo que configurar | GitHub Pages admite un solo dominio por sitio; mezcla la marca con el CV |
| HTML simple (como Cerro El Encanto) | Muy liviano | Habría que reescribir el quiz y las pruebas |

Marco dejó la decisión técnica en manos de Claude; se eligió el primero.

## Decisiones tomadas con Marco

- Nombre y logo: JM PrimeTech (imagen entregada por Marco).
- Subdominio provisional de `marcovinir.dev`.
- Sin precios; todo se cotiza.
- Solo el número de Marco; sin «Quiénes somos».
- Trabajos que se muestran:
  - **Glamping Piedra Ángel**: negocio real, conocidos que dieron permiso. Proyecto completo pero aún no aprobado por el negocio → etiqueta «Listo para lanzar». Sitio, reservas, panel y asistente. Demo `https://glamping-piedra-angel-boceto.risenlime64.chatgpt.site/`. Repo `julou1705-dev/glamping-piedra-angel` (local `C:\Users\marco\Proyectos\glamping-piedra-angel`).
  - **Coffee Tour Pura Vista**: negocio real con permiso → «Trabajo real», demo `https://zagala.marcovinir.dev/`.
  - **Garaje Ruta** (`https://garajeruta.marcovinir.dev/`) y **Sonrisa Viva** (`https://sonrisa.marcovinir.dev/`): negocios ficticios → «Proyecto de muestra».
  - **Cerro El Encanto**: no se muestra. Si el cliente acepta, se agrega como trabajo terminado y se le pide permiso para el crédito en su footer.

## Diseño

### Estructura de la página (una sola página por idioma)

```
[Logo]                         Servicios · Trabajos · Contacto · EN
Portada: titular + «Cotizar por WhatsApp»
Quiz (4 preguntas) → servicio recomendado → «Cotizar por WhatsApp» / «Ver el servicio»
Servicios: Página · Catálogo · Reservas · A la medida (sin precio; cada uno con «Cotizar»)
Extras (dominio, hosting, soporte) sin montos
Trabajos: 4 tarjetas con captura, etiqueta, descripción corta y enlace
Cómo trabajamos (pasos) · Preguntas frecuentes
Contacto: botón de WhatsApp
Footer: © JM PrimeTech · enlace al bloque «Hecho por»
Botón flotante de WhatsApp
```

### Origen del contenido

Partir de `marcovinir.github.io`: `src/data/servicios.ts`, `src/data/quiz.ts`, `src/components/ServiciosPage.astro`, `src/components/QuizServicios.astro` y sus pruebas (`servicios.test.ts`, `quiz.test.ts`, `tests/e2e/servicios.spec.ts`). Cambios:

- Quitar `price`, `colones()`, montos de extras y el pago 50/50 con cifras; quitar del quiz cualquier mención de precio.
- Voz de marca en plural («hacemos», «te ayudamos») en lugar de primera persona de Marco; seguir tuteando.
- Mensaje de WhatsApp del quiz: «Hola, hice el quiz de JM PrimeTech. Tengo {negocio} y quiero {meta}. Me recomendó «{servicio}».»
- Los ejemplos de cada servicio apuntan a los trabajos de esta página.

### Trabajos

Datos en `src/data/trabajos.ts`: nombre, tipo (`real` | `listo` | `muestra`), descripción ES/EN, captura, enlace opcional. Capturas:

- Glamping: tomarlas corriendo el proyecto en local (`npm run dev`, `http://localhost:8787`); difuminar nombres, teléfonos y datos de personas.
- Coffee Tour, Garaje Ruta, Sonrisa Viva: reutilizar las del portafolio (`src/assets/proyectos/`).

### Bloque «Hecho por»

Una sección o página `/hecho-por/` con el fragmento HTML para copiar: texto pequeño «Hecho por JM PrimeTech» (EN «Made by JM PrimeTech») con enlace a `https://jmprimetech.marcovinir.dev/`, sin depender de CSS externo. Una sola línea de configuración (`SITE_URL`) para cambiar el dominio después.

### Portafolio de Marco

- `/servicios/` y `/en/services/` se reemplazan por redirecciones (meta refresh + enlace) al sitio nuevo.
- El enlace del footer «Servicios» pasa a «JM PrimeTech» apuntando al sitio nuevo.
- Se borran los datos, componentes y pruebas de servicios y quiz del portafolio; se ajustan las pruebas e2e.

### Publicación

- Repo `marcovinir/jmprimetech`, carpeta local `C:\Users\marco\Proyectos\jmprimetech`; `julou1705-dev` como colaborador (lo invita Marco).
- GitHub Actions: build, vitest, playwright y deploy a Pages solo desde `main`.
- `public/CNAME` = `jmprimetech.marcovinir.dev`; Marco crea en name.com un CNAME `jmprimetech` → `marcovinir.github.io`.
- og:image propia con el logo (1200×630, ES y EN).

## Decisiones de Claude (tras la revisión del diseño)

- **Logo:** el archivo entregado por Marco está en `docs/marca/logo-jmprimetech.png` (PNG con fondo blanco). Los colores exactos se toman de ahí.
- **Pregunta del quiz sobre precio:** se mantiene la opción «Pensé que era muy caro», porque es una razón real. Su nota pasa a decir que cotizamos según lo que el negocio necesita y lo dejamos por escrito, sin cifras. La estructura de 4×4, los puntajes y las pruebas no cambian; solo cambia el texto.
- **Capturas de Sonrisa Viva:** se toman de `C:\Users\marco\Proyectos\sonrisa-viva\docs\capturas\` (landing, reserva, panel). La demo responde en `https://sonrisa.marcovinir.dev/` (verificado el 2026-12-15).
- **Tarjeta del glamping:** enlaza a su demo `https://glamping-piedra-angel-boceto.risenlime64.chatgpt.site/` (dada por Marco; no enlazar el repo del amigo). Etiqueta «Listo para lanzar». Las capturas pueden tomarse de esa demo.
- **Orden de publicación, con dos aprobaciones separadas:**
  1. Sitio nuevo: vista previa → aprobación de Marco → Marco crea el CNAME en name.com → deploy → verificar HTTPS en vivo.
  2. Solo después, el portafolio: redirecciones de `/servicios/` y `/en/services/`, cambio del enlace del footer y retiro del código de servicios → vista previa → aprobación → publicar.

## Lo que queda a criterio del constructor

- Tipografía, espaciados y detalles visuales dentro de los colores del logo.
- Pasar el logo a SVG o usar el PNG recortado con fondo transparente; favicon con el monograma «JM».
- Textos finales de portada, pasos y preguntas frecuentes.
- Orden exacto de las tarjetas de trabajos.
