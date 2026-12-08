// Datos SEO de cada página (título, descripción, imagen y datos estructurados).
// Se usan en dos sitios:
//  - Al compilar (vite.config.ts): se escriben en el HTML de cada página para Google.
//  - En el navegador (usePageSeo): se actualizan al navegar sin recargar.
//
// Para cambiar el título o la descripción de la portada en Google: homeSeo().
// Para cambiar el formato del título de las plantas: productSeo().

import { mapsUrl, redesSociales, vivero as datosVivero } from "../config/vivero.ts";
import { blogPosts, type BlogPost } from "../data/blog.ts";
import { paginasSeo, type PaginaSeo } from "../data/paginasSeo.ts";
import type { Plant } from "../types/plant.ts";
import { catalogo } from "./catalogo.ts";

export const SITE_URL = datosVivero.dominio;
export const SITE_NAME = datosVivero.nombre;

const SHARE_IMAGE = `${SITE_URL}/marca/compartir.jpg`;
const LOGO = `${SITE_URL}/marca/logo-cuadrado.png`;

// Etiqueta "keywords" de la portada. Google ya no la usa para posicionar (Bing un
// poco); lo que cuenta es el título, la descripción y el texto visible de la página.
export const HOME_KEYWORDS = [
  "Vivero Nativa",
  "Vivero Nativa Lurín",
  "vivero en Lurín",
  "vivero en Lima",
  "venta de plantas en Lima",
  "plantas de interior",
  "plantas con envío a provincia",
  "regalos corporativos con plantas",
].join(", ");

export interface PageSeo {
  path: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  type: "website" | "product" | "article";
  noindex?: boolean;
  jsonLd: Record<string, unknown>[];
}

const absolute = (path: string) => `${SITE_URL}${path}`;

// Corta un texto a `max` caracteres sin partir palabras.
function truncate(text: string, max = 160): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[,.;:]$/, "")}…`;
}

function priceText(prices: number[]): string {
  if (prices.length === 0) return "";
  if (prices.length === 1) return ` a S/ ${prices[0]}`;
  return ` desde S/ ${prices[0]}`;
}

const viveroId = `${SITE_URL}/#vivero`;

const viveroSchema = {
  "@type": "GardenStore",
  "@id": viveroId,
  name: SITE_NAME,
  alternateName: datosVivero.seo.nombresAlternativos,
  description: datosVivero.seo.descripcionNegocio,
  url: `${SITE_URL}/`,
  hasMap: mapsUrl,
  logo: LOGO,
  image: SHARE_IMAGE,
  telephone: `+${datosVivero.whatsapp}`,
  address: {
    "@type": "PostalAddress",
    streetAddress: datosVivero.direccion.calle,
    addressLocality: datosVivero.direccion.distrito,
    addressRegion: datosVivero.direccion.ciudad,
    postalCode: datosVivero.direccion.codigoPostal,
    addressCountry: datosVivero.direccion.pais,
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    opens: datosVivero.horario.abre,
    closes: datosVivero.horario.cierra,
  },
  areaServed: { "@type": "Country", name: "Perú" },
  sameAs: redesSociales.map((red) => red.url),
};

export function homeSeo(): PageSeo {
  return {
    path: "/",
    title: datosVivero.seo.titulo,
    description: datosVivero.seo.descripcion,
    image: SHARE_IMAGE,
    imageAlt: "Plantas de interior de Vivero Nativa",
    type: "website",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "WebSite",
        name: SITE_NAME,
        url: `${SITE_URL}/`,
        inLanguage: "es-PE",
        publisher: { "@id": viveroId },
      },
      { "@context": "https://schema.org", ...viveroSchema },
    ],
  };
}

