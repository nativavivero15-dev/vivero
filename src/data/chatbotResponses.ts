import { mapsUrl, vivero, whatsappUrl } from "../config/vivero";
import { blogPosts, type BlogPost } from "./blog";
import { bestSellers, catalogo } from "../lib/catalogo";
import { formatPriceLabel, normalize } from "../lib/formato";
import type {
  AdvisorAnswers,
  AdvisorExperience,
  AdvisorLight,
  AdvisorSpace,
  AdvisorWatering,
  BotResponsePayload,
  ChatActionLink,
  ConversationContext,
  QuickReply,
} from "../types/chatbot";
import type { Plant } from "../types/plant";

// Plantas con fotografía real en el catálogo (se reutiliza directamente catalogo.ts).
const PLANTAS_CON_FOTO: Plant[] = catalogo.filter((p) => !p.esProducto && p.images.length > 0);
const PRODUCTOS_CATALOGO: Plant[] = catalogo;

const MAX_RECOMENDACIONES = 4;

// ---------------------------------------------------------------------------
// Opciones rápidas principales
// ---------------------------------------------------------------------------

export const WELCOME_TEXT =
  "¡Hola! 🌱 Soy Nativa Assistant, tu asistente virtual de Vivero Nativa.\n\nEstoy aquí para ayudarte a encontrar las plantas ideales y resolver tus dudas.";

export const MAIN_MENU_REPLIES: QuickReply[] = [
  { id: "menu-find", label: "🌿 Quiero encontrar una planta", action: "find_menu" },
  { id: "menu-advisor", label: "🪴 Recomiéndame una planta", action: "advisor_start" },
  { id: "menu-care", label: "🌸 Información sobre cuidados", action: "care_menu" },
  { id: "menu-shipping", label: "🚚 Consultar sobre envíos", action: "info_shipping" },
  { id: "menu-contact", label: "📞 Hablar con el vivero", action: "contact_menu" },
];

const BACK_TO_MENU: QuickReply = {
  id: "back-main",
  label: "↩️ Volver al menú principal",
  action: "main_menu",
};

const FIND_NEED_REPLIES: QuickReply[] = [
  { id: "need-interior", label: "Plantas para interiores", action: "need_select", payload: "interior" },
  { id: "need-exterior", label: "Plantas para exteriores", action: "need_select", payload: "exterior" },
  { id: "need-flores", label: "Plantas con flores", action: "need_select", payload: "flores" },
  { id: "need-faciles", label: "Plantas fáciles de cuidar", action: "need_select", payload: "faciles" },
  { id: "need-regalo", label: "Plantas para regalar", action: "need_select", payload: "regalo" },
];

const CARE_MENU_REPLIES: QuickReply[] = [
  { id: "care-riego", label: "💧 Riego", action: "care_topic", payload: "riego" },
  { id: "care-luz", label: "☀️ Iluminación", action: "care_topic", payload: "iluminacion" },
  { id: "care-ambiente", label: "🏡 Tipo de ambiente", action: "care_topic", payload: "ambiente" },
  { id: "care-sustrato", label: "🪴 Sustrato", action: "care_topic", payload: "sustrato" },
  { id: "care-general", label: "✨ Cuidados generales", action: "care_topic", payload: "general" },
  { id: "care-blog", label: "📖 Leer blog de cuidados", action: "blog_menu" },
  BACK_TO_MENU,
];

const COMMERCIAL_MENU_REPLIES: QuickReply[] = [
  { id: "info-hours", label: "🕒 Horarios de atención", action: "info_hours" },
  { id: "info-location", label: "📍 Ubicación", action: "info_location" },
  { id: "info-shipping", label: "🚚 Envíos", action: "info_shipping" },
  { id: "info-order", label: "🛒 Cómo realizar un pedido", action: "info_order" },
  { id: "info-whatsapp", label: "💬 WhatsApp directo", action: "info_whatsapp" },
  BACK_TO_MENU,
];

// ---------------------------------------------------------------------------
// Etiquetas legibles del asesor (para respuestas y mensaje de WhatsApp)
// ---------------------------------------------------------------------------

const SPACE_LABELS: Record<AdvisorSpace, string> = {
  interior: "interior (sala, dormitorio u oficina)",
  exterior: "exterior (jardín, patio o terraza abierta)",
  semisombra: "balcón o terraza techada (semisombra)",
};

const LIGHT_LABELS: Record<AdvisorLight, string> = {
  poca: "poca luz o luz media",
  indirecta: "luz indirecta brillante",
  sol_directo: "sol directo",
};

const EXPERIENCE_LABELS: Record<AdvisorExperience, string> = {
  principiante: "principiante",
  intermedia: "experiencia intermedia",
  coleccion: "plantas de colección",
};

const WATERING_LABELS: Record<AdvisorWatering, string> = {
  poco: "poco riego",
  moderado: "riego moderado",
  frecuente: "riego frecuente",
};

// ---------------------------------------------------------------------------
// Construcción de enlace de WhatsApp con contexto real
// ---------------------------------------------------------------------------

export function buildContextualWhatsAppUrl(context: ConversationContext): string {
  const parts: string[] = ["Hola, Vivero Nativa. Te escribo desde Nativa Assistant."];

  if (context.advisorAnswers) {
    const a = context.advisorAnswers;
    const summary: string[] = [];
    if (a.space) summary.push(`espacio: ${SPACE_LABELS[a.space]}`);
    if (a.light) summary.push(`luz: ${LIGHT_LABELS[a.light]}`);
    if (a.experience) summary.push(`experiencia: ${EXPERIENCE_LABELS[a.experience]}`);
    if (a.watering) summary.push(`riego: ${WATERING_LABELS[a.watering]}`);
    if (summary.length > 0) {
      parts.push(`Busco una recomendación con estas condiciones (${summary.join(", ")}).`);
    }
  } else if (context.lastPlantName) {
    parts.push(`Estuve consultando sobre: ${context.lastPlantName}.`);
  } else if (context.lastTopic && context.lastTopic !== "inicio") {
    parts.push(`Quisiera más información sobre: ${context.lastTopic}.`);
  } else {
    parts.push("Quisiera asesoría para elegir plantas y consultar disponibilidad.");
  }

  return whatsappUrl(parts.join(" "));
}

