import type { Metadata } from "next";
import Link from "next/link";
import PantheonHero from "@/components/PantheonHero";
import CompatibilityFinder from "@/components/CompatibilityFinder";
import AmazonProductCard from "@/components/AmazonProductCard";
import { FEATURED_AMAZON_CATALOG } from "@/lib/amazon";
import {
  getFeaturedInformationalArticles,
  getFeaturedTransactionalArticlesWithImages,
  getPublishedArticleIndex,
} from "@/lib/articles";
import { CLUSTERS, LEGAL_OWNER, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";
import { SUBTYPE_LABELS } from "@/lib/types";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `${SITE_DOMAIN} — Buscador de Fundas Compatibles para Tablets y eReaders`,
  description:
    "Comprueba qué funda, teclado, protector o lápiz le queda exactamente a tu iPad, Samsung Galaxy Tab, Xiaomi, Lenovo, Huawei, Kindle o Kobo por código y medidas.",
  alternates: {
    canonical: `${SITE_URL}/`,
  },
  robots: { index: true, follow: true },
};

const TICKER_ROW_1 = [
  "iPad 10ª (A2696) = iPad A16 (A3354) · Mismo chasis",
  "iPad Pro M4 (5.1–5.3 mm) · Chasis exclusivo",
  "Kindle Paperwhite 12ª (7\") = Kindle Colorsoft",
  "Xiaomi Pad 7 (3:2) ≠ Xiaomi Pad 6 (16:10)",
  "Galaxy Tab S9 FE (6.5 mm) ≠ Tab S9 (5.9 mm)",
  "Redmi Pad Pro = POCO Pad (12.1\")",
  "Kobo Libra Colour (N428) ≠ Libra 2 (N418)",
  "Lenovo Tab M11 (TB330FU) ≠ M10 Plus",
];

const TICKER_ROW_2 = [
  "Logitech Combo Touch · Apple Magic Keyboard",
  "ESR Rebound · Zugu Case · Spigen · JETech",
  "OtterBox · Supcase · Pitaka · MOFT · Dexnor",
  "Paperlike 2.1 · Bellemond · Apple Pencil Pro",
  "Amazon Oficial · CoBak · MoKo · Fintie · TUDIA",
  "Tomtoc CornerArmor · Lamicall · Ugreen · SYUKUYU",
  "Envío Amazon.es (ES) y Amazon.com (USA/Latam)",
];

const COMMON_MISTAKES = [
  {
    pair: "iPad Pro 11\" M2 → iPad Pro 11\" M4",
    fits: "NO",
    reason: "El M4 bajó de 5.9 mm a 5.3 mm, cambió altura/ancho y movió la matriz de imanes.",
  },
  {
    pair: "Kindle Paperwhite 11ª (6.8\") → 12ª Gen (7\")",
    fits: "NO",
    reason: "La 12ª generación creció a 127.6 × 176.7 mm. Solo comparte funda con Kindle Colorsoft.",
  },
  {
    pair: "iPad 10ª Gen (A2696) → iPad 11ª A16 (A3354)",
    fits: "SÍ",
    reason: "Mismas medidas exactas (248.6 × 179.5 × 7.0 mm), botones, USB-C y cámaras.",
  },
  {
    pair: "Xiaomi Pad 6 (11\") → Xiaomi Pad 7 (11.2\")",
    fits: "NO",
    reason: "La Pad 7 pasó a pantalla 3:2 más ancha (173.4 mm vs 165.18 mm) y nuevos pines.",
  },
  {
    pair: "Galaxy Tab S9 (11\") → Tab S9 FE (10.9\")",
    fits: "NO",
    reason: "La S9 FE es 0.6 mm más gruesa y desplaza micrófonos y sensor trasero.",
  },
];

const HOME_FAQS = [
  {
    q: "¿Cómo puedo saber el modelo exacto de mi tablet antes de comprar una funda?",
    a: "En iPad dale la vuelta y busca el código que empieza por 'A' (ej. A2902 o A3354) o entra en Ajustes → General → Información. En Samsung Galaxy Tab ve a Ajustes → Acerca de la tablet y anota el código SM-Xxxx o SM-Pxxx. En Lenovo busca TBxxxFU. Escribe ese código en nuestro buscador interactivo de arriba.",
  },
  {
    q: "¿Las fundas 'universales' de 10 u 11 pulgadas son recomendables?",
    a: "Solo como solución temporal. Las fundas universales con pinzas elásticas no respetan los recortes de cámara, altavoces ni botones, carecen de imán de auto-reposo (Auto Sleep/Wake) y no permiten cargar magnéticamente el lápiz digital.",
  },
  {
    q: "¿Por qué los enlaces de Amazon se abren en Amazon.es o Amazon.com?",
    a: "Detectamos automáticamente tu región para enviarte a la tienda con mejor envío e impuestos para ti: España y Europa a Amazon.es (tag charlielingan-21) y USA/Latinoamérica a Amazon.com (tag charlielingan-20). También puedes cambiar de tienda con un clic junto a cada botón.",
  },
  {
    q: "¿Los imanes de una funda pueden dañar mi tablet o afectar al S Pen?",
    a: "No dañan el almacenamiento ni la batería, pero los imanes genéricos muy fuertes colocados detrás de la pantalla pueden desviar temporalmente el trazo en lápices Wacom EMR (Samsung S Pen y Kindle Scribe). En esos equipos recomendamos fundas con blindaje magnético verificado como Samsung, Spigen o ESR.",
  },
];

