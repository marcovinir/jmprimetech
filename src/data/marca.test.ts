import { expect, test } from 'vitest';
import { enlaceWhatsapp, SITE_URL, WHATSAPP_NUMERO } from './marca';

test('datos de la marca', () => {
  expect(SITE_URL).toBe('https://jmprimetech.marcovinir.dev');
  expect(WHATSAPP_NUMERO).toBe('50686877280');
});

test('el enlace de WhatsApp conserva comillas, tildes y eñes', () => {
  const texto = 'Hola «Catálogo» ñ “quote” & ?';
  const url = enlaceWhatsapp(texto);
  expect(url.startsWith('https://wa.me/50686877280?text=')).toBe(true);
  expect(new URL(url).searchParams.get('text')).toBe(texto);
});