// ---------------------------------------------------------------------------
// Filtros sobre el catálogo real (sin inventar datos)
// ---------------------------------------------------------------------------

function plantText(plant: Plant): string {
  return normalize(
    [plant.name, plant.category, plant.description, plant.light, plant.watering, ...plant.careTips].join(" "),
  );
}

const bestSellerSlugs = new Set(bestSellers.map((p) => p.slug));

function sortPrioritizingFeatured(plants: Plant[]): Plant[] {
  return [...plants].sort((a, b) => {
    const aBest = bestSellerSlugs.has(a.slug) ? 0 : 1;
    const bBest = bestSellerSlugs.has(b.slug) ? 0 : 1;
    if (aBest !== bBest) return aBest - bBest;
    // Priorizar plantas con más fotos propias del vivero
    if (b.images.length !== a.images.length) return b.images.length - a.images.length;
    return a.name.localeCompare(b.name, "es");
  });
}

function getPlantsByNeed(need: string): { intro: string; plants: Plant[]; topic: string } {
  switch (need) {
    case "interior": {
      const list = sortPrioritizingFeatured(
        PLANTAS_CON_FOTO.filter((p) => p.category === "Interior"),
      );
      return {
        topic: "plantas de interior",
        intro: `Tenemos ${list.length} plantas de interior con foto en el catálogo. Aquí te muestro algunas opciones destacadas:`,
        plants: list,
      };
    }

    case "exterior": {
      const exteriorCats = new Set(["Flores y exterior", "Palmeras", "Frutales", "Aromáticas"]);
      const list = sortPrioritizingFeatured(
        PLANTAS_CON_FOTO.filter((p) => exteriorCats.has(p.category)),
      );
      return {
        topic: "plantas de exterior",
        intro: `Contamos con ${list.length} opciones para exteriores entre flores, palmeras, frutales y aromáticas. Te comparto algunas:`,
        plants: list,
      };
    }

    case "flores": {
      const list = sortPrioritizingFeatured(
        PLANTAS_CON_FOTO.filter((p) => {
          const text = plantText(p);
          return (
            /\bflor(es|acion|ece|ecen)?\b/.test(text) &&
            !/parece una flor|como una flor/.test(text)
          );
        }),
      );
      return {
        topic: "plantas con flores",
        intro:
          "Estas son algunas de nuestras plantas con flores disponibles en catálogo (tanto de interior luminoso como de exterior):",
        plants: list,
      };
    }

    case "faciles": {
      const list = sortPrioritizingFeatured(
        PLANTAS_CON_FOTO.filter((p) => {
          const text = plantText(p);
          return /facil de cuidar|bajo mantenimiento|principiantes|pocos cuidados|indestructible|muy resistente|olvidos de riego/.test(
            text,
          );
        }),
      );
      return {
        topic: "plantas fáciles de cuidar",
        intro:
          "Estas plantas destacan en nuestro catálogo por ser resistentes y de bajo mantenimiento:",
        plants: list,
      };
    }

    case "regalo": {
      const giftKeywords = /regal|elegante|escritorio|buena suerte|buena fortuna|arbol del dinero/;
      const list = sortPrioritizingFeatured(
        PLANTAS_CON_FOTO.filter((p) => giftKeywords.test(plantText(p))),
      );
      return {
        topic: "plantas para regalar",
        intro:
          "Estas plantas son muy elegidas para regalar por su presentación y facilidad de adaptación:",
        plants: list,
      };
    }

    default:
      return {
        topic: "catálogo de plantas",
        intro: "Aquí tienes algunas de nuestras plantas más populares:",
        plants: bestSellers.length > 0 ? bestSellers : PLANTAS_CON_FOTO.slice(0, MAX_RECOMENDACIONES),
      };
  }
}

// ---------------------------------------------------------------------------
// Motor de recomendación del Asesor (basado únicamente en datos reales)
// ---------------------------------------------------------------------------

