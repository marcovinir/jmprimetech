// Quiz rápido de la portada: 4 preguntas de 4 opciones y un resumen con el servicio
// recomendado. Es serializable (sin funciones) porque el navegador lo recibe como JSON.
import type { Lang } from './index';

import type { ServicioId } from './servicios';

export type PaqueteId = ServicioId;
export type Opcion = {
  id: string;
  label: string;
  /** Puntos que suma a cada paquete; gana el de más puntos. */
  scores?: Partial<Record<PaqueteId, number>>;
  /** Línea del resumen que responde a esta opción. */
  note?: string;
  /** Cómo se nombra la respuesta en el mensaje de WhatsApp. */
  short?: string;
};
export type Pregunta = { id: string; q: string; options: Opcion[] };

export type Quiz = {
  kicker: string;
  title: string;
  lead: string;
  progress: string; // «Pregunta {n} de {total}»
  back: string;
  restart: string;
  resultKicker: string;
  resultTitle: string; // «Te recomiendo: {paquete}»
  seePackage: string;
  talk: string;
  /** Mensaje de WhatsApp; {negocio}, {meta} y {paquete} se reemplazan. */
  whatsapp: string;
  /** Orden de desempate: el que aparece primero gana. */
  tieBreak: PaqueteId[];
  questions: Pregunta[];
};

const es: Quiz = {
  kicker: 'Quiz de 1 minuto',
  title: '¿Qué necesita tu negocio?',
  lead: 'Responde 4 preguntas rápidas y te decimos qué servicio te conviene.',
  progress: 'Pregunta {n} de {total}',
  back: '← Anterior',
  restart: 'Volver a empezar',
  resultKicker: 'Tu resumen',
  resultTitle: 'Te recomendamos: {paquete}',
  seePackage: 'Ver el servicio',
  talk: 'Cotizar por WhatsApp',
  whatsapp: 'Hola, hice el quiz de JM PrimeTech. Tengo {negocio} y quiero {meta}. Me recomendó «{paquete}».',
  tieBreak: ['catalogo', 'reservas', 'medida', 'pagina'],
  questions: [
    {
      id: 'negocio',
      q: '¿Qué tipo de negocio tienes?',
      options: [
        { id: 'tienda', label: 'Vendo productos (tienda, ropa, repuestos, comida…)', scores: { catalogo: 3 }, short: 'una tienda' },
        { id: 'citas', label: 'Atiendo con citas o reservas (salón, clínica, tours…)', scores: { reservas: 3 }, short: 'un negocio con citas o reservas' },
        { id: 'servicios', label: 'Ofrezco un servicio u oficio (taller, profesional…)', scores: { pagina: 3 }, short: 'un negocio de servicios' },
        { id: 'interno', label: 'Necesito ordenar el negocio por dentro (bodega, pedidos…)', scores: { medida: 3 }, short: 'un negocio que necesita ordenar su control interno' },
      ],
    },
    {
      id: 'hoy',
      q: '¿Cómo te encuentran hoy tus clientes?',
      options: [
        { id: 'redes', label: 'Solo por Facebook o Instagram', scores: { catalogo: 1, pagina: 1 }, note: 'Sigues usando tus redes, pero compartiendo enlaces a una página que es tuya y no depende de ellas.' },
        { id: 'boca', label: 'Por WhatsApp y recomendaciones', scores: { pagina: 1 }, note: 'Tus clientes ya te recomiendan: con una página, quien recibe la recomendación te encuentra y te escribe con un toque.' },
        { id: 'pagina-vieja', label: 'Tengo una página, pero no me sirve', scores: { pagina: 1 }, note: 'Revisamos qué no funciona de tu página actual y la rehacemos para que traiga consultas.' },
        { id: 'nada', label: 'Casi no me encuentran', scores: { pagina: 2 }, note: 'Lo primero es aparecer en Google y que el enlace se vea bien al compartirlo.' },
      ],
    },
    {
      id: 'freno',
      q: '¿Por qué todavía no tienes la página que necesitas?',
      options: [
        { id: 'precio', label: 'Pensé que era muy caro', note: 'Cotizamos según lo que tu negocio necesita y lo dejamos por escrito, sin sorpresas. Puedes crecer por etapas.' },
        { id: 'empezar', label: 'No sé por dónde empezar', note: 'Te guiamos: con tu logo, unas fotos y tus datos ya podemos empezar.' },
        { id: 'intento', label: 'Ya lo intenté y no funcionó', note: 'Esta vez la página queda a tu nombre, con tu dominio, y te acompañamos después de publicar.' },
        { id: 'tiempo', label: 'No tengo tiempo de actualizarla', note: 'Los catálogos y las reservas traen un panel sencillo para el celular; si no quieres tocarla, la actualizamos nosotros con el mantenimiento mensual.' },
      ],
    },
    {
      id: 'meta',
      q: '¿Qué te gustaría lograr primero?',
      options: [
        { id: 'google', label: 'Que me encuentren en Google', scores: { pagina: 2 }, short: 'que me encuentren en Google' },
        { id: 'vender', label: 'Recibir más consultas y ventas por WhatsApp', scores: { catalogo: 2 }, short: 'recibir más consultas por WhatsApp' },
        { id: 'agenda', label: 'Dejar de agendar por mensajes', scores: { reservas: 2 }, short: 'dejar de agendar por mensajes' },
        { id: 'orden', label: 'Ordenar inventario o pedidos', scores: { medida: 2 }, short: 'ordenar mi inventario o pedidos' },
      ],
    },
  ],
};

