// ============================================================================
//  BLOG DE CUIDADOS — Vivero Nativa
//  Cada artículo genera automáticamente su ruta (/blog/<slug>), su HTML
//  prerenderizado con SEO (BlogPosting + BreadcrumbList + FAQPage), su entrada
//  en sitemap.xml y queda conectado con Nativa Assistant (el chatbot).
//
//  Para publicar los 2 artículos mensuales:
//    1. Agrega un objeto BlogPost al inicio del arreglo `blogPosts`.
//    2. Usa fotos reales de `public/Web/...` y slugs reales de `src/data/plantas.ts`.
//    3. Ejecuta `npm run build` para generar las nuevas páginas estáticas.
// ============================================================================

import { vivero } from "../config/vivero.ts";

export interface BlogFaq {
  question: string;
  answer: string;
}

export interface BlogSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  tip?: string;
  image?: string;
  imageAlt?: string;
  /** Enlace opcional a una ficha real del catálogo dentro de la sección. */
  linkedProductSlug?: string;
  linkedProductLabel?: string;
}

export interface BlogPost {
  slug: string;
  path: string;
  shortTitle: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  excerpt: string;
  category: string;
  publishedAt: string;
  publishedLabel: string;
  readTime: string;
  coverImage: string;
  coverAlt: string;
  intro: string;
  keyTakeaways: string[];
  sections: BlogSection[];
  productsTitle: string;
  productsSubtitle: string;
  productSlugs: string[];
  /** Enlaces rápidos opcionales a insumos del catálogo (sustratos, fertilizantes). */
  relatedSupplySlugs?: string[];
  faqs: BlogFaq[];
  whatsappMessage: string;
  whatsappCta: string;
  analyticsSource: string;
  /** Palabras clave que usa Nativa Assistant para sugerir esta guía en el chat. */
  chatbotKeywords: string[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: "como-cuidar-un-anturio",
    path: "/blog/como-cuidar-un-anturio",
    shortTitle: "Cómo cuidar un anturio",
    title: "Cómo cuidar un anturio en casa: guía completa de riego, luz y floración",
    seoTitle: `Cómo cuidar un anturio en casa: riego, luz y floración | ${vivero.nombre}`,
    seoDescription:
      "Aprende cómo cuidar un anturio (Anthurium) en casa: luz indirecta, riego correcto, sustrato aireado, cómo lograr que florezca y qué hacer si tiene hojas amarillas.",
    excerpt:
      "Todo lo que necesitas saber para que tu anturio mantenga hojas brillantes y flores duraderas todo el año: luz, frecuencia de riego, sustrato ideal y solución a las hojas amarillas.",
    category: "Guía de especie",
    publishedAt: "2026-12-06",
    publishedLabel: "6 de diciembre de 2026",
    readTime: "5 min de lectura",
    coverImage: "/Web/anturio-rojo-1-frontal.webp",
    coverAlt: "Anturio Rojo con flores brillantes en maceta blanca de Vivero Nativa",
    intro:
      "El anturio (Anthurium andraeanum) es una de las plantas de interior más elegidas en Lima y todo el Perú por sus flores brillantes en forma de corazón, que duran semanas en la planta. Aunque parece delicado, es originario de selvas tropicales húmedas y resulta muy agradecido cuando respetas cuatro claves simples: luz indirecta, sustrato aireado, riego sin encharcar y un buen abonado.",
    keyTakeaways: [
      "Luz indirecta brillante cerca de una ventana, nunca sol directo fuerte.",
      "Riega cuando los primeros 2 a 3 cm del sustrato estén secos y escurre siempre el exceso.",
      "Usa un sustrato suelto y aireado para que sus raíces respiren sin pudrirse.",
      "Para estimular nuevas flores, asegúrale buena luz y abono mensual para anturios.",
    ],
    sections: [
      {
        id: "luz-anturio",
        heading: "1. Iluminación: la clave para que vuelva a florecer",
        paragraphs: [
          "El anturio necesita abundante luz natural, pero siempre indirecta. Ubícalo cerca de una ventana luminosa con cortina ligera o en una sala bien iluminada donde no reciba sol directo del mediodía.",
          "Si recibe sol directo, sus hojas y flores desarrollan manchas marrones y secas por quemadura. Por el contrario, si vive en un rincón muy oscuro, sobrevivirá con hojas verdes pero dejará de producir flores nuevas.",
        ],
        tip: "Si notas que tu anturio está sano pero hace meses no saca flores, acercarlo un poco más a una ventana luminosa suele ser el cambio más efectivo.",
        image: "/Web/anturio-rojo-2-picado.webp",
        imageAlt: "Vista superior de hojas y flores de Anturio Rojo cultivado en Vivero Nativa",
        linkedProductSlug: "anturio-rojo",
        linkedProductLabel: "Ver Anturio Rojo en catálogo",
      },
      {
        id: "riego-anturio",
        heading: "2. Riego correcto en verano e invierno",
        paragraphs: [
          "El error más frecuente con los anturios es regar de más. Sus raíces carnosas necesitan humedad ligera, pero se pudren rápido si permanecen encharcadas.",
          "Antes de regar, introduce el dedo unos 2 a 3 cm en el sustrato: si se siente seco, es momento de regar; si aún está húmedo, espera un par de días más.",
        ],
        bullets: [
          "En verano o días cálidos: aproximadamente cada 3 a 4 días (unas dos veces por semana según ventilación).",
          "En invierno o días frescos: aproximadamente cada 6 a 8 días.",
          "Si usas plato debajo de la maceta, vacía el agua sobrante después de 10 minutos para evitar que las raíces queden sumergidas.",
          "Limpia el polvo de sus hojas con un paño húmedo suave para que aprovechen mejor la luz y mantengan su brillo natural.",
        ],
      },
      {
        id: "sustrato-y-abono",
        heading: "3. Sustrato aireado y fertilización para flores intensas",
        paragraphs: [
          "En la naturaleza, muchos anturios crecen sobre troncos y materia orgánica muy suelta, por eso necesitan un sustrato poroso y con excelente drenaje (mezclas con fibra de coco, corteza o perlita) en lugar de tierra compacta de jardín.",
          "Durante la primavera y el verano, aplicar un fertilizante específico para anturios o plantas con flor una vez al mes ayuda a que produzca espatas grandes y de color intenso. Además, cuando una flor se seque por completo, córtala desde la base del tallo con una tijera limpia para que la planta concentre su energía en nuevos brotes.",
        ],
        image: "/Web/anturio-rosado-1-frontal.webp",
        imageAlt: "Anturio Rosado con flores en forma de corazón en maceta",
        linkedProductSlug: "anturio-rosado",
        linkedProductLabel: "Ver Anturio Rosado en catálogo",
      },
      {
        id: "hojas-amarillas",
        heading: "4. ¿Por qué mi anturio tiene hojas amarillas?",
        paragraphs: [
          "Las hojas amarillas son la señal más clara de que algo en el entorno necesita ajustarse. Observar qué hojas cambian de color te ayudará a identificar la causa rápidamente:",
        ],
        bullets: [
          "Exceso de riego (causa principal): las hojas más bajas se tornan amarillas y blandas, y el sustrato sigue mojado varios días. Espacia los riegos y verifica que la maceta drene bien.",
          "Falta de luz: amarillamiento gradual con tallos débiles y sin flores. Muévelo a un punto más iluminado sin sol directo.",
          "Falta de nutrientes: hojas nuevas pálidas o más pequeñas. Retoma el abonado mensual con fertilizante para anturios.",
          "Corrientes de aire o ambiente muy seco: puntas y bordes amarillos o secos. Aléjalo de ventiladores o corrientes fuertes y evita mojar directamente las flores al rociar.",
          "Renovación natural: si solo amarillea una hoja vieja en la base de vez en cuando y el resto está firme, es parte normal de su crecimiento; retírala cuando se seque.",
        ],
        tip: "¿Buscas un anturio diferente para tu colección? También existen anturios de follaje aterciopelado como el Anturio Magnífico, que destacan por sus hojas grandes con nervaduras plateadas.",
        image: "/Web/anturio-magnifico-1-frontal.webp",
        imageAlt: "Anturio Magnífico de follaje aterciopelado y nervaduras plateadas",
        linkedProductSlug: "anturio-magnifico",
        linkedProductLabel: "Ver Anturio Magnífico en catálogo",
      },
    ],
    productsTitle: "Anturios disponibles en Vivero Nativa",
    productsSubtitle:
      "Elige tu color favorito o consúltanos por sustrato y fertilizante especializado para anturios.",
    productSlugs: ["anturio-rojo", "anturio-rosado", "anturio-amarillo", "anturio-magnifico"],
    relatedSupplySlugs: ["sustrato-para-anturios", "fertilizante-anturio"],
    faqs: [
      {
        question: "¿Cada cuántos días se riega un anturio en Lima?",
        answer:
          "Como referencia, cada 3 a 4 días en verano y cada 6 a 8 días en invierno, siempre comprobando primero que la capa superficial del sustrato esté seca y sin dejar agua acumulada en el plato.",
      },
      {
        question: "¿Por qué mi anturio tiene hojas verdes pero no da flores?",
        answer:
          "Las dos causas más habituales son falta de luz indirecta brillante o falta de nutrientes. Ubícalo cerca de una ventana luminosa (sin sol directo) y abona una vez al mes con fertilizante para anturios.",
      },
      {
        question: "¿Qué sustrato necesita un anturio?",
        answer:
          "Necesita un sustrato ligero, aireado y de muy buen drenaje para que sus raíces respiren. En nuestro catálogo contamos con Sustrato para Anturios ya preparado.",
      },
      {
        question: "¿Puedo tener un anturio en exterior?",
        answer:
          "Solo en terrazas o patios sombreados y protegidos del sol directo y del viento fuerte. En interiores luminosos suele lucir mucho mejor y conservar sus flores por más semanas.",
      },
    ],
    whatsappMessage:
      "Hola, Vivero Nativa. Leí su guía sobre cómo cuidar un anturio y quisiera consultar disponibilidad de anturios y sustrato.",
    whatsappCta: "Consultar anturios por WhatsApp",
    analyticsSource: "blog_anturio",
    chatbotKeywords: ["anturio", "anturios", "anthurium", "floracion", "hojas amarillas"],
  },
  {
    slug: "plantas-de-interior-para-poca-luz",
    path: "/blog/plantas-de-interior-para-poca-luz",
    shortTitle: "Plantas de interior para poca luz",
    title: "Plantas de interior para poca luz: las mejores opciones para tu casa u oficina",
    seoTitle: `Plantas de interior para poca luz en Lima | ${vivero.nombre}`,
    seoDescription:
      "Descubre las mejores plantas de interior para poca luz: zamioculca, aglaonema, boa (pothos), lengua de suegra y bambú de la suerte. Cuidados reales y guía práctica.",
    excerpt:
      "¿Tu sala, dormitorio u oficina recibe poca luz natural? Conoce las plantas más resistentes que sí se adaptan a espacios con menor claridad y cómo regarlas sin equivocarte.",
    category: "Recomendaciones",
    publishedAt: "2026-12-06",
    publishedLabel: "6 de diciembre de 2026",
    readTime: "6 min de lectura",
    coverImage: "/Web/zamioculca-verde-1-frontal.webp",
    coverAlt: "Zamioculca Verde de hojas brillantes en maceta blanca de Vivero Nativa",
    intro:
      "Muchas personas creen que si su departamento u oficina no tiene grandes ventanales no pueden tener plantas naturales. Aunque ninguna planta vive en oscuridad total, sí existen especies muy nobles que toleran rincones con poca luz natural y requieren muy poco mantenimiento. Aquí reunimos nuestras favoritas del vivero y las reglas clave para mantenerlas siempre verdes.",
    keyTakeaways: [
      "Ninguna planta vive en oscuridad absoluta: necesitan al menos claridad natural indirecta o buena iluminación ambiental.",
      "Con menos luz la planta consume menos agua: el secreto número uno es espaciar los riegos.",
      "Zamioculca, Aglaonema, Boa (Pothos) y Lengua de Suegra son las más confiables para empezar.",
      "Limpiar el polvo de sus hojas ayuda a que aprovechen cada rayo de luz disponible.",
    ],
    sections: [
      {
        id: "zamioculca",
        heading: "1. Zamioculca (verde o negra): casi indestructible",
        paragraphs: [
          "La Zamioculca (Zamioculcas zamiifolia) encabeza cualquier lista de plantas para poca luz. Sus hojas gruesas y brillantes mantienen un aspecto impecable en salas, pasillos luminosos y escritorios de oficina.",
          "Gracias a sus raíces gruesas que almacenan agua, tolera olvidos de riego mejor que casi cualquier otra especie: riégala solo cuando el sustrato esté completamente seco (cada 2 a 3 semanas). El único cuidado crítico es no regarla en exceso.",
        ],
        image: "/Web/zamioculca-negra-1-frontal.webp",
        imageAlt: "Zamioculca Negra de hojas oscuras brillantes de Vivero Nativa",
        linkedProductSlug: "zamioculca-negra",
        linkedProductLabel: "Ver Zamioculca Negra en catálogo",
      },
      {
        id: "aglaonema",
        heading: "2. Aglaonema: color y elegancia en semisombra",
        paragraphs: [
          "Si buscas una planta resistente que aporte textura y color sin exigir mucha luz, la Aglaonema es ideal. Las variedades de hojas verdes jaspeadas toleran muy bien espacios de baja claridad, mientras que las de tonos rosados o blancos agradecen algo más de luz indirecta para conservar su intensidad.",
          "Déjala secar los primeros 2 a 3 cm de tierra entre riegos (aproximadamente cada 5 a 7 días en verano y cada 10 a 12 en invierno) y evita el sol directo.",
        ],
        image: "/Web/aglaonema-rosada-legacy-1-frontal.webp",
        imageAlt: "Aglaonema Verde Hoja Normal en maceta",
        linkedProductSlug: "aglaonema-verde-hoja-normal",
        linkedProductLabel: "Ver Aglaonema Verde en catálogo",
      },
      {
        id: "boa-pothos",
        heading: "3. Boa o Pothos: colgante, noble y de rápido crecimiento",
        paragraphs: [
          "La Boa (Epipremnum aureum) es una de las plantas colgantes más agradecidas para muebles altos, repisas y oficinas. Se adapta con facilidad a luz indirecta media o baja; ten en cuenta únicamente que, con menos luz, las variedades jaspeadas pueden volverse un poco más verdes.",
          "Riega cuando la mitad superior del sustrato esté seca (alrededor de una vez por semana). Si olvidas regarla, sus hojas se inclinan ligeramente para avisarte y se recuperan rápido tras el riego.",
        ],
        image: "/Web/boa-dorada-1-frontal.webp",
        imageAlt: "Boa Dorada colgante con hojas verdes y vetas doradas",
        linkedProductSlug: "boa-dorada",
        linkedProductLabel: "Ver Boa Dorada en catálogo",
      },
      {
        id: "lengua-de-suegra",
        heading: "4. Lengua de Suegra y Bambú de la Suerte: compactas y prácticas",
        paragraphs: [
          "La Lengua de Suegra (Sansevieria / Dracaena trifasciata) destaca por su porte vertical que ocupa poco espacio en el suelo o sobre una mesa. Tolera rincones con poca claridad y requiere riegos muy espaciados, dejando secar completamente la tierra antes de volver a regar.",
          "Por su parte, el Bambú de la Suerte se adapta muy bien a escritorios y ambientes interiores con poca luz: puede mantenerse en agua (cambiándola cada 1 a 2 semanas con agua reposada) o en sustrato ligeramente húmedo.",
        ],
        image: "/Web/bambu-de-la-suerte-1-frontal.webp",
        imageAlt: "Lengua de Suegra de hojas verticales en maceta",
        linkedProductSlug: "lengua-de-suegra",
        linkedProductLabel: "Ver Lengua de Suegra en catálogo",
      },
      {
        id: "reglas-poca-luz",
        heading: "3 reglas de oro para cuidar plantas en espacios con poca luz",
        paragraphs: [
          "Adaptar una planta a un ambiente con menor claridad es mucho más fácil si ajustas tus rutinas de cuidado a su ritmo de crecimiento más lento:",
        ],
        bullets: [
          "Riega menos de lo habitual: con menos luz la tierra tarda más en secarse. Comprueba siempre la humedad con el dedo antes de añadir agua.",
          "Usa macetas con buen drenaje: nunca dejes agua estancada en el plato inferior, ya que el exceso de humedad es la causa principal de pérdida en interiores.",
          "Limpia las hojas y gira la maceta: pasa un paño húmedo suave cada par de semanas para retirar el polvo y gira la planta un cuarto de vuelta para que crezca pareja.",
        ],
        tip: "¿No sabes si tu rincón tiene suficiente claridad? Escríbenos por WhatsApp o usa nuestro asistente virtual Nativa Assistant para recomendarte la planta ideal según tu espacio.",
      },
    ],
    productsTitle: "Plantas recomendadas para poca luz en nuestro catálogo",
    productsSubtitle:
      "Todas son especies reales disponibles en Vivero Nativa, con entrega en Lima y envío a todo el Perú.",
    productSlugs: [
      "zamioculca-verde",
      "zamioculca-negra",
      "aglaonema-verde-hoja-normal",
      "boa-dorada",
      "lengua-de-suegra",
      "bambu-de-la-suerte",
      "dieffenbachia",
      "cuna-de-moises-variegado",
    ],
    faqs: [
      {
        question: "¿Qué planta sobrevive en un cuarto u oficina sin ventanas?",
        answer:
          "Ninguna planta natural vive en oscuridad total, pero si el espacio cuenta con claridad indirecta desde otra habitación o buena luz artificial durante varias horas al día, la Zamioculca, la Lengua de Suegra y el Bambú de la Suerte son las que mejor se adaptan.",
      },
      {
        question: "¿Cuál es la planta de poca luz más fácil para principiantes?",
        answer:
          "La Zamioculca y la Lengua de Suegra son las más tolerantes a olvidos de riego y baja claridad. Si prefieres una planta colgante, la Boa (Pothos) es la opción más noble.",
      },
      {
        question: "¿Por qué se pudren más rápido las plantas en lugares con poca luz?",
        answer:
          "Porque al recibir menos luz hacen fotosíntesis más despacio y consumen menos agua. Si se riegan con la misma frecuencia que una planta junto a la ventana, el sustrato permanece encharcado y daña las raíces.",
      },
      {
        question: "¿Hacen envíos de estas plantas resistentes a provincia?",
        answer:
          "Sí, preparamos cada planta con embalaje protector desde nuestro vivero en Lurín (Lima) y coordinamos el envío a todo el Perú por WhatsApp.",
      },
    ],
    whatsappMessage:
      "Hola, Vivero Nativa. Leí su guía de plantas de interior para poca luz y quisiera recomendación para mi espacio.",
    whatsappCta: "Pedir recomendación por WhatsApp",
    analyticsSource: "blog_poca_luz",
    chatbotKeywords: [
      "poca luz",
      "sombra",
      "oscuro",
      "oficina",
      "sin ventana",
      "zamioculca",
      "lengua de suegra",
    ],
  },
];

export function findBlogPost(slug: string | undefined): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}