function recommendFromAdvisor(answers: AdvisorAnswers): {
  plants: Plant[];
  explanation: string;
} {
  const scored = PLANTAS_CON_FOTO.map((plant) => {
    let score = 0;
    const light = normalize(plant.light);
    const watering = normalize(plant.watering);
    const desc = normalize(`${plant.description} ${plant.careTips.join(" ")}`);
    const isInterior = plant.category === "Interior";
    const isExterior =
      plant.category === "Flores y exterior" ||
      plant.category === "Frutales" ||
      plant.category === "Aromáticas" ||
      plant.category === "Palmeras";

    // 1. Espacio
    if (answers.space === "interior") {
      if (isInterior) score += 4;
      else if (light.includes("interior")) score += 2;
      else score -= 3;
    } else if (answers.space === "exterior") {
      if (isExterior) score += 4;
      else if (light.includes("sol") && !light.includes("evita el sol directo") && !light.includes("sin sol directo")) {
        score += 1;
      } else {
        score -= 3;
      }
    } else if (answers.space === "semisombra") {
      if (light.includes("semisombra") || light.includes("sol suave") || desc.includes("terraza") || desc.includes("balcon")) {
        score += 4;
      } else if (light.includes("indirecta")) {
        score += 2;
      }
    }

    // 2. Luz
    if (answers.light === "poca") {
      if (/poca luz|media|semisombra/.test(light) || desc.includes("poca luz")) {
        score += 4;
      } else if (light.includes("sol directo") && !light.includes("evita el sol directo") && !light.includes("sin sol directo")) {
        score -= 4;
      }
    } else if (answers.light === "indirecta") {
      if (light.includes("indirecta")) score += 4;
      else if (light.includes("semisombra")) score += 2;
      else if (light.includes("sol directo") && !light.includes("sin sol directo") && !light.includes("evita el sol directo")) {
        score -= 2;
      }
    } else if (answers.light === "sol_directo") {
      if (
        (light.includes("sol directo") && !light.includes("sin sol directo") && !light.includes("evita el sol directo")) ||
        light.includes("pleno sol")
      ) {
        score += 5;
      } else if (light.includes("sin sol directo") || light.includes("evita el sol directo")) {
        score -= 4;
      }
    }

    // 3. Experiencia
    if (answers.experience === "principiante") {
      if (/facil de cuidar|bajo mantenimiento|principiantes|resistente|indestructible|pocos cuidados/.test(desc)) {
        score += 3;
      }
      if (/coleccion|delicad|humedad ambiental/.test(desc)) score -= 1;
    } else if (answers.experience === "coleccion") {
      if (/coleccion|exotic|variegad|aterciopelad|escultural|buscada/.test(desc)) {
        score += 4;
      }
    } else if (answers.experience === "intermedia") {
      score += 1;
    }

    // 4. Frecuencia de riego
    if (answers.watering === "poco") {
      if (/cada 2 o 3 semanas|cada 10|cada 15|escaso|completamente seco|olvidos de riego|sequia|guardan agua/.test(`${watering} ${desc}`)) {
        score += 4;
      } else if (/siempre humed|cada 2-3 dias|frecuente/.test(watering)) {
        score -= 3;
      }
    } else if (answers.watering === "moderado") {
      if (/una vez por semana|cada 5-7|cada 4-5|cada 7-10|superficie.*seca|moderado/.test(watering)) {
        score += 3;
      }
    } else if (answers.watering === "frecuente") {
      if (/siempre humed|ligeramente humed|cada 2-3|cada 3-4|2 a 3 veces|frecuente/.test(watering)) {
        score += 4;
      } else if (/escaso|cada 2 o 3 semanas/.test(watering)) {
        score -= 2;
      }
    }

    // Pequeño desempate por fotos propias del vivero y más vendidas
    if (bestSellerSlugs.has(plant.slug)) score += 0.5;
    if (plant.images.length > 1) score += 0.3;

    return { plant, score };
  });

  const ranked = scored.sort((a, b) => b.score - a.score);
  const pool = ranked.filter((entry) => entry.score >= 4);
  const source = pool.length >= MAX_RECOMENDACIONES ? pool : ranked;

  // Diversificar resultados para no mostrar 4 variedades de la misma especie si hay otras opciones afines.
  const chosen: Plant[] = [];
  const usedGroups = new Set<string>();
  for (const { plant } of source) {
    if (chosen.length >= MAX_RECOMENDACIONES) break;
    const group = normalize(plant.name).split(" ")[0] ?? plant.slug;
    if (!usedGroups.has(group)) {
      chosen.push(plant);
      usedGroups.add(group);
    }
  }
  if (chosen.length < MAX_RECOMENDACIONES) {
    for (const { plant } of source) {
      if (chosen.length >= MAX_RECOMENDACIONES) break;
      if (!chosen.includes(plant)) chosen.push(plant);
    }
  }

  const summaryParts = [
    answers.space ? `Espacio: ${SPACE_LABELS[answers.space]}` : "",
    answers.light ? `Luz: ${LIGHT_LABELS[answers.light]}` : "",
    answers.experience ? `Nivel: ${EXPERIENCE_LABELS[answers.experience]}` : "",
    answers.watering ? `Riego: ${WATERING_LABELS[answers.watering]}` : "",
  ].filter(Boolean);

  const explanation =
    `Según lo que nos contaste (${summaryParts.join(" · ")}), estas plantas de nuestro catálogo coinciden mejor con la luz y riego documentados para tu espacio:\n\n` +
    "Puedes abrir cada ficha para ver sus cuidados detallados o consultarnos por WhatsApp para confirmarte tamaños disponibles.";

  return { plants: chosen, explanation };
}

// ---------------------------------------------------------------------------
// Búsqueda en el catálogo por texto libre
// ---------------------------------------------------------------------------

const STOP_WORDS = new Set([
  "quiero",
  "busco",
  "tienen",
  "tienes",
  "hay",
  "venden",
  "precio",
  "precios",
  "cuanto",
  "cuesta",
  "vale",
  "sobre",
  "para",
  "unas",
  "unos",
  "como",
  "cuidar",
  "cuido",
  "cuidados",
  "riego",
  "regar",
  "planta",
  "plantas",
  "una",
  "uno",
  "las",
  "los",
  "del",
  "con",
  "sin",
  "por",
  "que",
  "favor",
  "hola",
  "buenas",
  "necesito",
  "ver",
  "mostrar",
  "dame",
  "info",
  "informacion",
]);