export default function HomePage() {
  const published = getPublishedArticleIndex();
  // STRICT RULE: ONLY currently published transactional articles with verified local <100 KB .webp photos
  const photoComparisons = getFeaturedTransactionalArticlesWithImages(20);
  const featuredInfo = getFeaturedInformationalArticles(6);

  const clusterCounts = new Map<string, number>();
  for (const a of published) {
    clusterCounts.set(a.cluster, (clusterCounts.get(a.cluster) || 0) + 1);
  }

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_DOMAIN,
    url: `${SITE_URL}/`,
    inLanguage: "es",
    description:
      "Buscador interactivo de compatibilidad de fundas, teclados, protectores y lápices para tablets y lectores electrónicos en España y Latinoamérica.",
  };

  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    url: `${SITE_URL}/`,
    email: LEGAL_OWNER.email,
  };

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
      />

      {/* 1. PANTHEON LIQUID-GLASS INTERACTIVE HERO */}
      <PantheonHero publishedCount={published.length} />

      {/* 2. DUAL-DIRECTION 60FPS MARQUEE (prunex1.com engine) */}
      <div className="border-y border-slate-200 bg-white py-4">
        <div className="marquee">
          {[0, 1].map((k) => (
            <div
              key={k}
              className="marquee-track font-display text-sm font-bold text-slate-900"
              aria-hidden={k === 1}
            >
              {TICKER_ROW_1.map((t) => (
                <span key={t} className="flex items-center gap-3 whitespace-nowrap">
                  <span className="h-2 w-2 rotate-45 rounded-[1px] bg-[#d4a359]" />
                  {t}
                </span>
              ))}
            </div>
          ))}
        </div>
        <div className="marquee reverse mt-2" aria-hidden="true">
          {[0, 1].map((k) => (
            <div
              key={k}
              className="marquee-track font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#a67832]"
            >
              {TICKER_ROW_2.map((t) => (
                <span key={t} className="flex items-center gap-3 whitespace-nowrap">
                  <span className="h-1.5 w-1.5 rounded-full bg-slate-400" />
                  {t}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* 3. INTERACTIVE COMPATIBILITY FINDER */}
      <section className="wrap py-12 sm:py-16" data-reveal>
        <CompatibilityFinder />
      </section>

      {/* 4. MANDATORY FEATURED PHOTO COMPARISONS GALLERY (ONLY 20 requiresImage: true .webp < 100 KB) */}
      {photoComparisons.length > 0 && (
        <section className="border-y border-slate-200 bg-white py-14 sm:py-20" data-reveal>
          <div className="wrap">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="inline-flex rounded-full bg-[#090b10] px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#f3dfb8]">
                  Rankings y Análisis Destacados
                </span>
                <h2 className="mt-2 font-display text-3xl font-extrabold text-slate-900 sm:text-4xl">
                  Comparativas principales con fotografía editorial
                </h2>
                <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
                  Nuestra selección de guías comerciales más buscadas en Amazon, agrupadas por chasis físico exacto para garantizar cero errores de compra.
                </p>
              </div>
              <Link
                href="/guias/"
                className="rounded-xl border border-slate-300 bg-slate-50 px-4 py-2.5 font-display text-xs font-bold text-slate-900 hover:border-[#d4a359]"
              >
                Ver catálogo completo →
              </Link>
            </div>

            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {photoComparisons.map((art) => (
                <article key={art.slug} className="tech-card flex flex-col overflow-hidden">
                  <Link href={`/${art.slug}/`} className="block overflow-hidden bg-slate-900">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={art.image!}
                      alt={art.imageAlt || art.title}
                      width={art.imageWidth || 840}
                      height={art.imageHeight || 560}
                      loading="lazy"
                      className="aspect-[3/2] w-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                  </Link>
                  <div className="flex flex-1 flex-col p-4">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#a67832]">
                      {art.transactionalSubtype ? SUBTYPE_LABELS[art.transactionalSubtype] : "Comparativa"}
                    </span>
                    <h3 className="mt-1.5 font-display text-base font-extrabold leading-snug text-slate-900">
                      <Link href={`/${art.slug}/`} className="hover:text-[#a67832]">
                        {art.title}
                      </Link>
                    </h3>
                    <p className="mt-2 flex-1 text-xs leading-relaxed text-slate-600 line-clamp-2">
                      {art.metaDescription}
                    </p>
                    <Link
                      href={`/${art.slug}/`}
                      className="mt-3 inline-flex items-center font-mono text-[11px] font-bold text-slate-900 hover:text-[#a67832]"
                    >
                      Ver comparativa →
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 5. 8 THEMATIC SILO HUBS */}
      <section className="wrap py-14 sm:py-20" data-reveal>
        <div className="max-w-2xl">
          <span className="inline-flex rounded-full bg-sky-100 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-sky-900">
            8 Ecosistemas y Categorías
          </span>
          <h2 className="mt-2 font-display text-3xl font-extrabold text-slate-900 sm:text-4xl">
            Explora por marca o tipo de accesorio
          </h2>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CLUSTERS.map((c) => {
            const count = clusterCounts.get(c.id) || 0;
            return (
              <Link
                key={c.id}
                href={`/${c.id}/`}
                className="tech-card group flex flex-col justify-between p-5"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl" aria-hidden="true">{c.icon}</span>
                    <span className="rounded-full bg-slate-100 px-2.5 py-0.5 font-mono text-[10px] font-bold text-slate-600">
                      {count} guías
                    </span>
                  </div>
                  <p className="mt-3 font-mono text-[10px] font-bold uppercase tracking-wider text-[#a67832]">
                    {c.badge}
                  </p>
                  <h3 className="mt-1 font-display text-lg font-extrabold text-slate-900 group-hover:text-[#a67832]">
                    {c.shortName}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600 line-clamp-3">
                    {c.description}
                  </p>
                </div>
                <span className="mt-4 inline-flex font-display text-xs font-bold text-slate-900">
                  Entrar al hub →
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 6. COMMON COMPATIBILITY MISTAKES + FEATURED AMAZON PICK */}
      <section className="wrap pb-14 space-y-8" data-reveal>
        <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
          <h2 className="font-display text-2xl font-extrabold text-slate-900 sm:text-3xl">
            5 dudas reales que evitan devoluciones en Amazon
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Resumen rápido de los saltos generacionales que más confusión generan entre compradores de España y Latinoamérica.
          </p>
          <div className="mt-5 overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <thead className="bg-[#090b10] font-mono text-xs uppercase text-[#f3dfb8]">
                <tr>
                  <th className="rounded-tl-xl px-4 py-3">Cambio de modelo</th>
                  <th className="px-4 py-3">¿Le queda?</th>
                  <th className="rounded-tr-xl px-4 py-3">Motivo técnico exacto</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {COMMON_MISTAKES.map((row) => (
                  <tr key={row.pair}>
                    <td className="px-4 py-3 font-semibold text-slate-900">{row.pair}</td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-flex rounded-md px-2.5 py-0.5 font-mono text-xs font-extrabold ${
                          row.fits === "SÍ"
                            ? "bg-emerald-100 text-emerald-900"
                            : "bg-rose-100 text-rose-900"
                        }`}
                      >
                        {row.fits}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-slate-600">{row.reason}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <AmazonProductCard product={FEATURED_AMAZON_CATALOG["teclados-y-soportes"]} />
      </section>

      {/* 7. FEATURED INFORMATIONAL GUIDES + FAQS */}
      <section className="wrap pb-10 grid gap-10 lg:grid-cols-12" data-reveal>
        <div className="lg:col-span-6">
          <h2 className="font-display text-2xl font-extrabold text-slate-900">
            Guías técnicas de identificación y cuidado
          </h2>
          <div className="mt-5 space-y-3">
            {featuredInfo.map((art) => (
              <Link
                key={art.slug}
                href={`/${art.slug}/`}
                className="tech-card block p-4"
              >
                <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-sky-800">
                  Guía Técnica · {art.readTime}
                </span>
                <h3 className="mt-1 font-display text-base font-extrabold text-slate-900 hover:text-[#a67832]">
                  {art.title}
                </h3>
                <p className="mt-1 text-xs text-slate-600 line-clamp-2">{art.metaDescription}</p>
              </Link>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6">
          <h2 className="font-display text-2xl font-extrabold text-slate-900">
            Preguntas frecuentes
          </h2>
          <div className="mt-5 space-y-3">
            {HOME_FAQS.map((faq) => (
              <details
                key={faq.q}
                className="group rounded-2xl border border-slate-200 bg-white p-4"
              >
                <summary className="cursor-pointer list-none font-display text-sm font-bold text-slate-900">
                  <span className="flex items-center justify-between gap-3">
                    <span>{faq.q}</span>
                    <span className="font-mono text-lg text-[#d4a359] group-open:rotate-45">+</span>
                  </span>
                </summary>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
