// ============================================================================
//  PÁGINAS DE SEO LOCAL Y SERVICIOS
//  Cada entrada genera su propia ruta en la web, su HTML prerenderizado y su
//  entrada en sitemap.xml + datos estructurados (JSON-LD).
// ============================================================================

import { vivero } from "../config/vivero.ts";

export interface SeoHighlight {
  title: string;
  description: string;
}

export interface SeoStep {
  title: string;
  description: string;
}

export interface SeoFaq {
  question: string;
  answer: string;
}

export interface PaginaSeo {
  slug: string;
  path: string;
  navLabel: string;
  seoTitle: string;
  seoDescription: string;
  eyebrow: string;
  h1: string;
  intro: string;
  heroImage: string;
  heroImageAlt: string;
  whatsappMessage: string;
  whatsappCta: string;
  showMapsCta?: boolean;
  analyticsSource: string;
  highlightsTitle: string;
  highlights: SeoHighlight[];
  stepsTitle: string;
  steps: SeoStep[];
  plantsTitle: string;
  plantsSubtitle: string;
  plantSlugs: string[];
  faqs: SeoFaq[];
  serviceType?: string;
}

export const paginasSeo: PaginaSeo[] = [
  {
    slug: "vivero-en-lurin",
    path: "/vivero-en-lurin",
    navLabel: "Vivero en Lurín",
    seoTitle: `Vivero en Lurín, Lima | ${vivero.nombre}`,
    seoDescription: `Visita ${vivero.nombre}, tu vivero en Lurín (${vivero.direccion.calle}). Plantas de interior y exterior, macetas y sustratos. Abiertos todos los días.`,
    eyebrow: "Lurín · Lima Sur",
    h1: "Tu vivero en Lurín: plantas directas del cultivo a tu casa",
    intro: `En ${vivero.nombre} cultivamos y seleccionamos plantas de interior y exterior con asesoría cercana. Visítanos en ${vivero.direccion.textoCompleto} o haz tu pedido por WhatsApp con entrega en Lima y todo el Perú.`,
    heroImage: "/Web/helecho-babilonico-1-frontal.webp",
    heroImageAlt: "Helecho Babilónico en maceta en Vivero Nativa Lurín",
    whatsappMessage:
      "Hola, Vivero Nativa. Quisiera información sobre cómo llegar al vivero en Lurín y las plantas disponibles.",
    whatsappCta: "Escribir por WhatsApp",
    showMapsCta: true,
    analyticsSource: "seo_vivero_lurin",
    highlightsTitle: "Qué encuentras en nuestro vivero en Lurín",
    highlights: [
      {
        title: "Plantas de interior y colección",
        description:
          "Anturios, helechos, calatheas, aglaonemas, monsteras, orquídeas, begonias, peperomias y más especies listas para decorar tu hogar u oficina.",
      },
      {
        title: "Macetas, sustratos y abonos",
        description:
          "Todo lo necesario para que tus plantas crezcan sanas: sustratos preparados, abonos, abonos líquidos, parantes y macetas en distintos tamaños.",
      },
      {
        title: "Atención todos los días",
        description: `Te atendemos de ${vivero.horario.texto.toLowerCase()} con recomendaciones reales de luz y riego según tu espacio.`,
      },
    ],
    stepsTitle: "Cómo visitarnos o comprar desde Lima",
    steps: [
      {
        title: "Ubícanos en Lurín",
        description: `Estamos en ${vivero.direccion.textoCompleto}, de fácil acceso en Lima Sur. Puedes abrir la ruta exacta en Google Maps.`,
      },
      {
        title: "Elige con asesoría",
        description:
          "Cuéntanos si buscas una planta para sala, dormitorio, terraza o escritorio y te mostramos las opciones que mejor se adaptan.",
      },
      {
        title: "Llévala o pídela con delivery",
        description:
          "Puedes llevar tus plantas el mismo día o coordinar tu pedido por WhatsApp para recibirlo en Lima Metropolitana o provincia.",
      },
    ],
    plantsTitle: "Algunas plantas disponibles en nuestro vivero",
    plantsSubtitle: "Las favoritas de quienes nos visitan en Lurín y compran desde todo Lima.",
    plantSlugs: [
      "helecho-babilonico",
      "anturio-rojo",
      "monstera-thai-constellation",
      "calathea-pavo-real",
    ],
    faqs: [
      {
        question: "¿Dónde queda exactamente Vivero Nativa en Lurín?",
        answer: `Estamos ubicados en ${vivero.direccion.textoCompleto}, Lima. Puedes usar el botón de Google Maps en esta página para llegar directo.`,
      },
      {
        question: "¿Cuál es el horario de atención del vivero?",
        answer: `Atendemos de ${vivero.horario.texto}, incluidos sábados y domingos.`,
      },
      {
        question: "¿Puedo consultar disponibilidad antes de ir al vivero?",
        answer: `Sí, escríbenos por WhatsApp al ${vivero.telefonoVisible} y te confirmamos stock, tamaños y precios antes de tu visita.`,
      },
      {
        question: "¿Hacen envíos desde Lurín a otros distritos de Lima?",
        answer:
          "Sí, coordinamos entregas a todo Lima Metropolitana y envíos embalados a provincias de todo el Perú.",
      },
    ],
  },
  {
    slug: "plantas-con-envio-a-provincia",
    path: "/plantas-con-envio-a-provincia",
    navLabel: "Envíos a provincia",
    seoTitle: `Plantas con envío a provincia y todo el Perú | ${vivero.nombre}`,
    seoDescription: `Compra plantas en Lima con envío seguro a provincia y todo el Perú. Embalaje protector desde ${vivero.nombre} (Lurín) para que lleguen sanas.`,
    eyebrow: "Envíos a todo el Perú",
    h1: "Plantas con envío a provincia: embaladas para llegar sanas",
    intro:
      "Enviamos plantas de interior y exterior desde nuestro vivero en Lurín, Lima, hacia todas las regiones del Perú. Preparamos cada planta con embalaje protector para cuidar raíces, sustrato y hojas durante todo el viaje.",
    heroImage: "/Web/zamioculca-verde-1-frontal.webp",
    heroImageAlt: "Zamioculca Verde lista para envío a provincia en Perú",
    whatsappMessage:
      "Hola, Vivero Nativa. Quisiera cotizar un envío de plantas a provincia. Mi ciudad es: ",
    whatsappCta: "Cotizar envío por WhatsApp",
    analyticsSource: "seo_envio_provincia",
    highlightsTitle: "Así protegemos tus plantas para viajes a provincia",
    highlights: [
      {
        title: "Embalaje firme y ventilado",
        description:
          "Aseguramos el sustrato y protegemos el follaje dentro de cajas resistentes para evitar golpes y movimientos bruscos en el traslado.",
      },
      {
        title: "Despacho por agencia confiable",
        description:
          "Coordinamos el envío desde Lima con la agencia más conveniente hacia tu ciudad y te compartimos foto y datos de seguimiento.",
      },
      {
        title: "Plantas seleccionadas para viajar",
        description:
          "Preparamos cada ejemplar con la humedad justa antes del despacho y te enviamos recomendaciones simples al recibirlo.",
      },
    ],
    stepsTitle: "Cómo pedir plantas con envío a tu ciudad",
    steps: [
      {
        title: "Arma tu lista en el catálogo",
        description:
          "Explora nuestras plantas, elige el tamaño que prefieras y agrégalas al carrito o escríbenos directo por WhatsApp.",
      },
      {
        title: "Coordinamos agencia y embalaje",
        description:
          "Indícanos tu ciudad y agencia de preferencia; te confirmamos el costo de envío, fechas de despacho y disponibilidad.",
      },
      {
        title: "Recibe tu pedido y haz seguimiento",
        description:
          "Te enviamos fotos de tu pedido y el comprobante de agencia para que recojas tus plantas sin contratiempos.",
      },
    ],
    plantsTitle: "Plantas muy pedidas para envío a provincia",
    plantsSubtitle: "Especies resistentes y fáciles de adaptar al llegar a tu hogar.",
    plantSlugs: [
      "zamioculca-verde",
      "aglaonema-rosada-legacy",
      "boa-dorada",
      "anturio-rojo",
    ],
    faqs: [
      {
        question: "¿A qué provincias del Perú hacen envíos de plantas?",
        answer:
          "Enviamos a todo el Perú mediante agencias de transporte interprovincial desde Lima (Arequipa, Cusco, Trujillo, Piura, Chiclayo, Huancayo, Ica, Cajamarca y más).",
      },
      {
        question: "¿Las plantas llegan bien después del viaje?",
        answer:
          "Sí. Preparamos la humedad del sustrato, sujetamos bien cada planta y protegemos las hojas para que resistan el trayecto sin maltratarse.",
      },
      {
        question: "¿El precio de las plantas incluye el costo de envío o maceta?",
        answer:
          "El precio publicado corresponde a la planta (no incluye maceta decorativa). El costo de envío se confirma por WhatsApp según la ciudad y la cantidad de plantas.",
      },
      {
        question: "¿Puedo agregar sustratos o macetas en el mismo envío?",
        answer:
          "Sí, podemos incluir macetas, sustratos o abonos en tu pedido. Consúltanos por WhatsApp para cotizar el paquete completo.",
      },
    ],
    serviceType: "Envío de plantas a provincia en Perú",
  },
  {
    slug: "regalos-corporativos-con-plantas",
    path: "/regalos-corporativos-con-plantas",
    navLabel: "Regalos corporativos",
    seoTitle: `Regalos corporativos con plantas en Lima | ${vivero.nombre}`,
    seoDescription: `Regalos corporativos con plantas vivas para empresas en Lima y Perú. Opciones para clientes, colaboradores y eventos. Cotiza con ${vivero.nombre}.`,
    eyebrow: "Empresas y eventos",
    h1: "Regalos corporativos con plantas que perduran",
    intro:
      "Sorprende a clientes, colaboradores y aliados con un detalle vivo y sostenible. En Vivero Nativa preparamos pedidos corporativos de plantas de interior y escritorio con asesoría según tu presupuesto y ocasión.",
    heroImage: "/Web/orquidea-phalaenopsis-mini-lila-1-frontal.webp",
    heroImageAlt: "Orquídea Phalaenopsis Mini Lila para regalos corporativos",
    whatsappMessage:
      "Hola, Vivero Nativa. Quisiera cotizar regalos corporativos con plantas para mi empresa.",
    whatsappCta: "Cotizar para mi empresa",
    analyticsSource: "seo_regalos_corporativos",
    highlightsTitle: "Por qué elegir plantas para tu empresa",
    highlights: [
      {
        title: "Un regalo memorable y sostenible",
        description:
          "A diferencia del merchandising descartable, una planta acompaña el escritorio o el hogar durante años y refuerza una marca consciente.",
      },
      {
        title: "Opciones para cada presupuesto",
        description:
          "Desde detalles compactos como bambú de la suerte, fittonias o peperomias hasta orquídeas, anturios y zamioculcas para regalos ejecutivos.",
      },
      {
        title: "Atención directa y entregas coordinadas",
        description:
          "Te asesoramos en la selección de especies resistentes para oficina y coordinamos la entrega en Lima Metropolitana o envíos a provincia.",
      },
    ],
    stepsTitle: "Cómo cotizar tu pedido corporativo",
    steps: [
      {
        title: "Cuéntanos la ocasión y cantidad",
        description:
          "Escríbenos por WhatsApp indicando cuántas unidades necesitas, fecha estimada y si serán para oficina, evento o regalo a domicilio.",
      },
      {
        title: "Te proponemos opciones ideales",
        description:
          "Seleccionamos especies vistosas y de fácil cuidado según tu presupuesto, con opciones de macetas disponibles en el vivero.",
      },
      {
        title: "Preparamos y entregamos a tiempo",
        description:
          "Alistamos cada planta con cuidado para que luzca impecable el día de la entrega en tu empresa o evento.",
      },
    ],
    plantsTitle: "Plantas ideales para regalos corporativos y oficina",
    plantsSubtitle: "Especies elegantes y de bajo mantenimiento para escritorios y salas de trabajo.",
    plantSlugs: [
      "bambu-de-la-suerte",
      "zamioculca-negra",
      "orquidea-phalaenopsis-mini-lila",
      "peperomia-sandia",
    ],
    faqs: [
      {
        question: "¿Para qué ocasiones suelen pedir regalos corporativos con plantas?",
        answer:
          "Son muy solicitados para bienvenida de colaboradores (onboarding), Día de la Madre, Día del Trabajador, aniversarios de empresa, Navidad, lanzamientos y agradecimientos a clientes.",
      },
      {
        question: "¿Qué plantas recomiendan para escritorios con poca luz?",
        answer:
          "La Zamioculca, las Aglaonemas, el Bambú de la Suerte y las Peperomias se adaptan muy bien a oficinas y requieren pocos cuidados.",
      },
      {
        question: "¿Pueden incluir macetas en la cotización corporativa?",
        answer:
          "Sí. Contamos con una amplia variedad de macetas en catálogo para armar el regalo completo según el estilo de tu empresa.",
      },
      {
        question: "¿Con cuánta anticipación debo cotizar un pedido para empresa?",
        answer:
          "Para pedidos pequeños podemos coordinar en pocos días; para volúmenes grandes o fechas clave, recomendamos escribirnos con 1 a 2 semanas de anticipación.",
      },
    ],
    serviceType: "Regalos corporativos con plantas",
  },
];

export function findPaginaSeo(slug: string): PaginaSeo | undefined {
  return paginasSeo.find((page) => page.slug === slug);
}