export function productSeo(plant: Plant): PageSeo {
  const url = absolute(`/producto/${plant.slug}`);
  const images = plant.images.map(absolute);

  const offers =
    plant.prices.length === 0
      ? undefined
      : plant.prices.length === 1
        ? {
            "@type": "Offer",
            url,
            price: plant.prices[0],
            priceCurrency: "PEN",
            availability: "https://schema.org/InStock",
            seller: { "@id": viveroId },
          }
        : {
            "@type": "AggregateOffer",
            url,
            lowPrice: plant.prices[0],
            highPrice: plant.prices[plant.prices.length - 1],
            offerCount: plant.prices.length,
            priceCurrency: "PEN",
            availability: "https://schema.org/InStock",
            seller: { "@id": viveroId },
          };

  // Formato SEO local: "Anturio Rojo en Lima | Vivero Nativa" (si supera 60 caracteres,
  // cae a "<Nombre> | Vivero Nativa" para que Google no lo corte).
  const { distrito, ciudad } = datosVivero.direccion;
  const title =
    [`${plant.name} en ${ciudad} | ${SITE_NAME}`, `${plant.name} | ${SITE_NAME}`].find(
      (option) => option.length <= 60,
    ) ?? `${plant.name} | ${SITE_NAME}`;

  return {
    path: `/producto/${plant.slug}`,
    title,
    description: truncate(
      `${plant.name}${priceText(plant.prices)} en ${SITE_NAME}, ${distrito} (${ciudad}). Envío a todo el Perú. ${plant.description}`,
    ),
    image: images[0] ?? SHARE_IMAGE,
    imageAlt: plant.name,
    type: "product",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Product",
        name: plant.name,
        description: plant.description || undefined,
        image: images.length > 0 ? images : [SHARE_IMAGE],
        url,
        category: plant.category,
        brand: { "@type": "Brand", name: SITE_NAME },
        offers,
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Inicio", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: plant.name, item: url },
        ],
      },
    ],
  };
}

export function landingSeo(page: PaginaSeo): PageSeo {
  const url = absolute(page.path);
  const image = absolute(page.heroImage);

  const jsonLd: Record<string, unknown>[] = [
    page.serviceType
      ? {
          "@context": "https://schema.org",
          "@type": "Service",
          name: page.h1,
          serviceType: page.serviceType,
          description: page.seoDescription,
          url,
          provider: { "@id": viveroId },
          areaServed: { "@type": "Country", name: "Perú" },
        }
      : { "@context": "https://schema.org", ...viveroSchema },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Inicio", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: page.navLabel, item: url },
      ],
    },
  ];

  if (page.faqs.length > 0) {
    jsonLd.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: page.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    });
  }

  return {
    path: page.path,
    title: page.seoTitle,
    description: truncate(page.seoDescription),
    image,
    imageAlt: page.heroImageAlt,
    type: "website",
    jsonLd,
  };
}

export function blogListSeo(): PageSeo {
  const url = absolute("/blog");
  const cover = blogPosts[0] ? absolute(blogPosts[0].coverImage) : SHARE_IMAGE;

  return {
    path: "/blog",
    title: `Blog de cuidados de plantas | ${SITE_NAME}`,
    description: truncate(
      `Guías prácticas de cuidado de plantas de interior y exterior por ${SITE_NAME} (Lurín, Lima): cómo cuidar un anturio, plantas para poca luz, riego, sustratos y más.`,
    ),
    image: cover,
    imageAlt: `Blog de cuidados de plantas de ${SITE_NAME}`,
    type: "website",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Blog",
        name: `Blog de cuidados | ${SITE_NAME}`,
        description: `Guías prácticas de cuidado de plantas de ${SITE_NAME}.`,
        url,
        inLanguage: "es-PE",
        publisher: { "@id": viveroId },
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Inicio", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Blog de cuidados", item: url },
        ],
      },
    ],
  };
}

