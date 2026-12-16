import { expect, test } from 'vitest';
import { servicios } from './servicios';
import { quiz } from './quiz';

const IDS = ['pagina', 'catalogo', 'reservas', 'medida'];

test('los mismos 4 servicios en el mismo orden en los dos idiomas', () => {
  expect(servicios.es.servicios.map(s => s.id)).toEqual(IDS);
  expect(servicios.en.servicios.map(s => s.id)).toEqual(IDS);
});

test('sin precios, montos ni porcentajes de pago', () => {
  const texto = JSON.stringify(servicios);
  expect(texto).not.toMatch(/₡|colones|\b(Desde|From) [₡$]|\$\s?\d|\d\s?%|\bUSD\b/i);
});

test('habla como marca, no como Marco', () => {
  const texto = JSON.stringify(servicios);
  expect(texto).not.toMatch(/Marco/);
  for (const l of ['es', 'en'] as const) {
    const s = servicios[l];
    expect(s.whatsappText).toBeTruthy();
    expect(s.whatsappServicioText('X')).toContain('X');
  }
  expect(servicios.es.lead).toMatch(/\b(hacemos|desarrollamos|te ayudamos|te acompañamos)\b/i);
  expect(servicios.es.lead).not.toMatch(/\b(hago|te enseño)\b/i);
});

test('cada servicio tiene botón de cotizar y tiempos', () => {
  expect(servicios.es.quoteCta).toBe('Cotizar por WhatsApp');
  expect(servicios.en.quoteCta).toBe('Get a quote on WhatsApp');
  for (const l of ['es', 'en'] as const) for (const s of servicios[l].servicios) {
    expect(s.time).toBeTruthy();
    expect(s.includes.length).toBeGreaterThanOrEqual(3);
  }
});

test('sin emojis ni palabras prohibidas', () => {
  const texto = JSON.stringify(servicios);
  expect(texto).not.toMatch(/\p{Extended_Pictographic}/u);
  expect(texto).not.toMatch(/\b(agua|tierra|fuego|aire|water|earth|fire|air)\b/i);
});

test('el lema es general: no se limita a negocios pequeños', () => {
  const todo = JSON.stringify(servicios);
  expect(todo).not.toMatch(/negocios? peque|small business/i);
});

test('cada garantía de la portada trae ícono, título y detalle', () => {
  for (const l of ['es', 'en'] as const) {
    expect(servicios[l].trust).toHaveLength(4);
    for (const t of servicios[l].trust) {
      expect(['celular', 'dominio', 'contrato', 'aprender']).toContain(t.icon);
      expect(t.title.length).toBeGreaterThan(3);
      expect(t.text.length).toBeGreaterThan(10);
    }
  }
});

test('«¿Puedo actualizarla yo?» aclara que las páginas sencillas se cambian con el mantenimiento', () => {
  const es = servicios.es.faq.find(f => f.q === '¿Puedo actualizarla yo?')!;
  const en = servicios.en.faq.find(f => f.q === 'Can I update it myself?')!;
  expect(es.a).not.toMatch(/^Sí\./);
  expect(es.a).toMatch(/mantenimiento/);
  expect(es.a).toMatch(/sencilla/);
  expect(en.a).not.toMatch(/^Yes\./);
  expect(en.a).toMatch(/maintenance/);
});

test('nada promete que el cliente actualiza cualquier página por su cuenta', () => {
  const todo = JSON.stringify(servicios) + JSON.stringify(quiz);
  expect(todo).not.toMatch(/enseñamos a usarla y actualizarla|teach you how to use and update it/);
});
