// Servicios de JM PrimeTech. No hay precios: cada trabajo se cotiza con el cliente por WhatsApp.
import type { Lang } from './index';
import type { TrabajoId } from './trabajos';

export type ServicioId = 'pagina' | 'catalogo' | 'reservas' | 'medida';

export type Servicio = {
  id: ServicioId;
  name: string;
  forWho: string;
  includes: string[];
  time: string;
  /** Trabajo de la sección «Trabajos» que sirve de ejemplo. */
  ejemplo?: TrabajoId;
  featured?: boolean;
};
export type Paso = { title: string; text: string };
export type Garantia = { icon: 'celular' | 'dominio' | 'contrato' | 'aprender'; title: string; text: string };
export type PreguntaFrecuente = { q: string; a: string };

export type Servicios = {
  meta: { title: string; description: string };
  nav: { servicios: string; trabajos: string; contacto: string };
  kicker: string;
  title: string;
  lead: string;
  ctaWhatsapp: string;
  ctaServicios: string;
  trust: Garantia[];
  serviciosTitle: string;
  serviciosLead: string;
  timeLabel: string;
  timeNote: string;
  exampleLabel: string;
  featuredLabel: string;
  quoteCta: string;
  servicios: Servicio[];
  extrasTitle: string;
  extras: string[];
  processTitle: string;
  process: Paso[];
  paymentNote: string;
  faqTitle: string;
  faq: PreguntaFrecuente[];
  closingTitle: string;
  closingText: string;
  /** Mensaje que llega escrito al abrir WhatsApp. */
  whatsappText: string;
  whatsappServicioText: (name: string) => string;
};

