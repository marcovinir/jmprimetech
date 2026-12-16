import { expect, test } from 'vitest';
import { quiz, recomendar } from './quiz';
import { servicios } from './servicios';

test('4 preguntas de 4 opciones, iguales en los dos idiomas', () => {
  for (const l of ['es', 'en'] as const) {
    expect(quiz[l].questions).toHaveLength(4);
    for (const p of quiz[l].questions) expect(p.options).toHaveLength(4);
  }
  const forma = (l: 'es' | 'en') => quiz[l].questions.map(p => [p.id, p.options.map(o => [o.id, o.scores ?? null, !!o.note, !!o.short])]);
  expect(forma('en')).toEqual(forma('es'));
});

test('los paquetes del quiz existen en la página', () => {
  const ids = servicios.es.servicios.map(p => p.id).sort();
  expect([...quiz.es.tieBreak].sort()).toEqual(ids);
});

test('la opción de precio se mantiene sin cifras', () => {
  for (const l of ['es', 'en'] as const) {
    const precio = quiz[l].questions.find(p => p.id === 'freno')!.options.find(o => o.id === 'precio')!;
    expect(precio.note).toBeTruthy();
    expect(precio.note).not.toMatch(/\d/);
  }
});

test('mensaje y resultado en plural de marca', () => {
  expect(quiz.es.whatsapp).toBe('Hola, hice el quiz de JM PrimeTech. Tengo {negocio} y quiero {meta}. Me recomendó «{paquete}».');
  expect(quiz.es.resultTitle).toBe('Te recomendamos: {paquete}');
  expect(quiz.en.resultTitle).toBe('We recommend: {paquete}');
  expect(JSON.stringify(quiz)).not.toMatch(/Marco/);
});

test('recomienda según el negocio y la meta', () => {
  const q = quiz.es;
  expect(recomendar(q, { negocio: 'tienda', hoy: 'redes', freno: 'precio', meta: 'vender' })).toBe('catalogo');
  expect(recomendar(q, { negocio: 'citas', hoy: 'boca', freno: 'tiempo', meta: 'agenda' })).toBe('reservas');
  expect(recomendar(q, { negocio: 'servicios', hoy: 'nada', freno: 'empezar', meta: 'google' })).toBe('pagina');
  expect(recomendar(q, { negocio: 'interno', hoy: 'boca', freno: 'intento', meta: 'orden' })).toBe('medida');
  // La meta pesa menos que el tipo de negocio, pero suma: una tienda que quiere aparecer en Google sigue en catálogo.
  expect(recomendar(q, { negocio: 'tienda', hoy: 'boca', freno: 'precio', meta: 'google' })).toBe('catalogo');
});

test('el mensaje de WhatsApp lleva los marcadores', () => {
  for (const l of ['es', 'en'] as const) for (const m of ['{negocio}', '{meta}', '{paquete}']) expect(quiz[l].whatsapp).toContain(m);
});

test('sin emojis ni palabras técnicas', () => {
  const texto = JSON.stringify(quiz);
  expect(texto).not.toMatch(/\p{Extended_Pictographic}/u);
  expect(texto).not.toMatch(/\b(React|Django|API|backend|frontend)\b/i);
});

test('la nota de «no tengo tiempo» no promete un panel a todos los servicios', () => {
  for (const l of ['es', 'en'] as const) {
    const nota = quiz[l].questions.find(p => p.id === 'freno')!.options.find(o => o.id === 'tiempo')!.note!;
    expect(nota).toMatch(/catálogo|reservas|catalog|booking/i);
  }
});