function searchCatalog(rawQuery: string): Plant[] {
  const q = normalize(rawQuery).replace(/[^a-z0-9\s]/g, " ").trim();
  if (q.length < 2) return [];

  const tokens = q
    .split(/\s+/)
    .filter((t) => t.length >= 3 && !STOP_WORDS.has(t));

  if (tokens.length === 0) return [];

  const scored = PRODUCTOS_CATALOGO.map((plant) => {
    const nameNorm = normalize(plant.name);
    const catNorm = normalize(plant.category);
    const sciNorm = normalize(plant.scientificName ?? "");

    let score = 0;
    if (nameNorm === q) score += 20;
    else if (nameNorm.includes(q) && q.length >= 4) score += 12;

    let matchedTokens = 0;
    for (const token of tokens) {
      const singular = token.endsWith("s") && token.length > 4 ? token.slice(0, -1) : token;
      if (nameNorm.includes(token) || nameNorm.includes(singular)) {
        score += 6;
        matchedTokens++;
      } else if (sciNorm.includes(token) || catNorm.includes(token) || catNorm.includes(singular)) {
        score += 3;
        matchedTokens++;
      }
    }

    // Requerir que coincida al menos un token real y priorizar productos con foto
    if (matchedTokens === 0) return { plant, score: 0 };
    if (plant.images.length > 0) score += 2;
    return { plant, score };
  })
    .filter((x) => x.score >= 5)
    .sort((a, b) => b.score - a.score);

  return scored.slice(0, MAX_RECOMENDACIONES).map((x) => x.plant);
}

// ---------------------------------------------------------------------------
// Guía de cuidados predefinida + cuidados por planta específica
// ---------------------------------------------------------------------------

const CARE_GUIDES: Record<string, string> = {
  riego:
    "💧 Guía de riego:\n\n• Antes de regar, toca los primeros 2 a 3 cm del sustrato para comprobar si ya está seco.\n• El exceso de agua suele ser más riesgoso que la falta de riego: asegúrate de que la maceta drene bien y no dejes agua estancada en el plato.\n• En verano las plantas suelen necesitar riegos más seguidos que en invierno.\n\nSi quieres, escribe el nombre de una planta de nuestro catálogo (por ejemplo, “riego de monstera” o “anturio”) y te doy su recomendación exacta.",
  iluminacion:
    "☀️ Guía de iluminación:\n\n• Luz indirecta brillante: cerca de una ventana luminosa sin sol directo fuerte (ideal para la mayoría de plantas de interior como anturios, monsteras, calatheas y orquídeas).\n• Semisombra o luz media: rincones luminosos sin sol directo (plantas como zamioculcas, aglaonemas o boas toleran mejor menos luz).\n• Sol directo: necesario para la mayoría de frutales, aromáticas y flores de exterior.\n\nEscribe el nombre de la planta que te interesa para ver la luz recomendada en su ficha.",
  ambiente:
    "🏡 Tipo de ambiente:\n\n• Evita ubicar plantas de interior junto a corrientes fuertes de aire o fuentes directas de calor.\n• Muchas plantas tropicales (helechos, calatheas, alocasias) agradecen una buena humedad ambiental y limpieza periódica de sus hojas con un paño húmedo.\n• Al llevar una planta nueva a casa, dale unos días para adaptarse a su nuevo espacio sin moverla constantemente.",
  sustrato:
    "🪴 Guía de sustrato:\n\n• Un buen sustrato debe retener la humedad justa y drenar bien para evitar que se pudran las raíces.\n• Según el tipo de planta se recomienda un sustrato específico (por ejemplo, sustrato aireado para plantas de interior, sustrato especial para orquídeas o mezclas con mayor drenaje para suculentas).\n• En Vivero Nativa contamos con sustratos preparados y abonos en nuestro catálogo; escríbenos por WhatsApp si deseas recomendación para tu planta.",
  general:
    "✨ Cuidados generales:\n\n• Revisa periódicamente el envés de las hojas para detectar a tiempo hojas secas o plagas.\n• Retira hojas secas o dañadas para que la planta concentre energía en nuevos brotes.\n• Limpia el polvo de las hojas para que aprovechen mejor la luz.\n• Si tienes dudas puntuales sobre una planta en casa, puedes consultarnos por WhatsApp y te orientamos.",
};

function findRelatedBlogPost(rawText: string): BlogPost | undefined {
  const q = normalize(rawText);
  return blogPosts.find((post) =>
    post.chatbotKeywords.some((kw) => q.includes(normalize(kw))),
  );
}

function blogLinkFor(post: BlogPost): ChatActionLink {
  return {
    label: `Leer guía: ${post.shortTitle}`,
    href: post.path,
    kind: "blog",
  };
}

function buildPlantCareResponse(plant: Plant): BotResponsePayload {
  const lines: string[] = [`🌱 Cuidados de ${plant.name}:`];
  if (plant.light) lines.push(`• Iluminación: ${plant.light}`);
  if (plant.watering) lines.push(`• Riego: ${plant.watering}`);
  if (plant.careTips.length > 0) {
    lines.push(`• Consejos:\n${plant.careTips.map((t) => `  - ${t}`).join("\n")}`);
  }

  if (!plant.light && !plant.watering && plant.careTips.length === 0) {
    lines.push(
      "Aún no tenemos la guía detallada cargada para este producto. Escríbenos por WhatsApp y nuestro equipo te orientará con gusto.",
    );
  }

  const relatedPost = findRelatedBlogPost(plant.name);

  return {
    text: lines.join("\n\n"),
    products: [plant],
    actionLinks: relatedPost ? [blogLinkFor(relatedPost)] : undefined,
    quickReplies: [
      { id: "care-more", label: "🌸 Ver más temas de cuidados", action: "care_menu" },
      BACK_TO_MENU,
    ],
    contextUpdate: {
      lastTopic: `cuidados de ${plant.name}`,
      lastPlantName: plant.name,
    },
  };
}

// ---------------------------------------------------------------------------
// Procesador de acciones (árbol de decisiones)
// ---------------------------------------------------------------------------