const es: Servicios = {
  meta: {
    title: 'JM PrimeTech · Páginas web y sistemas a la medida',
    description: 'Diseñamos páginas web, tiendas y catálogos con WhatsApp, sistemas de reservas y software a la medida. Cotización por escrito, entrega por etapas y capacitación.',
  },
  nav: { servicios: 'Servicios', trabajos: 'Trabajos', contacto: 'Contacto' },
  kicker: 'Páginas web y sistemas a la medida',
  title: 'Tu negocio en internet, listo para recibir clientes por WhatsApp.',
  lead: 'Diseñamos y desarrollamos páginas web, catálogos, sistemas de reservas y software a la medida para empresas, emprendimientos y profesionales. Te explicamos todo sin palabras técnicas, cotizamos según lo que necesitas y te acompañamos después de publicar.',
  ctaWhatsapp: 'Cotizar por WhatsApp',
  ctaServicios: 'Ver servicios',
  trust: [
    { icon: 'celular', title: 'Hecha para el celular', text: 'Se ve bien en teléfono, tablet y computadora.' },
    { icon: 'dominio', title: 'Todo a tu nombre', text: 'El dominio y la página quedan a tu nombre.' },
    { icon: 'contrato', title: 'Cotización por escrito', text: 'Sabes qué incluye y cuándo se entrega.' },
    { icon: 'aprender', title: 'Te acompañamos después', text: 'Con mantenimiento mensual para cambios y respaldos.' },
  ],
  serviciosTitle: 'Servicios',
  serviciosLead: 'Cada trabajo se cotiza según lo que necesites, siempre por escrito y antes de empezar.',
  timeLabel: 'Entrega',
  timeNote: 'Los tiempos de entrega son aproximados: según el proyecto, pueden ser menores.',
  exampleLabel: 'Ver ejemplo',
  featuredLabel: 'El más pedido',
  quoteCta: 'Cotizar por WhatsApp',
  servicios: [
    {
      id: 'pagina',
      name: 'Página para tu negocio',
      forWho: 'Para emprendimientos, servicios y profesionales que quieren aparecer en Google y dejar de depender solo de las redes sociales.',
      includes: [
        'Una página con tus servicios, fotos, horario y ubicación en el mapa.',
        'Botón de WhatsApp para que te escriban con un toque.',
        'Se ve con foto y título cuando compartes el enlace.',
        'Lista para aparecer en Google.',
      ],
      time: '1 a 2 semanas',
    },
    {
      id: 'catalogo',
      name: 'Catálogo con WhatsApp',
      forWho: 'Para tiendas que venden por Facebook o Instagram y pierden tiempo respondiendo «¿precio?» y «¿todavía lo tiene?».',
      includes: [
        'Tus productos con fotos y búsqueda por categoría.',
        'Cada producto tiene su enlace para compartir en estados y grupos.',
        'El cliente consulta por WhatsApp con el producto ya escrito en el mensaje.',
        'Un panel para subir productos desde el celular y marcarlos como vendidos o agotados.',
      ],
      time: '3 a 5 semanas',
      ejemplo: 'garaje-ruta',
      featured: true,
    },
    {
      id: 'reservas',
      name: 'Reservas o citas en línea',
      forWho: 'Para tours, hospedajes, clínicas, salones y talleres que agendan por mensajes y se les cruzan los horarios.',
      includes: [
        'Tus clientes eligen fecha y hora entre los espacios disponibles.',
        'Confirmación por WhatsApp o correo.',
        'Un panel para ver la agenda, confirmar y cancelar.',
        'Resumen de reservas y clientes del mes.',
      ],
      time: '3 a 5 semanas',
      ejemplo: 'glamping',
    },
    {
      id: 'medida',
      name: 'Sistema a la medida',
      forWho: 'Para negocios que llevan el inventario, los pedidos o el control interno en papel o en hojas de Excel.',
      includes: [
        'Una reunión para entender cómo trabajas hoy.',
        'Propuesta por escrito con lo que incluye y el plazo.',
        'Entrega por etapas, para que lo uses desde la primera.',
        'Usuarios con permisos e historial de quién hizo cada cambio.',
      ],
      time: 'Según el alcance',
    },
  ],
  extrasTitle: 'Lo que se paga aparte',
  extras: [
    'Dominio propio (tunegocio.com): se renueva cada año.',
    'Alojamiento: depende del servicio y de las visitas. Te lo explicamos antes de empezar.',
    'Mantenimiento mensual opcional: cambios de textos y fotos, respaldos y ayuda cuando la necesites.',
  ],
  processTitle: 'Cómo trabajamos',
  process: [
    { title: 'Conversamos', text: 'Nos cuentas qué necesita tu negocio, por WhatsApp o en una reunión. No tiene costo.' },
    { title: 'Cotización', text: 'Te enviamos por escrito qué incluye, cuánto cuesta y cuándo lo entregamos.' },
    { title: 'Avances', text: 'Ves la página mientras la construimos y nos dices qué cambiar.' },
    { title: 'Entrega', text: 'La publicamos con tu dominio y, si trae panel, te enseñamos a usarlo.' },
    { title: 'Acompañamiento', text: 'Seguimos disponibles para dudas y, si quieres, con el mantenimiento mensual.' },
  ],
  paymentNote: 'La forma de pago se acuerda en la cotización: una parte para empezar y el resto al entregar, o por etapas en proyectos más grandes.',
  faqTitle: 'Preguntas frecuentes',
  faq: [
    { q: '¿Cuánto cuesta?', a: 'Depende de lo que necesite tu negocio. Escríbenos, conversamos y te enviamos una cotización por escrito, sin compromiso.' },
    { q: '¿Qué necesito para empezar?', a: 'Tu logo si tienes, fotos de tus productos o del local, y los datos de contacto. Si te falta algo, lo resolvemos juntos.' },
    { q: '¿Puedo actualizarla yo?', a: 'Depende del servicio. Los catálogos y las reservas traen un panel para cambiar productos y horarios desde el celular, sin tocar código. Una página sencilla no trae panel: los cambios de textos, fotos o datos los hacemos nosotros con el mantenimiento mensual.' },
    { q: '¿Tengo que dejar Facebook o Instagram?', a: 'No. Sigues usándolos y compartes ahí los enlaces de tu página. La diferencia es que tu página es tuya y no depende de una red social.' },
    { q: '¿Y si después quiero agregar algo?', a: 'Se cotiza aparte, por escrito, antes de hacerlo. Así siempre sabes cuánto vas a pagar.' },
  ],
  closingTitle: '¿Lo hablamos?',
  closingText: 'Cuéntanos de tu negocio y te decimos qué servicio te conviene. La cotización es sin compromiso.',
  whatsappText: 'Hola, vi la página de JM PrimeTech y quiero una cotización para mi negocio.',
  whatsappServicioText: name => `Hola, vi la página de JM PrimeTech y quiero cotizar «${name}» para mi negocio.`,
};

