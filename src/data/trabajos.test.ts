import { expect, test } from 'vitest';
import { existsSync } from 'node:fs';
import { trabajos, etiquetaTipo } from './trabajos';
import { servicios } from './servicios';

const ESPERADO = [
  ['glamping', 'listo', 'https://glamping-piedra-angel-boceto.risenlime64.chatgpt.site/'],
  ['coffee-tour', 'real', 'https://zagala.marcovinir.dev/'],
  ['garaje-ruta', 'muestra', 'https://garajeruta.marcovinir.dev/'],
  ['sonrisa-viva', 'muestra', 'https://sonrisa.marcovinir.dev/'],
];

test('orden, tipo y enlace de cada trabajo, iguales en los dos idiomas', () => {
  for (const l of ['es', 'en'] as const) expect(trabajos[l].map(t => [t.id, t.tipo, t.href])).toEqual(ESPERADO);
});

test('etiquetas honestas', () => {
  expect(etiquetaTipo.es).toEqual({ real: 'Trabajo real', listo: 'Listo para lanzar', muestra: 'Proyecto de muestra' });
  expect(etiquetaTipo.en).toEqual({ real: 'Client work', listo: 'Ready to launch', muestra: 'Sample project' });
});

test('no aparecen Cerro El Encanto ni la cuenta del socio', () => {
  expect(JSON.stringify(trabajos)).not.toMatch(/cerro|encanto|julou/i);
});

test('cada captura existe y tiene texto alternativo', () => {
  for (const l of ['es', 'en'] as const) for (const t of trabajos[l]) {
    expect(existsSync(`src/assets/trabajos/${t.imagen}`), t.imagen).toBe(true);
    expect(t.alt.length).toBeGreaterThan(10);
  }
});

test('los ejemplos de servicios apuntan a trabajos existentes', () => {
  const ids = new Set(trabajos.es.map(t => t.id));
  for (const s of servicios.es.servicios) if (s.ejemplo) expect(ids.has(s.ejemplo)).toBe(true);
});
