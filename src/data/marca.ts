// Datos de la marca usados en todo el sitio. Si cambia el dominio, actualizar también
// astro.config.mjs y public/CNAME.
export const SITE_URL = 'https://jmprimetech.marcovinir.dev';
export const WHATSAPP_NUMERO = '50686877280';

export function enlaceWhatsapp(texto: string): string {
  return `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(texto)}`;
}