const en: Quiz = {
  kicker: '1-minute quiz',
  title: 'What does your business need?',
  lead: 'Answer 4 quick questions and we will tell you which service fits.',
  progress: 'Question {n} of {total}',
  back: '← Back',
  restart: 'Start over',
  resultKicker: 'Your summary',
  resultTitle: 'We recommend: {paquete}',
  seePackage: 'See the service',
  talk: 'Get a quote on WhatsApp',
  whatsapp: 'Hi, I took the JM PrimeTech quiz. I have {negocio} and I want {meta}. It recommended “{paquete}”.',
  tieBreak: ['catalogo', 'reservas', 'medida', 'pagina'],
  questions: [
    {
      id: 'negocio',
      q: 'What kind of business do you have?',
      options: [
        { id: 'tienda', label: 'I sell products (shop, clothes, parts, food…)', scores: { catalogo: 3 }, short: 'a shop' },
        { id: 'citas', label: 'I work with appointments or bookings (salon, clinic, tours…)', scores: { reservas: 3 }, short: 'a business with appointments or bookings' },
        { id: 'servicios', label: 'I offer a service or trade (workshop, professional…)', scores: { pagina: 3 }, short: 'a service business' },
        { id: 'interno', label: 'I need to organize things internally (stock, orders…)', scores: { medida: 3 }, short: 'a business that needs to organize its internal records' },
      ],
    },
    {
      id: 'hoy',
      q: 'How do customers find you today?',
      options: [
        { id: 'redes', label: 'Only through Facebook or Instagram', scores: { catalogo: 1, pagina: 1 }, note: 'You keep using social media, but you share links to a site that is yours and does not depend on it.' },
        { id: 'boca', label: 'Through WhatsApp and word of mouth', scores: { pagina: 1 }, note: 'People already recommend you: with a site, whoever gets the recommendation finds you and messages you in one tap.' },
        { id: 'pagina-vieja', label: 'I have a website, but it does not help', scores: { pagina: 1 }, note: 'We look at what is not working on your current site and rebuild it so it brings in inquiries.' },
        { id: 'nada', label: 'They barely find me', scores: { pagina: 2 }, note: 'The first step is showing up on Google and making your link look good when shared.' },
      ],
    },
    {
      id: 'freno',
      q: 'Why don’t you have the website you need yet?',
      options: [
        { id: 'precio', label: 'I thought it was too expensive', note: 'We quote for what your business needs and put it in writing, no surprises. You can grow in stages.' },
        { id: 'empezar', label: 'I don’t know where to start', note: 'We guide you: with your logo, a few photos and your details we can get started.' },
        { id: 'intento', label: 'I tried before and it didn’t work', note: 'This time the site is in your name, on your domain, and we stay with you after launch.' },
        { id: 'tiempo', label: 'I don’t have time to update it', note: 'Catalogs and bookings come with a simple dashboard for your phone; if you would rather not touch it, we update it for you with monthly maintenance.' },
      ],
    },
    {
      id: 'meta',
      q: 'What would you like to achieve first?',
      options: [
        { id: 'google', label: 'Get found on Google', scores: { pagina: 2 }, short: 'to get found on Google' },
        { id: 'vender', label: 'Get more inquiries and sales on WhatsApp', scores: { catalogo: 2 }, short: 'more inquiries on WhatsApp' },
        { id: 'agenda', label: 'Stop booking through messages', scores: { reservas: 2 }, short: 'to stop booking through messages' },
        { id: 'orden', label: 'Organize stock or orders', scores: { medida: 2 }, short: 'to organize my stock or orders' },
      ],
    },
  ],
};

export const quiz: Record<Lang, Quiz> = { es, en };

/** Suma los puntos de las respuestas y devuelve el servicio ganador (desempate por `tieBreak`). */
export function recomendar(q: Quiz, respuestas: Record<string, string>): PaqueteId {
  const total: Record<PaqueteId, number> = { pagina: 0, catalogo: 0, reservas: 0, medida: 0 };
  for (const pregunta of q.questions) {
    const opcion = pregunta.options.find(o => o.id === respuestas[pregunta.id]);
    for (const [p, n] of Object.entries(opcion?.scores ?? {})) total[p as PaqueteId] += n ?? 0;
  }
  return q.tieBreak.reduce((mejor, p) => (total[p] > total[mejor] ? p : mejor), q.tieBreak[0]);
}
