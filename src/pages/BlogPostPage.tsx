import { useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import PlantCard from "../components/plant/PlantCard";
import { ArrowRightIcon, LeafIcon, WhatsAppIcon } from "../components/ui/icons";
import { whatsappUrl } from "../config/vivero";
import { blogPosts, findBlogPost } from "../data/blog";
import { usePageSeo } from "../hooks/usePageSeo";
import { analytics } from "../lib/analytics";
import { findPlant } from "../lib/catalogo";
import { formatPriceLabel } from "../lib/formato";
import { SECTION_IDS } from "../lib/scroll";
import { blogPostSeo, notFoundSeo } from "../lib/seo";

// Página individual de un artículo del blog: /blog/<slug>
function BlogPostPage() {
  const { slug } = useParams<{ slug: string }>();
  const post = findBlogPost(slug);

  const seo = useMemo(() => (post ? blogPostSeo(post) : notFoundSeo()), [post]);
  usePageSeo(seo);

  const featuredPlants = useMemo(
    () =>
      (post?.productSlugs ?? [])
        .map((productSlug) => findPlant(productSlug))
        .filter((plant) => plant !== undefined),
    [post],
  );

  const relatedSupplies = useMemo(
    () =>
      (post?.relatedSupplySlugs ?? [])
        .map((supplySlug) => findPlant(supplySlug))
        .filter((item) => item !== undefined),
    [post],
  );

  const otherPosts = useMemo(
    () => blogPosts.filter((other) => other.slug !== post?.slug),
    [post],
  );

  if (!post) {
    return (
      <section className="flex min-h-[60vh] flex-col items-center justify-center px-6 text-center">
        <h1 className="font-display text-2xl font-medium text-bosque">Artículo no encontrado</h1>
        <p className="mt-3 text-gray-600">No encontramos la guía de cuidados que buscas.</p>
        <Link to="/blog" className="mt-6 font-semibold text-hoja underline underline-offset-4">
          Ver todos los artículos del blog
        </Link>
      </section>
    );
  }

  return (
    <div className="px-4 py-10 sm:px-6 sm:py-14">
      <article className="mx-auto max-w-5xl space-y-12 sm:space-y-14">
        {/* Migas de pan y encabezado */}
        <header>
          <nav aria-label="Migas de pan" className="flex flex-wrap items-center gap-y-1 text-sm text-gray-600">
            <Link
              to="/"
              className="font-medium text-bosque underline-offset-4 transition-colors hover:text-hoja hover:underline"
            >
              Inicio
            </Link>
            <span className="mx-2 text-gray-400" aria-hidden="true">
              /
            </span>
            <Link
              to="/blog"
              className="font-medium text-bosque underline-offset-4 transition-colors hover:text-hoja hover:underline"
            >
              Blog de cuidados
            </Link>
            <span className="mx-2 text-gray-400" aria-hidden="true">
              /
            </span>
            <span className="text-gray-700">{post.shortTitle}</span>
          </nav>

          <div className="mt-5 overflow-hidden rounded-3xl bg-bosque text-crema sm:rounded-[32px] lg:grid lg:grid-cols-[1.2fr_0.9fr]">
            <div className="flex flex-col justify-center px-6 py-9 sm:px-10 sm:py-12">
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-salvia">
                <span>{post.category}</span>
                <span aria-hidden="true">·</span>
                <span>{post.readTime}</span>
              </div>

              <h1 className="font-display mt-3 text-3xl font-medium leading-[1.08] tracking-tight sm:text-4xl lg:text-[42px]">
                {post.title}
              </h1>

              <p className="mt-4 text-[15px] leading-7 text-crema/85 sm:text-base">{post.intro}</p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href={whatsappUrl(post.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => analytics.whatsappClick(`${post.analyticsSource}_hero`)}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-crema px-5 text-sm font-semibold text-bosque transition hover:-translate-y-0.5 hover:bg-white"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  {post.whatsappCta}
                </a>
                <a
                  href="#plantas-guia"
                  className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-crema/30 px-5 text-sm font-semibold text-crema transition hover:bg-crema/10"
                >
                  Ver plantas recomendadas
                </a>
              </div>

              <p className="mt-5 text-xs text-salvia/85">Publicado el {post.publishedLabel}</p>
            </div>

            <div className="relative h-72 bg-estudio sm:h-96 lg:h-auto">
              <img
                src={post.coverImage}
                alt={post.coverAlt}
                width={1200}
                height={1200}
                fetchPriority="high"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
          </div>
        </header>

        {/* Resumen rápido */}
        <section
          aria-labelledby="resumen-title"
          className="rounded-3xl border border-green-900/10 bg-lino p-6 sm:p-8"
        >
          <div className="flex items-center gap-2.5 text-hoja">
            <LeafIcon className="h-5 w-5" />
            <h2 id="resumen-title" className="font-display text-xl font-medium text-bosque sm:text-2xl">
              Claves rápidas de esta guía
            </h2>
          </div>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {post.keyTakeaways.map((item) => (
              <li key={item} className="flex gap-2.5 text-[15px] leading-6 text-gray-700">
                <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-hoja" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Secciones del artículo */}
        <div className="space-y-10 sm:space-y-12">
          {post.sections.map((section) => {
            const linkedProduct = section.linkedProductSlug
              ? findPlant(section.linkedProductSlug)
              : undefined;

            return (
              <section
                key={section.id}
                id={section.id}
                className="rounded-3xl border border-green-900/10 bg-white p-6 shadow-xs sm:p-8"
              >
                <div className={section.image ? "grid gap-6 lg:grid-cols-[1.25fr_0.75fr] lg:items-start" : ""}>
                  <div>
                    <h2 className="font-display text-2xl font-medium leading-snug text-bosque sm:text-[28px]">
                      {section.heading}
                    </h2>

                    <div className="mt-4 space-y-4 text-[15px] leading-7 text-gray-700 sm:text-base">
                      {section.paragraphs.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                      ))}
                    </div>

                    {section.bullets && section.bullets.length > 0 && (
                      <ul className="mt-5 space-y-2.5 text-[15px] leading-6 text-gray-700">
                        {section.bullets.map((bullet) => (
                          <li key={bullet} className="flex gap-2.5">
                            <span
                              className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-hoja"
                              aria-hidden="true"
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {section.tip && (
                      <aside className="mt-5 rounded-2xl bg-menta/70 px-4 py-3.5 text-sm leading-6 text-bosque">
                        <strong className="font-semibold">Consejo de vivero:</strong> {section.tip}
                      </aside>
                    )}

                    {linkedProduct && (
                      <div className="mt-5 flex flex-wrap items-center gap-3">
                        <Link
                          to={`/producto/${linkedProduct.slug}`}
                          className="inline-flex min-h-10 items-center gap-2 rounded-full bg-bosque px-4 text-sm font-semibold text-crema transition hover:bg-hoja"
                        >
                          {section.linkedProductLabel ?? `Ver ${linkedProduct.name}`}
                          <ArrowRightIcon className="h-4 w-4" />
                        </Link>
                        <span className="text-sm font-medium text-gray-600">
                          {formatPriceLabel(linkedProduct.prices)}
                        </span>
                      </div>
                    )}
                  </div>

                  {section.image && (
                    <figure className="overflow-hidden rounded-2xl bg-estudio">
                      <img
                        src={section.image}
                        alt={section.imageAlt ?? section.heading}
                        width={900}
                        height={900}
                        loading="lazy"
                        className="aspect-square w-full object-cover"
                      />
                    </figure>
                  )}
                </div>
              </section>
            );
          })}
        </div>

        {/* Insumos relacionados (sustratos, fertilizantes reales del catálogo) */}
        {relatedSupplies.length > 0 && (
          <section className="rounded-3xl border border-green-900/10 bg-lino p-6 sm:p-8">
            <h2 className="font-display text-2xl font-medium text-bosque">
              Insumos recomendados para este cuidado
            </h2>
            <p className="mt-1.5 text-[15px] text-gray-600">
              Disponibles en nuestro catálogo para acompañar tu planta desde el primer día:
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              {relatedSupplies.map((supply) => (
                <Link
                  key={supply.slug}
                  to={`/producto/${supply.slug}`}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-bosque/15 bg-white px-4 text-sm font-semibold text-bosque transition hover:border-bosque hover:bg-bosque hover:text-crema"
                >
                  <span>{supply.name}</span>
                  <span className="text-xs opacity-75">· {formatPriceLabel(supply.prices)}</span>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Plantas reales recomendadas */}
        {featuredPlants.length > 0 && (
          <section id="plantas-guia" aria-labelledby="plantas-guia-title" className="scroll-mt-28">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2
                  id="plantas-guia-title"
                  className="font-display text-2xl font-medium tracking-tight text-bosque sm:text-4xl"
                >
                  {post.productsTitle}
                </h2>
                <p className="mt-2 text-[15px] text-gray-600">{post.productsSubtitle}</p>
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
        {post.faqs.length > 0 && (
          <section aria-labelledby="blog-faq-title">
            <h2
              id="blog-faq-title"
              className="font-display text-2xl font-medium tracking-tight text-bosque sm:text-3xl"
            >
              Preguntas frecuentes
            </h2>
            <dl className="mt-5 grid gap-4 md:grid-cols-2">
              {post.faqs.map((faq) => (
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
        )}

        {/* Cierre: otros artículos + CTA WhatsApp */}
        <section className="flex flex-col items-start justify-between gap-5 rounded-3xl border border-green-900/10 bg-white p-6 sm:flex-row sm:items-center sm:p-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-hoja">
              Sigue aprendiendo
            </p>
            <div className="mt-3 flex flex-wrap gap-2.5">
              {otherPosts.map((other) => (
                <Link
                  key={other.slug}
                  to={other.path}
                  className="inline-flex min-h-10 items-center rounded-full bg-arena px-4 text-sm font-semibold text-bosque transition hover:bg-arena-oscura"
                >
                  {other.shortTitle}
                </Link>
              ))}
              <Link
                to="/blog"
                className="inline-flex min-h-10 items-center rounded-full bg-arena px-4 text-sm font-semibold text-bosque transition hover:bg-arena-oscura"
              >
                Todos los artículos
              </Link>
            </div>
          </div>

          <a
            href={whatsappUrl(post.whatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => analytics.whatsappClick(`${post.analyticsSource}_bottom`)}
            className="inline-flex min-h-12 shrink-0 items-center gap-2.5 rounded-full bg-bosque px-6 font-semibold text-crema transition hover:-translate-y-0.5 hover:bg-hoja"
          >
            <WhatsAppIcon className="h-5 w-5" />
            {post.whatsappCta}
          </a>
        </section>
      </article>
    </div>
  );
}

export default BlogPostPage;
