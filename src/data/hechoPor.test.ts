import { expect, test } from 'vitest';
import { fragmentoHechoPor } from './hechoPor';

test('el fragmento enlaza al sitio en cada idioma', () => {
  expect(fragmentoHechoPor('es')).toContain('href="https://jmprimetech.marcovinir.dev/"');
  expect(fragmentoHechoPor('es')).toContain('>Hecho por JM PrimeTech</a>');
  expect(fragmentoHechoPor('en')).toContain('href="https://jmprimetech.marcovinir.dev/en/"');
  expect(fragmentoHechoPor('en')).toContain('>Made by JM PrimeTech</a>');
});

test('es una sola línea sin CSS externo ni scripts', () => {
  for (const l of ['es', 'en'] as const) {
    const f = fragmentoHechoPor(l);
    expect(f).not.toContain('\n');
    expect(f).not.toMatch(/<style|class=|<script/);
    expect(f).toContain('rel="noopener"');
    expect(f).toContain('style="');
  }
});
