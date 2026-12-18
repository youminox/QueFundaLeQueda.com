import Link from "next/link";
import AmazonButton from "@/components/AmazonButton";
import AmazonProductCard from "@/components/AmazonProductCard";
import ReadingProgress from "@/components/ReadingProgress";
import { FEATURED_AMAZON_CATALOG } from "@/lib/amazon";
import { getClusterById, LEGAL_OWNER } from "@/lib/site";
import {
  slugifyHeading,
  SUBTYPE_LABELS,
  type ArticleCardDTO,
  type ArticleData,
  type ArticleTable,
} from "@/lib/types";

function DataTable({ table }: { table: ArticleTable }) {
  return (
    <div className="my-6 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
      <table className="w-full border-collapse text-left text-sm">
        {table.caption && (
          <caption className="border-b border-slate-100 bg-slate-50 px-4 py-2.5 text-left font-mono text-xs font-semibold text-slate-600">
            {table.caption}
          </caption>
        )}
        <thead className="bg-[#090b10] text-xs uppercase tracking-wider text-[#f3dfb8]">
          <tr>
            {table.headers.map((h) => (
              <th key={h} className="whitespace-nowrap px-4 py-3 font-mono font-bold">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {table.rows.map((row, ri) => (
            <tr key={ri} className={ri % 2 === 1 ? "bg-slate-50/70" : "bg-white"}>
              {row.map((cell, ci) => (
                <td key={ci} className={`px-4 py-3 text-slate-700 ${ci === 0 ? "font-semibold text-slate-900" : ""}`}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function ArticleLayout({
  article,
  related,
}: {
  article: ArticleData;
  related: ArticleCardDTO[];
}) {
  const cluster = getClusterById(article.cluster);
  const hasPhoto = article.type === "transactional" && article.requiresImage && Boolean(article.image);
  const fallbackAmazon = FEATURED_AMAZON_CATALOG[article.cluster] || FEATURED_AMAZON_CATALOG["fundas-ipad"];

  const tocItems: Array<{ id: string; label: string }> = [];
  if (article.type === "transactional" && article.comparisonTable) {
    tocItems.push({ id: "tabla-comparativa", label: "Tabla comparativa rápida" });
  }
  if (article.type === "transactional" && article.products && article.products.length > 0) {
    tocItems.push({
      id: "modelos-analizados",
      label:
        article.transactionalSubtype === "single-product"
          ? "Ficha del modelo y alternativas"
          : article.transactionalSubtype === "vs-comparison"
          ? "Modelos enfrentados"
          : "Análisis de los modelos recomendados",
    });
  }
  for (const s of article.sections || []) {
    if ((s.level || 2) === 2) {
      tocItems.push({ id: s.id || slugifyHeading(s.heading), label: s.heading });
    }
  }
  if (article.buyersGuide?.heading) {
    tocItems.push({ id: "guia-de-compra", label: article.buyersGuide.heading });
  }
  if (article.faqs?.length) {
    tocItems.push({ id: "preguntas-frecuentes", label: "Preguntas frecuentes" });
  }

  return (
    <div className="pb-16">
      <ReadingProgress />

      {/* Header: Dual Variant (With Photo vs Typographic Technical) */}
      <header className="pantheon-stage py-10 sm:py-14">
        <div className="pantheon-grid" aria-hidden="true" />
        <div className="wrap relative z-10">
          <nav className="flex flex-wrap items-center gap-2 font-mono text-xs text-slate-400" aria-label="Migas de pan">
            <Link href="/" className="hover:text-white">Inicio</Link>
            <span>/</span>
            {cluster && (
              <>
                <Link href={`/${cluster.id}/`} className="hover:text-white">
                  {cluster.shortName}
                </Link>
                <span>/</span>
              </>
            )}
            <span className="truncate text-[#f3dfb8]">{article.title}</span>
          </nav>

          <div className={`mt-6 grid gap-8 ${hasPhoto ? "lg:grid-cols-12 lg:items-center" : "max-w-4xl"}`}>
            <div className={hasPhoto ? "lg:col-span-7" : ""}>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-[#d4a359]/50 bg-[#d4a359]/15 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#f3dfb8]">
                  {article.type === "transactional" && article.transactionalSubtype
                    ? SUBTYPE_LABELS[article.transactionalSubtype]
                    : "Guía de Compatibilidad"}
                </span>
                {cluster && (
                  <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-[11px] text-slate-200">
                    {cluster.icon} {cluster.shortName}
                  </span>
                )}
                <span className="font-mono text-xs text-slate-400">{article.readTime}</span>
              </div>

              <h1 className="mt-4 font-display text-3xl font-extrabold leading-tight text-white sm:text-5xl">
                {article.title}
              </h1>
              <p className="mt-4 text-base leading-relaxed text-slate-300">{article.metaDescription}</p>

              <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-white/10 pt-4 font-mono text-xs text-slate-400">
                <span>Por Equipo Editorial de QueFundaLeQueda</span>
                <span>·</span>
                <time dateTime={article.publishedAt}>Actualizado: {article.updatedAt || article.publishedAt}</time>
                <span>·</span>
                <span>{article.wordCount} palabras</span>
              </div>

              {/* Compatibility Spec Pills (for non-photo or technical clarity) */}
              {article.compatibilityBadge && (
                <div className="mt-5 flex flex-wrap gap-2">
                  {article.compatibilityBadge.deviceModels && (
                    <span className="rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 font-mono text-[11px] text-white">
                      Dispositivo: <strong className="text-[#f3dfb8]">{article.compatibilityBadge.deviceModels}</strong>
                    </span>
                  )}
                  {article.compatibilityBadge.modelCodes && (
                    <span className="rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 font-mono text-[11px] text-white">
                      Códigos: <strong className="text-[#38bdf8]">{article.compatibilityBadge.modelCodes}</strong>
                    </span>
                  )}
                  {article.compatibilityBadge.screenSize && (
                    <span className="rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 font-mono text-[11px] text-white">
                      Pantalla: <strong>{article.compatibilityBadge.screenSize}</strong>
                    </span>
                  )}
                </div>
              )}
            </div>

            {hasPhoto && article.image && (
              <div className="lg:col-span-5">
                <div className="liquid-lens overflow-hidden rounded-3xl p-2">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={article.image}
                    alt={article.imageAlt || article.title}
                    width={article.imageWidth || 840}
                    height={article.imageHeight || 560}
                    className="aspect-[3/2] w-full rounded-2xl object-cover"
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main Content + Sticky Sidebar */}
      <div className="wrap mt-8 grid gap-10 lg:grid-cols-12">
        <article className="prose-qflq min-w-0 lg:col-span-8">
          {/* Affiliate Transparency Notice */}
          <p className="mb-5 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs text-slate-600">
            <strong>Transparencia:</strong> Como Afiliados de Amazon (España y EE. UU./Latam), obtenemos ingresos por las compras adscritas que cumplen los requisitos aplicables, sin coste adicional para ti.{" "}
            <Link href="/aviso-de-afiliados/" className="underline hover:text-slate-900">
              Más información
            </Link>
            .
          </p>

          {/* Direct Answer / Quick Verdict Box */}
          <section className="mb-7 rounded-2xl border-l-4 border-[#d4a359] bg-amber-50/70 p-5 sm:p-6">
            <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-amber-900">
              {article.type === "transactional" ? "Veredicto Rápido" : "Respuesta Directa"}
            </p>
            <p className="mb-0 mt-2 text-base font-medium leading-relaxed text-slate-900">
              {article.directAnswer}
            </p>
          </section>

          {/* Above-the-Fold Comparison Table for Transactional Articles */}
          {article.type === "transactional" && article.comparisonTable && (
            <section id="tabla-comparativa" className="my-8">
              <h2 className="mt-0">
                {article.transactionalSubtype === "vs-comparison"
                  ? "Comparativa cara a cara"
                  : article.transactionalSubtype === "single-product"
                  ? "Especificaciones y rivales directos en Amazon"
                  : "Tabla comparativa rápida"}
              </h2>
              <DataTable table={article.comparisonTable} />
            </section>
          )}

          {/* Product Cards for Transactional Articles */}
          {article.type === "transactional" && article.products && article.products.length > 0 && (
            <section id="modelos-analizados" className="my-8 space-y-6">
              <h2>
                {article.transactionalSubtype === "single-product"
                  ? "Análisis del modelo y alternativas recomendadas"
                  : article.transactionalSubtype === "vs-comparison"
                  ? "Los modelos enfrentados al detalle"
                  : "Análisis individual de los mejores modelos en Amazon"}
              </h2>
              {article.products.map((prod, idx) => (
                <div
                  key={prod.name}
                  className={`rounded-2xl border bg-white p-5 shadow-sm sm:p-6 ${
                    idx === 0 ? "border-[#d4a359] ring-1 ring-[#d4a359]/25" : "border-slate-200"
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-md bg-[#090b10] px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#f3dfb8]">
                          #{idx + 1}
                        </span>
                        {prod.badge && (
                          <span className="rounded-md bg-amber-100 px-2.5 py-0.5 font-mono text-[11px] font-bold text-amber-900">
                            {prod.badge}
                          </span>
                        )}
                        {prod.priceRange && (
                          <span className="font-mono text-xs font-semibold text-slate-500">
                            {prod.priceRange}
                          </span>
                        )}
                      </div>
                      <h3 className="mt-2 font-display text-xl font-extrabold text-slate-900">
                        {prod.name}
                      </h3>
                      <p className="mb-0 mt-1 text-xs font-semibold text-[#a67832]">
                        Ideal para: {prod.bestFor}
                      </p>
                    </div>
                    <AmazonButton
                      spec={{
                        queryES: prod.queryES,
                        queryUS: prod.queryUS,
                        asinES: prod.asinES,
                        asinUS: prod.asinUS,
                      }}
                      label="Ver precio en Amazon"
                      size="sm"
                      showRegionToggle={idx === 0}
                    />
                  </div>

                  {(prod.compatibility || prod.material || prod.weight) && (
                    <div className="mt-4 grid gap-2 rounded-xl bg-slate-50 p-3 font-mono text-[11px] text-slate-700 sm:grid-cols-3">
                      {prod.compatibility && <div><strong>Compatibilidad:</strong> {prod.compatibility}</div>}
                      {prod.material && <div><strong>Material:</strong> {prod.material}</div>}
                      {prod.weight && <div><strong>Peso / Perfil:</strong> {prod.weight}</div>}
                    </div>
                  )}

                  <p className="mt-4 text-sm leading-relaxed text-slate-700">{prod.analysis}</p>

                  {prod.keySpecs && prod.keySpecs.length > 0 && (
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {prod.keySpecs.map((spec) => (
                        <li
                          key={spec}
                          className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs text-slate-700"
                        >
                          {spec}
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    <div className="rounded-xl bg-emerald-50/70 p-3.5">
                      <p className="mb-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-emerald-900">
                        Puntos fuertes
                      </p>
                      <ul className="space-y-1 text-xs text-emerald-950">
                        {(prod.pros || []).map((p) => (
                          <li key={p}>+ {p}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="rounded-xl bg-rose-50/70 p-3.5">
                      <p className="mb-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-rose-900">
                        A mejorar
                      </p>
                      <ul className="space-y-1 text-xs text-rose-950">
                        {(prod.cons || []).map((c) => (
                          <li key={c}>− {c}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </section>
          )}

          {/* Editorial Sections */}
          {(article.sections || []).map((sec, idx) => {
            const secId = sec.id || slugifyHeading(sec.heading);
            return (
              <section key={`${secId}-${idx}`} id={secId}>
                {(sec.level || 2) === 3 ? <h3>{sec.heading}</h3> : <h2>{sec.heading}</h2>}
                {(sec.paragraphs || []).map((p, pi) => (
                  <p key={pi}>{p}</p>
                ))}
                {sec.bullets && sec.bullets.length > 0 && (
                  <ul className="my-4 space-y-2 pl-1 text-slate-700">
                    {sec.bullets.map((b, bi) => (
                      <li key={bi} className="flex items-start gap-2.5 text-[15px]">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#d4a359]" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {sec.callout && (
                  <div className="my-5 rounded-2xl border border-sky-200 bg-sky-50/70 p-4 sm:p-5">
                    <p className="mb-1 font-mono text-[11px] font-bold uppercase tracking-wider text-sky-900">
                      {sec.callout.label}
                    </p>
                    <p className="mb-0 text-sm text-sky-950">{sec.callout.text}</p>
                  </div>
                )}
                {sec.table && <DataTable table={sec.table} />}
              </section>
            );
          })}

          {/* Contextual Amazon Product Card for Informational Articles */}
          {article.type === "informational" && (
            <div className="my-8">
              {article.products && article.products.length > 0 ? (
                <div className="space-y-4">
                  {article.products.slice(0, 2).map((prod) => (
                    <AmazonProductCard
                      key={prod.name}
                      product={{
                        id: prod.name,
                        badge: prod.badge || "Recomendación verificada",
                        title: prod.name,
                        subtitle: prod.analysis || prod.bestFor,
                        features: prod.keySpecs || [],
                        categoryType: "folio",
                        cluster: article.cluster,
                        queryES: prod.queryES,
                        queryUS: prod.queryUS,
                        asinES: prod.asinES,
                        asinUS: prod.asinUS,
                        ctaLabel: "Ver en Amazon",
                      }}
                    />
                  ))}
                </div>
              ) : (
                <AmazonProductCard product={fallbackAmazon} />
              )}
            </div>
          )}

          {/* Buyer's Guide for Transactional Articles */}
          {article.buyersGuide && (
            <section id="guia-de-compra" className="my-9 rounded-2xl border border-slate-200 bg-white p-6">
              <h2 className="mt-0">{article.buyersGuide.heading}</h2>
              {(article.buyersGuide.paragraphs || []).map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </section>
          )}

          {/* FAQs */}
          {article.faqs && article.faqs.length > 0 && (
            <section id="preguntas-frecuentes" className="my-10">
              <h2>Preguntas frecuentes</h2>
              <div className="mt-4 space-y-3">
                {article.faqs.map((faq) => (
                  <details
                    key={faq.question}
                    className="group rounded-2xl border border-slate-200 bg-white p-4 sm:p-5"
                  >
                    <summary className="cursor-pointer list-none font-display text-base font-bold text-slate-900">
                      <span className="flex items-center justify-between gap-4">
                        <span>{faq.question}</span>
                        <span className="font-mono text-lg text-[#d4a359] transition-transform group-open:rotate-45">
                          +
                        </span>
                      </span>
                    </summary>
                    <p className="mb-0 mt-3 text-sm leading-relaxed text-slate-600">{faq.answer}</p>
                  </details>
                ))}
              </div>
            </section>
          )}

          {/* E-E-A-T Author & Methodology Box */}
          <aside className="mt-10 rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:p-6">
            <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-slate-500">
              Metodología Editorial y E-E-A-T
            </p>
            <p className="mb-0 mt-2 text-sm text-slate-700">
              En <strong>QueFundaLeQueda.com</strong> verificamos las dimensiones oficiales del chasis en milímetros, códigos de modelo (<code className="font-mono text-xs">Axxxx</code>, <code className="font-mono text-xs">SM-Xxxx</code>, <code className="font-mono text-xs">TBxxxFU</code>, Kindle/Kobo) y recortes de cámara, micrófonos e imanes antes de recomendar cualquier accesorio en Amazon. Proyecto editorial dirigido por {LEGAL_OWNER.name}.{" "}
              <Link href="/sobre-nosotros/" className="font-semibold text-slate-900 underline">
                Cómo evaluamos los productos →
              </Link>
            </p>
          </aside>
        </article>

        {/* Sticky Sidebar */}
        <aside className="space-y-6 lg:col-span-4">
          <div className="sticky top-22 space-y-6">
            {tocItems.length > 0 && (
              <nav className="rounded-2xl border border-slate-200 bg-white p-5" aria-label="Tabla de contenidos">
                <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  En este artículo
                </p>
                <ul className="mt-3 space-y-2 text-sm">
                  {tocItems.map((item) => (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        className="block text-slate-600 transition-colors hover:text-[#a67832]"
                      >
                        → {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            )}

            <div className="rounded-2xl bg-[#090b10] p-5 text-white">
              <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#f3dfb8]">
                Herramienta gratuita
              </p>
              <h3 className="mt-1.5 font-display text-lg font-extrabold text-white">
                ¿Dudas con tu modelo exacto?
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                Introduce el código trasero de tu tablet o Kindle y comprueba en 5 segundos qué fundas sí encajan.
              </p>
              <Link
                href="/buscador/"
                className="mt-4 inline-flex w-full items-center justify-center rounded-xl bg-[#d4a359] px-4 py-2.5 font-display text-xs font-extrabold text-[#090b10] hover:bg-[#e5be7e]"
              >
                Ir al Buscador Interactivo
              </Link>
            </div>

            {related.length > 0 && (
              <div className="rounded-2xl border border-slate-200 bg-white p-5">
                <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  Guías relacionadas
                </p>
                <ul className="mt-3 space-y-3">
                  {related.map((r) => (
                    <li key={r.slug} className="border-b border-slate-100 pb-3 last:border-0 last:pb-0">
                      <Link href={`/${r.slug}/`} className="block text-sm font-bold text-slate-900 hover:text-[#a67832]">
                        {r.title}
                      </Link>
                      <span className="mt-0.5 block font-mono text-[10px] text-slate-400">
                        {r.type === "transactional" ? "Comparativa / Análisis" : "Guía Técnica"} · {r.readTime}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