export function handleBotAction(
  action: string,
  payload: string | undefined,
  currentAdvisor: AdvisorAnswers,
  context: ConversationContext,
): BotResponsePayload {
  switch (action) {
    case "main_menu":
      return {
        text: "¿En qué más te puedo ayudar hoy?",
        quickReplies: MAIN_MENU_REPLIES,
        nextAdvisorAnswers: null,
        contextUpdate: { lastTopic: "inicio", advisorAnswers: undefined },
      };

    // --- B. Buscador por necesidades ---
    case "find_menu":
      return {
        text: "¿Qué tipo de planta estás buscando?",
        quickReplies: [...FIND_NEED_REPLIES, BACK_TO_MENU],
        nextAdvisorAnswers: null,
        contextUpdate: { lastTopic: "buscar plantas" },
      };

    case "need_select": {
      const [need, offsetStr] = (payload ?? "interior").split(":");
      const offset = Number(offsetStr) || 0;
      const { intro, plants, topic } = getPlantsByNeed(need);
      const slice = plants.slice(offset, offset + MAX_RECOMENDACIONES);
      const hasMore = offset + MAX_RECOMENDACIONES < plants.length;

      const quickReplies: QuickReply[] = [];
      if (hasMore) {
        quickReplies.push({
          id: `need-more-${need}-${offset}`,
          label: "➕ Ver más opciones",
          action: "need_select",
          payload: `${need}:${offset + MAX_RECOMENDACIONES}`,
        });
      }
      quickReplies.push(
        { id: "need-other", label: "🌿 Otra necesidad", action: "find_menu" },
        { id: "need-advisor", label: "🪴 Usar el asesor de plantas", action: "advisor_start" },
        BACK_TO_MENU,
      );

      return {
        text:
          offset === 0
            ? intro
            : `Aquí tienes más opciones de ${topic} de nuestro catálogo:`,
        products: slice,
        quickReplies,
        contextUpdate: { lastTopic: topic, advisorAnswers: undefined },
      };
    }

    // --- C. Asesor de plantas (4 pasos) ---
    case "advisor_start":
      return {
        text: "¡Genial! Te haré 4 preguntas rápidas para recomendarte plantas reales de nuestro catálogo.\n\n1/4 · ¿En qué espacio estará tu planta?",
        quickReplies: [
          { id: "adv-sp-int", label: "🛋️ Interior (sala, cuarto, oficina)", action: "advisor_space", payload: "interior" },
          { id: "adv-sp-ext", label: "🌳 Exterior (jardín o patio)", action: "advisor_space", payload: "exterior" },
          { id: "adv-sp-semi", label: "🌤️ Balcón o terraza techada", action: "advisor_space", payload: "semisombra" },
          BACK_TO_MENU,
        ],
        nextAdvisorAnswers: {},
        contextUpdate: { lastTopic: "asesor de plantas" },
      };

    case "advisor_space": {
      const space = payload as AdvisorSpace;
      const next: AdvisorAnswers = { ...currentAdvisor, space };
      return {
        text: "2/4 · ¿Cuánta luz solar recibe ese lugar?",
        quickReplies: [
          { id: "adv-lt-low", label: "🌥️ Poca luz o luz media", action: "advisor_light", payload: "poca" },
          { id: "adv-lt-ind", label: "🪟 Luz indirecta brillante", action: "advisor_light", payload: "indirecta" },
          { id: "adv-lt-sun", label: "☀️ Sol directo varias horas", action: "advisor_light", payload: "sol_directo" },
        ],
        nextAdvisorAnswers: next,
      };
    }

    case "advisor_light": {
      const light = payload as AdvisorLight;
      const next: AdvisorAnswers = { ...currentAdvisor, light };
      return {
        text: "3/4 · ¿Qué experiencia tienes cuidando plantas?",
        quickReplies: [
          { id: "adv-ex-beg", label: "🌱 Principiante (busco algo fácil)", action: "advisor_experience", payload: "principiante" },
          { id: "adv-ex-mid", label: "🌿 Experiencia intermedia", action: "advisor_experience", payload: "intermedia" },
          { id: "adv-ex-col", label: "✨ Busco plantas de colección", action: "advisor_experience", payload: "coleccion" },
        ],
        nextAdvisorAnswers: next,
      };
    }

    case "advisor_experience": {
      const experience = payload as AdvisorExperience;
      const next: AdvisorAnswers = { ...currentAdvisor, experience };
      return {
        text: "4/4 · ¿Con qué frecuencia puedes regarlas?",
        quickReplies: [
          { id: "adv-wt-low", label: "💧 Poco riego (espaciado)", action: "advisor_watering", payload: "poco" },
          { id: "adv-wt-mod", label: "💧💧 Moderado (1–2 veces/semana)", action: "advisor_watering", payload: "moderado" },
          { id: "adv-wt-hi", label: "💧💧💧 Frecuente (mantener humedad)", action: "advisor_watering", payload: "frecuente" },
        ],
        nextAdvisorAnswers: next,
      };
    }

    case "advisor_watering": {
      const watering = payload as AdvisorWatering;
      const completed: AdvisorAnswers = { ...currentAdvisor, watering };
      const { plants, explanation } = recommendFromAdvisor(completed);
      const nextCtx: ConversationContext = {
        lastTopic: "recomendación personalizada",
        advisorAnswers: completed,
      };

      const advisorLinks: ChatActionLink[] = [];
      if (completed.light === "poca") {
        const lowLightPost = blogPosts.find((p) => p.slug === "plantas-de-interior-para-poca-luz");
        if (lowLightPost) advisorLinks.push(blogLinkFor(lowLightPost));
      }
      advisorLinks.push({
        label: "Pedir asesoría por WhatsApp",
        href: buildContextualWhatsAppUrl(nextCtx),
        kind: "whatsapp",
        analyticsSource: "chatbot_advisor",
      });

      return {
        text: explanation,
        products: plants,
        actionLinks: advisorLinks,
        quickReplies: [
          { id: "adv-retry", label: "🔄 Hacer otra recomendación", action: "advisor_start" },
          BACK_TO_MENU,
        ],
        nextAdvisorAnswers: null,
        contextUpdate: nextCtx,
      };
    }

    // --- D. Guía de cuidados y Blog ---
    case "care_menu":
      return {
        text: "¿Sobre qué tema de cuidados te gustaría consultar?\n\nTambién puedes leer nuestras guías completas en el blog o escribir el nombre de una planta específica (por ejemplo, “Anturio” o “Monstera”).",
        quickReplies: CARE_MENU_REPLIES,
        nextAdvisorAnswers: null,
        contextUpdate: { lastTopic: "cuidados de plantas" },
      };

    case "blog_menu":
      return {
        text: "📖 Guías publicadas en nuestro Blog de cuidados:\n\nElige un artículo para leer la guía completa con fotos reales y plantas recomendadas:",
        actionLinks: [
          ...blogPosts.map(blogLinkFor),
          { label: "Ver todo el Blog de cuidados", href: "/blog", kind: "blog" },
        ],
        quickReplies: [
          { id: "blog-care", label: "🌸 Ver guía rápida de cuidados", action: "care_menu" },
          BACK_TO_MENU,
        ],
        nextAdvisorAnswers: null,
        contextUpdate: { lastTopic: "blog de cuidados" },
      };

    case "care_topic": {
      const topicKey = payload ?? "general";
      const guideText =
        CARE_GUIDES[topicKey] ??
        "Si necesitas orientación más específica para tu planta, te recomendamos escribirnos por WhatsApp para ayudarte mejor.";

      const careLinks: ChatActionLink[] = [];
      if (topicKey === "iluminacion") {
        const lowLightPost = blogPosts.find((p) => p.slug === "plantas-de-interior-para-poca-luz");
        if (lowLightPost) careLinks.push(blogLinkFor(lowLightPost));
      } else {
        careLinks.push({ label: "Explorar el Blog de cuidados", href: "/blog", kind: "blog" });
      }
      careLinks.push({
        label: "Consultar un caso puntual por WhatsApp",
        href: whatsappUrl(
          `Hola, Vivero Nativa. Tengo una consulta sobre cuidados (${topicKey}) para mis plantas.`,
        ),
        kind: "whatsapp",
        analyticsSource: "chatbot_care",
      });

      return {
        text: guideText,
        actionLinks: careLinks,
        quickReplies: CARE_MENU_REPLIES.filter((q) => q.payload !== topicKey),
        contextUpdate: { lastTopic: `cuidados (${topicKey})` },
      };
    }

    // --- E. Información comercial y contacto ---
    case "contact_menu":
      return {
        text: `¡Con gusto! Aquí tienes nuestros canales e información comercial de ${vivero.nombre}:\n\n• WhatsApp: ${vivero.telefonoVisible}\n• Horario: ${vivero.horario.texto}\n• Ubicación: ${vivero.direccion.textoCompleto}\n\n¿Qué información te gustaría revisar?`,
        actionLinks: [
          {
            label: `Escribir por WhatsApp (${vivero.telefonoVisible})`,
            href: buildContextualWhatsAppUrl(context),
            kind: "whatsapp",
            analyticsSource: "chatbot_contact",
          },
          {
            label: "Abrir ubicación en Google Maps",
            href: mapsUrl,
            kind: "maps",
          },
        ],
        quickReplies: COMMERCIAL_MENU_REPLIES,
        nextAdvisorAnswers: null,
        contextUpdate: { lastTopic: "contacto y vivero" },
      };

    case "info_hours":
      return {
        text: `🕒 Horario de atención:\n\nAtendemos de ${vivero.horario.texto}, incluyendo sábados y domingos.`,
        quickReplies: COMMERCIAL_MENU_REPLIES.filter((q) => q.action !== "info_hours"),
        contextUpdate: { lastTopic: "horarios de atención" },
      };

    case "info_location":
      return {
        text: `📍 Ubicación de ${vivero.nombre}:\n\n${vivero.direccion.textoCompleto}, ${vivero.direccion.ciudad}.\n\nPuedes abrir la ruta directa en Google Maps o escribirnos por WhatsApp antes de tu visita.`,
        actionLinks: [
          {
            label: "Ver en Google Maps",
            href: mapsUrl,
            kind: "maps",
          },
          {
            label: "Consultar antes de visitar",
            href: whatsappUrl(
              "Hola, Vivero Nativa. Quisiera consultar cómo llegar al vivero en Lurín y la disponibilidad de plantas.",
            ),
            kind: "whatsapp",
            analyticsSource: "chatbot_location",
          },
        ],
        quickReplies: COMMERCIAL_MENU_REPLIES.filter((q) => q.action !== "info_location"),
        contextUpdate: { lastTopic: "ubicación en Lurín" },
      };

    case "info_shipping":
      return {
        text: `🚚 Envíos:\n\n${vivero.textos.envios}\n\nEl costo de envío, la agencia y la coordinación de entrega se confirman directamente por WhatsApp según tu ciudad o distrito y los productos de tu pedido.`,
        actionLinks: [
          {
            label: "Cotizar envío por WhatsApp",
            href: whatsappUrl(
              "Hola, Vivero Nativa. Quisiera consultar sobre envíos y disponibilidad para mi pedido.",
            ),
            kind: "whatsapp",
            analyticsSource: "chatbot_shipping",
          },
        ],
        quickReplies: [
          { id: "ship-order", label: "🛒 Cómo realizar un pedido", action: "info_order" },
          { id: "ship-find", label: "🌿 Ver plantas del catálogo", action: "find_menu" },
          BACK_TO_MENU,
        ],
        nextAdvisorAnswers: null,
        contextUpdate: { lastTopic: "envíos" },
      };

    case "info_order":
      return {
        text: `🛒 ¿Cómo realizar un pedido?\n\n1. Explora el catálogo o pídemelo aquí mismo y abre la ficha de la planta que te guste.\n2. Agrega tus productos al carrito y pulsa “Enviar pedido por WhatsApp”, o escríbenos directo al ${vivero.telefonoVisible}.\n3. Te confirmamos disponibilidad, tamaños y coordinación de envío por WhatsApp.\n\nTen en cuenta: ${vivero.textos.notaPrecio}`,
        actionLinks: [
          {
            label: "Hacer un pedido por WhatsApp",
            href: buildContextualWhatsAppUrl({ lastTopic: "realizar un pedido" }),
            kind: "whatsapp",
            analyticsSource: "chatbot_order",
          },
        ],
        quickReplies: [
          { id: "ord-find", label: "🌿 Buscar plantas", action: "find_menu" },
          { id: "ord-ship", label: "🚚 Consultar sobre envíos", action: "info_shipping" },
          BACK_TO_MENU,
        ],
        contextUpdate: { lastTopic: "cómo realizar un pedido" },
      };

    case "info_whatsapp":
      return {
        text: `💬 Puedes continuar tu consulta directamente con nuestro equipo por WhatsApp al ${vivero.telefonoVisible}. El botón de abajo incluirá el contexto de tu consulta.`,
        actionLinks: [
          {
            label: "Continuar por WhatsApp",
            href: buildContextualWhatsAppUrl(context),
            kind: "whatsapp",
            analyticsSource: "chatbot_direct_whatsapp",
          },
        ],
        quickReplies: [BACK_TO_MENU],
      };

    case "plant_care":
      return handlePlantCareBySlug(payload ?? "");

    default:
      return {
        text: "No pude identificar esa opción. Aquí tienes el menú principal para ayudarte mejor:",
        quickReplies: MAIN_MENU_REPLIES,
      };
  }
}