const en: Servicios = {
  meta: {
    title: 'JM PrimeTech · Websites and custom systems',
    description: 'We design websites, shops and WhatsApp catalogs, booking systems and custom software. Written quotes, delivery in stages and training included.',
  },
  nav: { servicios: 'Services', trabajos: 'Work', contacto: 'Contact' },
  kicker: 'Websites and custom systems',
  title: 'Your business online, ready to get customers on WhatsApp.',
  lead: 'We design and build websites, catalogs, booking systems and custom software for companies, startups and professionals. We explain everything without technical jargon, quote for what you actually need and stay with you after launch.',
  ctaWhatsapp: 'Get a quote on WhatsApp',
  ctaServicios: 'See services',
  trust: [
    { icon: 'celular', title: 'Built for phones', text: 'Looks great on phones, tablets and computers.' },
    { icon: 'dominio', title: 'Everything in your name', text: 'The domain and the site are yours.' },
    { icon: 'contrato', title: 'Written quote', text: 'You know what is included and when it is delivered.' },
    { icon: 'aprender', title: 'We stay with you', text: 'With monthly maintenance for changes and backups.' },
  ],
  serviciosTitle: 'Services',
  serviciosLead: 'Every project is quoted for what you need, always in writing and before we start.',
  timeLabel: 'Delivery',
  timeNote: 'Delivery times are estimates: depending on the project, they can be shorter.',
  exampleLabel: 'See example',
  featuredLabel: 'Most requested',
  quoteCta: 'Get a quote on WhatsApp',
  servicios: [
    {
      id: 'pagina',
      name: 'A website for your business',
      forWho: 'For businesses, services and professionals who want to show up on Google and stop relying only on social media.',
      includes: [
        'One page with your services, photos, opening hours and location on the map.',
        'A WhatsApp button so customers can message you with one tap.',
        'Shows a photo and title when you share the link.',
        'Ready to show up on Google.',
      ],
      time: '1 to 2 weeks',
    },
    {
      id: 'catalogo',
      name: 'Catalog with WhatsApp',
      forWho: 'For shops that sell on Facebook or Instagram and waste time answering “how much?” and “is it still available?”.',
      includes: [
        'Your products with photos and search by category.',
        'Every product has its own link to share in statuses and groups.',
        'Customers ask on WhatsApp with the product already in the message.',
        'A dashboard to add products from your phone and mark them as sold or out of stock.',
      ],
      time: '3 to 5 weeks',
      ejemplo: 'garaje-ruta',
      featured: true,
    },
    {
      id: 'reservas',
      name: 'Online bookings or appointments',
      forWho: 'For tours, lodgings, clinics, salons and workshops that book through messages and end up with overlapping times.',
      includes: [
        'Customers pick a date and time from the available slots.',
        'Confirmation by WhatsApp or email.',
        'A dashboard to see the schedule, confirm and cancel.',
        'A monthly summary of bookings and customers.',
      ],
      time: '3 to 5 weeks',
      ejemplo: 'glamping',
    },
    {
      id: 'medida',
      name: 'Custom system',
      forWho: 'For businesses that keep inventory, orders or internal records on paper or in spreadsheets.',
      includes: [
        'A meeting to understand how you work today.',
        'A written proposal with the scope and timeline.',
        'Delivery in stages, so you can use it from the first one.',
        'Users with permissions and a history of who changed what.',
      ],
      time: 'Depends on the scope',
    },
  ],
  extrasTitle: 'Paid separately',
  extras: [
    'Your own domain (yourbusiness.com): renewed every year.',
    'Hosting: depends on the service and your traffic. We explain it before we start.',
    'Optional monthly maintenance: text and photo changes, backups and help whenever you need it.',
  ],
  processTitle: 'How we work',
  process: [
    { title: 'We talk', text: 'You tell us what your business needs, on WhatsApp or in a meeting. Free of charge.' },
    { title: 'Quote', text: 'We send you in writing what is included, how much it costs and when we deliver it.' },
    { title: 'Progress', text: 'You see the site while we build it and tell us what to change.' },
    { title: 'Delivery', text: 'We publish it on your domain and, if it has a dashboard, teach you how to use it.' },
    { title: 'Follow-up', text: 'We stay available for questions and, if you want, with monthly maintenance.' },
  ],
  paymentNote: 'Payment terms are set in the quote: part to start and the rest on delivery, or in stages for larger projects.',
  faqTitle: 'Frequently asked questions',
  faq: [
    { q: 'How much does it cost?', a: 'It depends on what your business needs. Message us, we talk it through and send you a written quote, no commitment.' },
    { q: 'What do I need to start?', a: 'Your logo if you have one, photos of your products or place, and your contact details. If something is missing, we sort it out together.' },
    { q: 'Can I update it myself?', a: 'It depends on the service. Catalogs and bookings come with a dashboard to change products and schedules from your phone, without touching code. A simple website has no dashboard: we make changes to text, photos or details for you with monthly maintenance.' },
    { q: 'Do I have to leave Facebook or Instagram?', a: 'No. You keep using them and share your site’s links there. The difference is that your site is yours and does not depend on a social network.' },
    { q: 'What if I want to add something later?', a: 'It is quoted separately, in writing, before we do it. That way you always know what you will pay.' },
  ],
  closingTitle: 'Shall we talk?',
  closingText: 'Tell us about your business and we will tell you which service fits. The quote is free and with no commitment.',
  whatsappText: 'Hi, I saw the JM PrimeTech website and I would like a quote for my business.',
  whatsappServicioText: name => `Hi, I saw the JM PrimeTech website and I would like a quote for “${name}” for my business.`,
};

export const servicios: Record<Lang, Servicios> = { es, en };
