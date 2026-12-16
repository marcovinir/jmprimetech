// Crédito que va en el footer de las páginas que hacemos: «Desarrollado por» y el logo completo.
// Es HTML de una sola línea con estilos en línea, para pegarlo en cualquier sitio sin depender
// de nuestro CSS. El logo tiene una versión para fondos claros y otra para fondos oscuros.
import { homePath, type Lang } from './index';
import { SITE_URL } from './marca';

export type Fondo = 'claro' | 'oscuro';

const TEXTO: Record<Lang, string> = { es: 'Desarrollado por', en: 'Developed by' };
const ESTILO_ENLACE = 'display: inline-flex; align-items: center; gap: 8px; font: 500 12px/1 system-ui, sans-serif; color: inherit; opacity: .85; text-decoration: none;';
const ESTILO_LOGO = 'display: block; height: 20px; width: auto;';

export function fragmentoCredito(lang: Lang, fondo: Fondo): string {
  const href = `${SITE_URL}${homePath(lang)}`;
  const logo = `<img src="${SITE_URL}/marca/jmprimetech-${fondo}.png" alt="JM PrimeTech" width="93" height="20" style="${ESTILO_LOGO}">`;
  return `<a href="${href}" target="_blank" rel="noopener" style="${ESTILO_ENLACE}">${TEXTO[lang]} ${logo}</a>`;
}