// ---------------------------------------------------------------------------
// Procesador de texto libre (intenciones + búsqueda en catálogo real)
// ---------------------------------------------------------------------------

export function handleUserText(
  rawText: string,
  currentAdvisor: AdvisorAnswers,
  context: ConversationContext,
): BotResponsePayload {
  const text = normalize(rawText).trim();

  // Saludos
  if (/^(hola|buenas|buen dia|buenos dias|buenas tardes|buenas noches|hey|hi)\b/.test(text) && text.length < 32) {
    return {
      text: "¡Hola! 🌿 ¿Cómo puedo ayudarte hoy? Puedes elegir una opción o escribir el nombre de la planta que buscas.",
      quickReplies: MAIN_MENU_REPLIES,
    };
  }

  // Agradecimientos / despedidas
  if (/^(gracias|muchas gracias|mil gracias|genial|perfecto|listo|chau|adios)\b/.test(text) && text.length < 36) {
    return {
      text: "¡Con mucho gusto! 🌱 Si necesitas otra recomendación o quieres coordinar tu pedido, aquí estaré o puedes escribirnos directo por WhatsApp.",
      actionLinks: [
        {
          label: "Hablar por WhatsApp",
          href: buildContextualWhatsAppUrl(context),
          kind: "whatsapp",
          analyticsSource: "chatbot_thanks",
        },
      ],
      quickReplies: MAIN_MENU_REPLIES,
    };
  }

  // Consulta por el blog o guías de cuidados
  if (/\b(blog|articulo|articulos|guia|guias)\b/.test(text) && !/ubicacion|envio/.test(text)) {
    const matchedPost = findRelatedBlogPost(rawText);
    if (matchedPost) {
      const postPlants = matchedPost.productSlugs
        .map((s) => PRODUCTOS_CATALOGO.find((p) => p.slug === s))
        .filter((p): p is Plant => p !== undefined)
        .slice(0, MAX_RECOMENDACIONES);
      return {
        text: `📖 Tenemos una guía completa sobre esto: "${matchedPost.title}".\n\n${matchedPost.excerpt}`,
        products: postPlants,
        actionLinks: [blogLinkFor(matchedPost)],
        quickReplies: [
          { id: "blog-all", label: "📖 Ver todo el blog", action: "blog_menu" },
          BACK_TO_MENU,
        ],
        contextUpdate: { lastTopic: matchedPost.shortTitle },
      };
    }
    return handleBotAction("blog_menu", undefined, currentAdvisor, context);
  }

  // Pregunta por poca luz u hojas amarillas -> conectar con artículo del blog + plantas reales
  const relatedBlogFromText = findRelatedBlogPost(rawText);
  if (relatedBlogFromText && /poca luz|sin ventana|oscuro|hojas amarillas|no florece/.test(text)) {
    const postPlants = relatedBlogFromText.productSlugs
      .map((s) => PRODUCTOS_CATALOGO.find((p) => p.slug === s))
      .filter((p): p is Plant => p !== undefined)
      .slice(0, MAX_RECOMENDACIONES);
    return {
      text: `📖 Justo preparamos una guía sobre eso: "${relatedBlogFromText.title}".\n\n${relatedBlogFromText.keyTakeaways.map((k) => `• ${k}`).join("\n")}`,
      products: postPlants,
      actionLinks: [
        blogLinkFor(relatedBlogFromText),
        {
          label: "Consultar por WhatsApp",
          href: whatsappUrl(relatedBlogFromText.whatsappMessage),
          kind: "whatsapp",
          analyticsSource: "chatbot_blog_match",
        },
      ],
      quickReplies: [
        { id: "blog-advisor", label: "🪴 Usar el asesor de plantas", action: "advisor_start" },
        BACK_TO_MENU,
      ],
      contextUpdate: { lastTopic: relatedBlogFromText.shortTitle },
    };
  }

  // Pregunta por cuidados de una planta específica del catálogo
  const isCareQuestion = /cuidado|cuidar|riego|regar|luz|sol|sombra|sustrato|abono|hoja/.test(text);
  const catalogMatches = searchCatalog(rawText);

  if (isCareQuestion && catalogMatches.length > 0 && !catalogMatches[0].esProducto) {
    return buildPlantCareResponse(catalogMatches[0]);
  }

  // Intenciones comerciales directas
  if (/horario|hora|abren|cierran|abierto|domingo|sabado/.test(text)) {
    return handleBotAction("info_hours", undefined, currentAdvisor, context);
  }
  if (/ubicacion|direccion|donde quedan|donde estan|lurin|mapa|llegar|visitar/.test(text)) {
    return handleBotAction("info_location", undefined, currentAdvisor, context);
  }
  if (/envio|envios|provincia|delivery|reparto|despacho|mandan|llevan/.test(text)) {
    return handleBotAction("info_shipping", undefined, currentAdvisor, context);
  }
  if (/como compro|como comprar|como pido|como pedir|realizar un pedido|hacer pedido|pagar|pago/.test(text)) {
    return handleBotAction("info_order", undefined, currentAdvisor, context);
  }
  if (/whatsapp|telefono|numero|celular|llamar|hablar con|asesor humano|contacto/.test(text)) {
    return handleBotAction("contact_menu", undefined, currentAdvisor, context);
  }

  // Intenciones de asesor / recomendación
  if (/recomiend|asesor|ayudame a elegir|que planta me conviene|cuestionario/.test(text)) {
    return handleBotAction("advisor_start", undefined, currentAdvisor, context);
  }

  // Temas de cuidados generales
  if (isCareQuestion && catalogMatches.length === 0) {
    if (/riego|regar|agua/.test(text)) return handleBotAction("care_topic", "riego", currentAdvisor, context);
    if (/luz|sol|sombra/.test(text)) return handleBotAction("care_topic", "iluminacion", currentAdvisor, context);
    if (/sustrato|tierra|abono/.test(text)) return handleBotAction("care_topic", "sustrato", currentAdvisor, context);
    if (/ambiente|humedad|viento/.test(text)) return handleBotAction("care_topic", "ambiente", currentAdvisor, context);
    return handleBotAction("care_menu", undefined, currentAdvisor, context);
  }

  // Si hubo coincidencias directas en el catálogo real (plantas, macetas, sustratos, etc.)
  if (catalogMatches.length > 0) {
    const first = catalogMatches[0];
    const hasOnlyOne = catalogMatches.length === 1;
    const summary = hasOnlyOne
      ? `Encontré ${first.name} en nuestro catálogo (${formatPriceLabel(first.prices)}). ${first.description}`
      : `Encontré estas opciones relacionadas en nuestro catálogo:`;

    const relatedPost = relatedBlogFromText ?? findRelatedBlogPost(first.name);

    return {
      text: summary,
      products: catalogMatches,
      actionLinks: relatedPost ? [blogLinkFor(relatedPost)] : undefined,
      quickReplies: [
        { id: "srch-care", label: `🌸 Ver cuidados de ${first.name}`, action: "plant_care", payload: first.slug },
        { id: "srch-find", label: "🌿 Explorar por necesidad", action: "find_menu" },
        BACK_TO_MENU,
      ].filter((q) => !(q.action === "plant_care" && first.esProducto)),
      contextUpdate: {
        lastTopic: `búsqueda "${rawText.trim()}"`,
        lastPlantName: first.name,
      },
    };
  }

  // Intenciones de necesidad por categoría
  if (/interior|sala|cuarto|dormitorio|oficina|departamento|escritorio/.test(text)) {
    return handleBotAction("need_select", "interior", currentAdvisor, context);
  }
  if (/exterior|jardin|patio|terraza|balcon|sol/.test(text)) {
    return handleBotAction("need_select", "exterior", currentAdvisor, context);
  }
  if (/flor|flores|flore/.test(text)) {
    return handleBotAction("need_select", "flores", currentAdvisor, context);
  }
  if (/facil|faciles|principiante|poco cuidado|resistente/.test(text)) {
    return handleBotAction("need_select", "faciles", currentAdvisor, context);
  }
  if (/regal|obsequi|cumpleanos|empresa|corporativ/.test(text)) {
    return handleBotAction("need_select", "regalo", currentAdvisor, context);
  }

  // Fallback honesto (sin inventar datos)
  const fallbackContext: ConversationContext = {
    lastTopic: rawText.trim(),
  };
  return {
    text: "No encontré una coincidencia exacta en el catálogo para esa consulta, pero puedo ayudarte desde las opciones de abajo o conectarte directamente con el equipo de Vivero Nativa por WhatsApp.",
    actionLinks: [
      {
        label: "Consultar directamente por WhatsApp",
        href: buildContextualWhatsAppUrl(fallbackContext),
        kind: "whatsapp",
        analyticsSource: "chatbot_fallback",
      },
    ],
    quickReplies: MAIN_MENU_REPLIES,
    contextUpdate: fallbackContext,
  };
}

export function handlePlantCareBySlug(slug: string): BotResponsePayload {
  const plant = PRODUCTOS_CATALOGO.find((p) => p.slug === slug);
  if (!plant) {
    return {
      text: "No encontré la ficha de esa planta. Puedes escribirnos por WhatsApp para ayudarte con sus cuidados.",
      quickReplies: [BACK_TO_MENU],
    };
  }
  return buildPlantCareResponse(plant);
}
