import Link from "next/link";
import AmazonProductCard from "@/components/AmazonProductCard";
import { FEATURED_AMAZON_CATALOG } from "@/lib/amazon";
import type { ClusterConfig } from "@/lib/site";
import { ITEMS_PER_HUB_PAGE } from "@/lib/site";
import { SUBTYPE_LABELS, type ArticleCardDTO } from "@/lib/types";

interface ClusterHubViewProps {
  cluster?: ClusterConfig;
  title: string;
  description: string;
  articles: ArticleCardDTO[];
  currentPage: number;
  basePath: string;
}

export default function ClusterHubView({
  cluster,
  title,
  description,
  articles,
  currentPage,
  basePath,
}: ClusterHubViewProps) {
  const totalPages = Math.max(1, Math.ceil(articles.length / ITEMS_PER_HUB_PAGE));
  const safePage = Math.min(Math.max(1, currentPage), totalPages);
  const slice = articles.slice((safePage - 1) * ITEMS_PER_HUB_PAGE, safePage * ITEMS_PER_HUB_PAGE);
  const featured = cluster ? FEATURED_AMAZON_CATALOG[cluster.id] : FEATURED_AMAZON_CATALOG["fundas-ipad"];

  return (
    <div className="pb-16">
      <section className="pantheon-stage py-12 sm:py-16">
        <div className="pantheon-grid" aria-hidden="true" />
        <div className="wrap relative z-10">
          <nav className="flex items-center gap-2 font-mono text-xs text-slate-400" aria-label="Migas de pan">
            <Link href="/" className="hover:text-white">Inicio</Link>
            <span>/</span>
            <span className="text-[#f3dfb8]">{cluster ? cluster.shortName : "Guías"}</span>
          </nav>

          <div className="mt-5 max-w-3xl">
            <span className="inline-flex rounded-full border border-[#d4a359]/45 bg-[#d4a359]/10 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#f3dfb8]">
              {cluster ? `${cluster.icon} ${cluster.badge}` : "Biblioteca Completa"}
            </span>
            <h1 className="mt-3 font-display text-3xl font-extrabold text-white sm:text-5xl">
              {title}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-300">{description}</p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <span className="font-mono text-xs text-[#38bdf8]">
                {articles.length} artículos publicados · Página {safePage} de {totalPages}
              </span>
              <Link
                href="/buscador/"
                className="rounded-xl bg-[#d4a359] px-4 py-2 font-display text-xs font-extrabold text-[#090b10] hover:bg-[#e5be7e]"
              >
                Abrir Buscador de Compatibilidad
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div className="wrap mt-10 space-y-10">
        {featured && <AmazonProductCard product={featured} />}

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {slice.map((art) => (
            <article key={art.slug} className="tech-card flex flex-col overflow-hidden">
              {art.type === "transactional" && art.requiresImage && art.image ? (
                <Link href={`/${art.slug}/`} className="block overflow-hidden bg-slate-900">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={art.image}
                    alt={art.imageAlt || art.title}
                    width={art.imageWidth || 840}
                    height={art.imageHeight || 560}
                    loading="lazy"
                    className="aspect-[3/2] w-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </Link>
              ) : (
                <div className="h-1.5 w-full bg-gradient-to-r from-[#090b10] via-[#d4a359] to-[#38bdf8]" />
              )}

              <div className="flex flex-1 flex-col p-5">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`rounded-md px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider ${
                      art.type === "transactional"
                        ? "bg-amber-100 text-amber-900"
                        : "bg-sky-100 text-sky-900"
                    }`}
                  >
                    {art.type === "transactional" && art.transactionalSubtype
                      ? SUBTYPE_LABELS[art.transactionalSubtype]
                      : "Guía Técnica"}
                  </span>
                  <span className="font-mono text-[10px] text-slate-400">{art.readTime}</span>
                </div>

                <h2 className="mt-2.5 font-display text-lg font-extrabold leading-snug text-slate-900">
                  <Link href={`/${art.slug}/`} className="hover:text-[#a67832]">
                    {art.title}
                  </Link>
                </h2>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600 line-clamp-3">
                  {art.metaDescription}
                </p>

                <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
                  <time dateTime={art.publishedAt} className="font-mono text-[11px] text-slate-400">
                    {art.publishedAt}
                  </time>
                  <Link
                    href={`/${art.slug}/`}
                    className="font-display text-xs font-bold text-slate-900 hover:text-[#a67832]"
                  >
                    Leer artículo →
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Clean HTML Crawlable Pagination */}
        {totalPages > 1 && (
          <nav className="flex flex-wrap items-center justify-center gap-2 pt-4" aria-label="Paginación">
            {safePage > 1 && (
              <Link
                href={safePage === 2 ? `${basePath}/` : `${basePath}/pagina/${safePage - 1}/`}
                className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-800 hover:border-[#d4a359]"
              >
                ← Anterior
              </Link>
            )}
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <Link
                key={p}
                href={p === 1 ? `${basePath}/` : `${basePath}/pagina/${p}/`}
                aria-current={p === safePage ? "page" : undefined}
                className={`rounded-xl px-3.5 py-2 font-mono text-xs font-bold ${
                  p === safePage
                    ? "bg-[#090b10] text-[#f3dfb8]"
                    : "border border-slate-300 bg-white text-slate-700 hover:border-[#d4a359]"
                }`}
              >
                {p}
              </Link>
            ))}
            {safePage < totalPages && (
              <Link
                href={`${basePath}/pagina/${safePage + 1}/`}
                className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-800 hover:border-[#d4a359]"
              >
                Siguiente →
              </Link>
            )}
          </nav>
        )}
      </div>
    </div>
  );
}