export function blogPostSeo(post: BlogPost): PageSeo {
  const url = absolute(post.path);
  const image = absolute(post.coverImage);

  const jsonLd: Record<string, unknown>[] = [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: post.title,
      description: post.seoDescription,
      image: [image],
      url,
      datePublished: post.publishedAt,
      dateModified: post.publishedAt,
      inLanguage: "es-PE",
      author: { "@type": "Organization", name: SITE_NAME, url: `${SITE_URL}/` },
      publisher: { "@id": viveroId },
      mainEntityOfPage: { "@type": "WebPage", "@id": url },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Inicio", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "Blog de cuidados", item: absolute("/blog") },
        { "@type": "ListItem", position: 3, name: post.shortTitle, item: url },
      ],
    },
  ];

  if (post.faqs.length > 0) {
    jsonLd.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: post.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    });
  }

  return {
    path: post.path,
    title: post.seoTitle,
    description: truncate(post.seoDescription),
    image,
    imageAlt: post.coverAlt,
    type: "article",
    jsonLd,
  };
}

export function notFoundSeo(): PageSeo {
  return {
    ...homeSeo(),
    path: "/404",
    title: `Página no encontrada | ${SITE_NAME}`,
    noindex: true,
    jsonLd: [],
  };
}

export function creditsSeo(): PageSeo {
  return {
    ...homeSeo(),
    path: "/creditos",
    title: `Créditos de fotos | ${SITE_NAME}`,
    description: "Autores y licencias de las fotografías de plantas usadas en este sitio.",
    noindex: true,
    jsonLd: [],
  };
}

// ---------- Solo para el HTML que se genera al compilar ----------

const escapeHtml = (text: string) =>
  text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

// JSON seguro dentro de <script> (evita que "</script>" cierre la etiqueta).
const safeJson = (data: unknown) => JSON.stringify(data).replace(/</g, "\\u003c");

export function renderHead(seo: PageSeo): string {
  const url = absolute(seo.path === "/" ? "/" : seo.path);
  const lines = [
    `<title>${escapeHtml(seo.title)}</title>`,
    `<meta name="description" content="${escapeHtml(seo.description)}" />`,
    seo.path === "/" ? `<meta name="keywords" content="${escapeHtml(HOME_KEYWORDS)}" />` : "",
    `<meta name="robots" content="${seo.noindex ? "noindex" : "index, follow, max-image-preview:large"}" />`,
    seo.noindex ? "" : `<link rel="canonical" href="${url}" />`,
    `<meta property="og:site_name" content="${SITE_NAME}" />`,
    `<meta property="og:locale" content="es_PE" />`,
    `<meta property="og:type" content="${seo.type}" />`,
    `<meta property="og:title" content="${escapeHtml(seo.title)}" />`,
    `<meta property="og:description" content="${escapeHtml(seo.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${seo.image}" />`,
    `<meta property="og:image:alt" content="${escapeHtml(seo.imageAlt)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    ...seo.jsonLd.map((data) => `<script type="application/ld+json">${safeJson(data)}</script>`),
  ];
  return lines.filter(Boolean).join("\n    ");
}

// Mapa del sitio. Las plantas nuevas y páginas SEO se añaden solas.
export function renderSitemap(lastmod: string): string {
  const pages = [
    { loc: `${SITE_URL}/`, images: [SHARE_IMAGE] },
    {
      loc: absolute("/blog"),
      images: blogPosts[0] ? [absolute(blogPosts[0].coverImage)] : [SHARE_IMAGE],
    },
    ...blogPosts.map((post) => ({
      loc: absolute(post.path),
      images: [
        absolute(post.coverImage),
        ...post.sections.filter((s) => s.image).map((s) => absolute(s.image!)),
      ],
    })),
    ...paginasSeo.map((page) => ({
      loc: absolute(page.path),
      images: [absolute(page.heroImage)],
    })),
    ...catalogo.map((plant) => ({
      loc: absolute(`/producto/${plant.slug}`),
      images: plant.images.map(absolute),
    })),
  ];

  const urls = pages
    .map((page) => {
      const imageLines = page.images
        .map((img) => `    <image:image><image:loc>${img}</image:loc></image:image>`)
        .join("\n");
      return [
        "  <url>",
        `    <loc>${page.loc}</loc>`,
        `    <lastmod>${lastmod}</lastmod>`,
        imageLines,
        "  </url>",
      ]
        .filter(Boolean)
        .join("\n");
    })
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls}
</urlset>
`;
}
