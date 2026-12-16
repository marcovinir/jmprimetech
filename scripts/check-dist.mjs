// Revisa el sitio compilado en dist/: reglas de contenido, precios y enlaces internos.
// Uso: npm run build && npm run check
import { readdirSync, readFileSync, existsSync, statSync } from 'node:fs';
import { join, relative, dirname } from 'node:path';

const DIST = 'dist';
const SITE = 'https://jmprimetech.marcovinir.dev/';
const EMOJI = /\p{Extended_Pictographic}/u;
const ELEMENTOS = /\b(agua|tierra|fuego|aire|water|earth|fire|air)\b/i;
const UBICACION = /Alajuela|Costa Rica/i;
// Todo se cotiza con el cliente: ningún precio en el sitio.
const PRECIO = /₡|\bcolones\b|\bDesde ₡/i;
// En el texto visible tampoco van montos en dólares ni porcentajes de pago.
const MONTO = /\$\s?\d|\d+\s?%|\bUSD\b/i;
// El socio no aparece por nombre ni por su cuenta.
const AMIGO = /julou1705/i;
const CERRO = /Cerro El Encanto|Encanto Ventura/i;

function htmlFiles(dir) {
  return readdirSync(dir).flatMap(name => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return htmlFiles(path);
    return path.endsWith('.html') ? [path] : [];
  });
}

const decode = s => s.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&nbsp;/g, ' ');

function visibleText(html) {
  const body = html.replace(/<script[\s\S]*?<\/script>/gi, ' ').replace(/<style[\s\S]*?<\/style>/gi, ' ');
  // data-quiz lleva los textos del quiz como JSON: también se revisan.
  const attrs = [...body.matchAll(/\s(?:alt|title|content|aria-label|data-quiz)="([^"]*)"/gi)].map(m => m[1]);
  return decode(body.replace(/<[^>]+>/g, ' ') + ' ' + attrs.join(' '));
}

function resolves(target, fromFile) {
  const clean = target.split('#')[0].split('?')[0];
  const base = clean.startsWith('/') ? join(DIST, clean) : join(dirname(fromFile), clean);
  return [base, join(base, 'index.html'), `${base}.html`].some(p => existsSync(p) && statSync(p).isFile());
}

const problems = [];
for (const file of htmlFiles(DIST)) {
  const html = readFileSync(file, 'utf8');
  const where = relative(DIST, file);
  const text = visibleText(html);

  if (EMOJI.test(text)) problems.push(`${where}: contiene emojis`);
  const elem = text.match(ELEMENTOS);
  if (elem) problems.push(`${where}: menciona "${elem[0]}"`);
  const loc = text.match(UBICACION);
  if (loc) problems.push(`${where}: menciona la ubicación "${loc[0]}"`);
  // El HTML completo incluye el JSON del quiz: ahí tampoco puede haber precios.
  const precio = html.match(PRECIO);
  if (precio) problems.push(`${where}: muestra un precio ("${precio[0]}")`);
  const monto = text.match(MONTO);
  if (monto) problems.push(`${where}: muestra un monto o porcentaje ("${monto[0]}")`);
  if (AMIGO.test(html)) problems.push(`${where}: menciona la cuenta del socio`);
  if (CERRO.test(html)) problems.push(`${where}: menciona Cerro El Encanto`);

  // La imagen de vista previa debe ser absoluta y existir en dist/.
  const og = html.match(/<meta property="og:image" content="([^"]+)"/);
  if (!og) problems.push(`${where}: falta og:image`);
  else if (!og[1].startsWith(SITE)) problems.push(`${where}: og:image no es absoluta: ${og[1]}`);
  else if (!resolves(new URL(og[1]).pathname, file)) problems.push(`${where}: og:image ${og[1]} no existe en dist/`);

  const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]));
  for (const [, attr, target] of html.matchAll(/\s(href|src)="([^"]+)"/g)) {
    if (/^(https?:|mailto:|tel:|data:|\/\/)/.test(target)) continue;
    if (target.startsWith('#')) {
      if (target.length > 1 && !ids.has(target.slice(1))) problems.push(`${where}: ${attr}="${target}" no apunta a ningún id`);
      continue;
    }
    if (!resolves(target, file)) problems.push(`${where}: ${attr}="${target}" no existe en dist/`);
  }
}

if (problems.length) {
  console.error(`check-dist: ${problems.length} problema(s)`);
  for (const p of problems) console.error(`  - ${p}`);
  process.exit(1);
}
console.log('check-dist: todo bien');
