import { useMemo } from "react";
import { Link } from "react-router-dom";
import PlantCard from "../components/plant/PlantCard";
import { MapPinIcon, WhatsAppIcon } from "../components/ui/icons";
import { mapsUrl, vivero, whatsappUrl } from "../config/vivero";
import { paginasSeo, type PaginaSeo } from "../data/paginasSeo";
import { usePageSeo } from "../hooks/usePageSeo";
import { analytics } from "../lib/analytics";
import { findPlant } from "../lib/catalogo";
import { SECTION_IDS } from "../lib/scroll";
import { landingSeo } from "../lib/seo";

// Plantilla para las páginas de SEO local y servicios:
//   /vivero-en-lurin
//   /plantas-con-envio-a-provincia
//   /regalos-corporativos-con-plantas
function SeoLandingPage({ page }: { page: PaginaSeo }) {
  const seo = useMemo(() => landingSeo(page), [page]);
  usePageSeo(seo);

  const featuredPlants = useMemo(
    () => page.plantSlugs.map((slug) => findPlant(slug)).filter((plant) => plant !== undefined),
    [page.plantSlugs],
  );

  const otherPages = useMemo(
    () => paginasSeo.filter((other) => other.slug !== page.slug),
    [page.slug],
  );

  return (
    <div className="px-4 py-10 sm:px-6 sm:py-14">
      <div className="mx-auto max-w-6xl space-y-14 sm:space-y-16">
        <div>
          <nav aria-label="Migas de pan" className="text-sm text-gray-600">
            <Link
              to="/"
              className="font-medium text-bosque underline-offset-4 transition-colors hover:text-hoja hover:underline"
            >
              Inicio
            </Link>
            <span className="mx-2 text-gray-400" aria-hidden="true">
              /
            </span>
            <span>{page.navLabel}</span>
          </nav>

          {/* Encabezado principal */}
          <section className="mt-5 overflow-hidden rounded-3xl bg-bosque text-crema sm:rounded-[32px] lg:grid lg:grid-cols-[1.2fr_0.9fr]">
            <div className="flex flex-col justify-center px-6 py-10 sm:px-10 sm:py-14 lg:px-12">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-salvia sm:text-[13px]">
                {page.eyebrow}
              </p>
              <h1 className="font-display mt-3 text-3xl font-medium leading-[1.06] tracking-tight sm:text-5xl">
                {page.h1}
              </h1>
              <p className="mt-5 max-w-xl text-[15px] leading-7 text-crema/85 sm:text-base">
                {page.intro}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={whatsappUrl(page.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => analytics.whatsappClick(page.analyticsSource)}
                  className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full bg-crema px-6 font-semibold text-bosque transition hover:-translate-y-0.5 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                >
                  <WhatsAppIcon className="h-5 w-5" />
                  {page.whatsappCta}
                </a>

                {page.showMapsCta ? (
                  <a
                    href={mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-crema/30 px-6 font-semibold text-crema transition hover:bg-crema/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                  >
                    <MapPinIcon className="h-5 w-5" />
                    Cómo llegar en Maps
                  </a>
                ) : (
                  <Link
                    to={`/#${SECTION_IDS.catalogo}`}
                    className="inline-flex min-h-12 items-center justify-center rounded-full border border-crema/30 px-6 font-semibold text-crema transition hover:bg-crema/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                  >
                    Ver catálogo
                  </Link>
                )}
              </div>

              {page.showMapsCta && (
                <p className="mt-6 text-sm text-crema/75">
                  {vivero.direccion.textoCompleto} · {vivero.horario.texto}
                </p>
              )}
            </div>

            <div className="relative h-72 bg-estudio sm:h-96 lg:h-auto">
              <img
                src={page.heroImage}
                alt={page.heroImageAlt}
                width={1200}
                height={1200}
                fetchPriority="high"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
          </section>
        </div>

        {/* Beneficios / puntos clave */}
        <section aria-labelledby="highlights-title">
          <h2
            id="highlights-title"
            className="font-display text-2xl font-medium tracking-tight text-bosque sm:text-4xl"
          >
            {page.highlightsTitle}
          </h2>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {page.highlights.map((item) => (
              <article
                key={item.title}
                className="rounded-3xl border border-green-900/10 bg-white p-6 shadow-sm"
              >
                <h3 className="font-display text-xl font-medium text-bosque">{item.title}</h3>
                <p className="mt-2.5 text-[15px] leading-7 text-gray-600">{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Paso a paso */}
        <section
          aria-labelledby="steps-title"
          className="rounded-3xl border border-green-900/10 bg-lino p-6 sm:p-10"
        >
          <h2
            id="steps-title"
            className="font-display text-2xl font-medium tracking-tight text-bosque sm:text-3xl"
          >
            {page.stepsTitle}
          </h2>
          <ol className="mt-6 grid gap-6 md:grid-cols-3">
            {page.steps.map((step, idx) => (
              <li key={step.title} className="flex flex-col">
                <span className="font-display inline-flex h-10 w-10 items-center justify-center rounded-full bg-bosque text-base font-medium text-crema">
                  {idx + 1}
                </span>
                <h3 className="mt-4 font-semibold text-bosque">{step.title}</h3>
                <p className="mt-1.5 text-[15px] leading-6 text-gray-600">{step.description}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Plantas recomendadas */}
        {featuredPlants.length > 0 && (
          <section aria-labelledby="plants-title">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2
                  id="plants-title"
                  className="font-display text-2xl font-medium tracking-tight text-bosque sm:text-4xl"
                >
                  {page.plantsTitle}
                </h2>
                <p className="mt-2 text-[15px] text-gray-600">{page.plantsSubtitle}</p>
              </div>
              <Link
                to={`/#${SECTION_IDS.catalogo}`}
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-bosque px-5 text-sm font-semibold text-bosque transition hover:bg-bosque hover:text-crema"
              >
                Ver todo el catálogo
                <span aria-hidden="true">→</span>
              </Link>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
              {featuredPlants.map((plant) => (
                <PlantCard key={plant.slug} plant={plant} />
              ))}
            </div>
          </section>
        )}

        {/* Preguntas frecuentes */}
        <section aria-labelledby="faq-title">
          <h2
            id="faq-title"
            className="font-display text-2xl font-medium tracking-tight text-bosque sm:text-4xl"
          >
            Preguntas frecuentes
          </h2>
          <dl className="mt-6 grid gap-4 md:grid-cols-2">
            {page.faqs.map((faq) => (
              <div
                key={faq.question}
                className="rounded-2xl border border-green-900/10 bg-white p-5 sm:p-6"
              >
                <dt className="font-semibold text-bosque">{faq.question}</dt>
                <dd className="mt-2 text-[15px] leading-6 text-gray-600">{faq.answer}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Enlaces relacionados */}
        <section
          aria-label="Más servicios de Vivero Nativa"
          className="flex flex-col items-start justify-between gap-4 rounded-3xl border border-green-900/10 bg-white p-6 sm:flex-row sm:items-center sm:p-8"
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-green-700">
              También te puede interesar
            </p>
            <div className="mt-3 flex flex-wrap gap-3">
              {otherPages.map((other) => (
                <Link
                  key={other.slug}
                  to={other.path}
                  className="inline-flex min-h-10 items-center rounded-full bg-arena px-4 text-sm font-semibold text-bosque transition hover:bg-arena-oscura"
                >
                  {other.navLabel}
                </Link>
              ))}
              <Link
                to={`/#${SECTION_IDS.catalogo}`}
                className="inline-flex min-h-10 items-center rounded-full bg-arena px-4 text-sm font-semibold text-bosque transition hover:bg-arena-oscura"
              >
                Catálogo completo
              </Link>
            </div>
          </div>

          <a
            href={whatsappUrl(page.whatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => analytics.whatsappClick(`${page.analyticsSource}_bottom`)}
            className="inline-flex min-h-12 shrink-0 items-center gap-2.5 rounded-full bg-bosque px-6 font-semibold text-crema transition hover:-translate-y-0.5 hover:bg-hoja"
          >
            <WhatsAppIcon className="h-5 w-5" />
            {page.whatsappCta}
          </a>
        </section>
      </div>
    </div>
  );
}

export default SeoLandingPage;
