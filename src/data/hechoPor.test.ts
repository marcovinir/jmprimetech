import { expect, test } from 'vitest';
import { fragmentoCredito } from './hechoPor';

test('el crédito dice «Desarrollado por» y enlaza al sitio en cada idioma', () => {
  expect(fragmentoCredito('es', 'claro')).toContain('href="https://jmprimetech.marcovinir.dev/"');
  expect(fragmentoCredito('es', 'claro')).toMatch(/>Desarrollado por <img /);
  expect(fragmentoCredito('en', 'claro')).toContain('href="https://jmprimetech.marcovinir.dev/en/"');
  expect(fragmentoCredito('en', 'claro')).toMatch(/>Developed by <img /);
});

test('lleva el logo completo, con una versión para cada fondo', () => {
  expect(fragmentoCredito('es', 'claro')).toContain('src="https://jmprimetech.marcovinir.dev/marca/jmprimetech-claro.png"');
  expect(fragmentoCredito('es', 'oscuro')).toContain('src="https://jmprimetech.marcovinir.dev/marca/jmprimetech-oscuro.png"');
  expect(fragmentoCredito('es', 'claro')).toContain('alt="JM PrimeTech"');
  expect(fragmentoCredito('es', 'claro')).toMatch(/width="\d+" height="\d+"/);
});

test('es una sola línea sin CSS externo ni scripts', () => {
  for (const l of ['es', 'en'] as const) for (const f of ['claro', 'oscuro'] as const) {
    const c = fragmentoCredito(l, f);
    expect(c).not.toContain('\n');
    expect(c).not.toMatch(/<style|class=|<script/);
    expect(c).toContain('rel="noopener"');
  }
});
