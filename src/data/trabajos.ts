// Trabajos que se muestran en la página. Cada uno lleva una etiqueta honesta:
// trabajo real, listo para lanzar o proyecto de muestra (negocio ficticio).
import type { Lang } from './index';

export type TrabajoId = 'glamping' | 'coffee-tour' | 'garaje-ruta' | 'sonrisa-viva';
export type TipoTrabajo = 'real' | 'listo' | 'muestra';
export type Trabajo = {
  id: TrabajoId;
  name: string;
  tipo: TipoTrabajo;
  summary: string;
  href: string;
  /** Ruta relativa a src/assets/trabajos/. */
  imagen: string;
  alt: string;
};

export const etiquetaTipo: Record<Lang, Record<TipoTrabajo, string>> = {
  es: { real: 'Trabajo real', listo: 'Listo para lanzar', muestra: 'Proyecto de muestra' },
  en: { real: 'Client work', listo: 'Ready to launch', muestra: 'Sample project' },
};

const base = {
  glamping: { id: 'glamping', name: 'Glamping Piedra Ángel', tipo: 'listo', href: 'https://glamping-piedra-angel-boceto.risenlime64.chatgpt.site/', imagen: 'glamping/inicio-1280.jpg' },
  coffee: { id: 'coffee-tour', name: 'Coffee Tour Pura Vista', tipo: 'real', href: 'https://zagala.marcovinir.dev/', imagen: 'coffee-tour/sitio-escritorio.png' },
  garaje: { id: 'garaje-ruta', name: 'Garaje Ruta', tipo: 'muestra', href: 'https://garajeruta.marcovinir.dev/', imagen: 'garaje-ruta/inicio-1280.jpg' },
  sonrisa: { id: 'sonrisa-viva', name: 'Sonrisa Viva', tipo: 'muestra', href: 'https://sonrisa.marcovinir.dev/', imagen: 'sonrisa-viva/landing.png' },
} as const;

export const trabajos: Record<Lang, Trabajo[]> = {
  es: [
    { ...base.glamping, summary: 'Sitio para un glamping con reservas en línea, panel de administración y un asistente que responde preguntas de los huéspedes.', alt: 'Portada de Glamping Piedra Ángel con el domo y el atardecer de fondo' },
    { ...base.coffee, summary: 'Tienda de café y reservas de visitas para una finca familiar, con el pedido final por WhatsApp.', alt: 'Página de Coffee Tour Pura Vista con su tienda de café' },
    { ...base.garaje, summary: 'Catálogo de autos y repuestos con consultas por WhatsApp y un panel para el inventario.', alt: 'Inicio de Garaje Ruta, un catálogo de autos y repuestos' },
    { ...base.sonrisa, summary: 'Citas en línea para una clínica dental, con las horas libres a la vista y un panel para el personal.', alt: 'Portada de Sonrisa Viva con las próximas horas libres para agendar' },
  ],
  en: [
    { ...base.glamping, summary: 'Website for a glamping site with online bookings, an admin dashboard and an assistant that answers guests’ questions.', alt: 'Glamping Piedra Ángel home page with the dome and a sunset' },
    { ...base.coffee, summary: 'Coffee shop and tour bookings for a family farm, with the final order sent on WhatsApp.', alt: 'Coffee Tour Pura Vista website with its coffee shop' },
    { ...base.garaje, summary: 'Catalog of cars and auto parts with WhatsApp inquiries and an inventory dashboard.', alt: 'Garaje Ruta home page, a catalog of cars and auto parts' },
    { ...base.sonrisa, summary: 'Online appointments for a dental clinic, with open slots up front and a staff dashboard.', alt: 'Sonrisa Viva home page showing the next open slots' },
  ],
};
