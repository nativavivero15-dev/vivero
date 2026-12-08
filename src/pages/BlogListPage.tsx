import { useMemo } from "react";
import { Link } from "react-router-dom";
import { ArrowRightIcon, WhatsAppIcon } from "../components/ui/icons";
import { whatsappUrl } from "../config/vivero";
import { blogPosts } from "../data/blog";
import { usePageSeo } from "../hooks/usePageSeo";
import { analytics } from "../lib/analytics";
import { blogListSeo } from "../lib/seo";

// Índice del Blog de cuidados: /blog
function BlogListPage() {
  const seo = useMemo(() => blogListSeo(), []);
  usePageSeo(seo);

  return (
    <div className="px-4 py-10 sm:px-6 sm:py-14">
      <div className="mx-auto max-w-6xl space-y-12">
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
            <span>Blog de cuidados</span>
          </nav>

          <section className="mt-5 rounded-3xl bg-bosque px-6 py-10 text-crema sm:rounded-[32px] sm:px-10 sm:py-14">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-salvia sm:text-[13px]">
              Guías prácticas · Vivero Nativa
            </p>
            <h1 className="font-display mt-3 max-w-2xl text-3xl font-medium leading-[1.08] tracking-tight sm:text-5xl">
              Blog de cuidados de plantas
            </h1>
            <p className="mt-4 max-w-2xl text-[15px] leading-7 text-crema/85 sm:text-base">
              Guías claras y reales basadas en nuestra experiencia de cultivo en Lurín para que tus
              plantas de interior y exterior crezcan sanas en Lima y todo el Perú.
            </p>
          </section>
        </div>

        <section aria-label="Artículos publicados" className="grid gap-6 md:grid-cols-2">
          {blogPosts.map((post) => (
            <article
              key={post.slug}
              className="group flex flex-col overflow-hidden rounded-3xl border border-green-900/10 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <Link to={post.path} className="relative aspect-[16/10] overflow-hidden bg-estudio">
                <img
                  src={post.coverImage}
                  alt={post.coverAlt}
                  width={1200}
                  height={750}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <span className="absolute left-4 top-4 rounded-full bg-white/92 px-3 py-1 text-xs font-semibold text-bosque shadow-xs backdrop-blur-xs">
                  {post.category}
                </span>
              </Link>

              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <p className="text-xs font-medium text-gray-500">
                  {post.publishedLabel} · {post.readTime}
                </p>

                <h2 className="font-display mt-2 text-2xl font-medium leading-snug text-bosque">
                  <Link
                    to={post.path}
                    className="transition-colors hover:text-hoja focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-green-800"
                  >
                    {post.title}
                  </Link>
                </h2>

                <p className="mt-3 flex-1 text-[15px] leading-7 text-gray-600">{post.excerpt}</p>

                <div className="mt-6 flex items-center justify-between gap-4 border-t border-green-900/10 pt-4">
                  <Link
                    to={post.path}
                    className="inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-bosque transition hover:text-hoja"
                  >
                    Leer guía completa
                    <ArrowRightIcon className="h-4 w-4" />
                  </Link>
                  <span className="text-xs font-medium text-hoja">
                    {post.productSlugs.length} plantas recomendadas
                  </span>
                </div>
              </div>
            </article>
          ))}
        </section>

        <section className="flex flex-col items-start justify-between gap-4 rounded-3xl border border-green-900/10 bg-lino p-6 sm:flex-row sm:items-center sm:p-8">
          <div>
            <h2 className="font-display text-2xl font-medium text-bosque">
              ¿Tienes una duda puntual sobre tus plantas?
            </h2>
            <p className="mt-1.5 text-[15px] text-gray-600">
              Escríbenos por WhatsApp o pregúntale ahora mismo a nuestro asistente Nativa Assistant.
            </p>
          </div>
          <a
            href={whatsappUrl("Hola, Vivero Nativa. Estuve leyendo el blog de cuidados y quisiera hacer una consulta.")}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => analytics.whatsappClick("blog_list_cta")}
            className="inline-flex min-h-12 shrink-0 items-center gap-2.5 rounded-full bg-bosque px-6 font-semibold text-crema transition hover:-translate-y-0.5 hover:bg-hoja"
          >
            <WhatsAppIcon className="h-5 w-5" />
            Consultar por WhatsApp
          </a>
        </section>
      </div>
    </div>
  );
}

export default BlogListPage;
