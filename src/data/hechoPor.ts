// Crédito que va en el footer de las páginas que hacemos. Es HTML de una sola línea con
// estilos en línea, para pegarlo en cualquier sitio sin depender de nuestro CSS.
import { homePath, type Lang } from './index';
import { SITE_URL } from './marca';

const TEXTO: Record<Lang, string> = { es: 'Hecho por JM PrimeTech', en: 'Made by JM PrimeTech' };
const ESTILO = 'font: 500 13px/1.4 system-ui, sans-serif; color: inherit; opacity: .75; text-decoration: none;';

export function fragmentoHechoPor(lang: Lang): string {
  const href = `${SITE_URL}${homePath(lang)}`;
  return `<a href="${href}" target="_blank" rel="noopener" style="${ESTILO}">${TEXTO[lang]}</a>`;
}
