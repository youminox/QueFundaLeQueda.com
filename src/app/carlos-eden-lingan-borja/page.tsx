import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

const PAGE_URL = `${SITE_URL}/carlos-eden-lingan-borja/`;

export const metadata: Metadata = {
  title: `Carlos Eden Lingan Borja (Charlie Lingan) — Propietario de ${SITE_DOMAIN}`,
  description:
    "Página oficial de identidad del propietario, propósito editorial y contacto de QueFundaLeQueda.com, proyecto fundado y dirigido por Carlos Eden Lingan Borja (Charlie Lingan).",
  alternates: { canonical: PAGE_URL },
  robots: { index: true, follow: true },
  openGraph: {
    type: "profile",
    url: PAGE_URL,
    title: `Carlos Eden Lingan Borja — Titular de ${SITE_DOMAIN}`,
    description:
      "Transparencia editorial, propósito técnico en accesorios para tablets y eReaders, trayectoria empresarial y contacto oficial de QueFundaLeQueda.com.",
  },
};

export default function OwnerProfilePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${PAGE_URL}#profile`,
    url: PAGE_URL,
    name: `Propietario y Director Editorial de ${SITE_DOMAIN} — Carlos Eden Lingan Borja`,
    inLanguage: "es",
    isPartOf: {
      "@type": "WebSite",
      name: SITE_DOMAIN,
      url: `${SITE_URL}/`,
    },
    mainEntity: {
      "@type": "Person",
      "@id": `${PAGE_URL}#person`,
      name: "Carlos Eden Lingan Borja",
      alternateName: "Charlie Lingan",
      email: "info@charlielingan.com",
      url: "https://charlielingan.com",
      sameAs: ["https://charlielingan.com"],
      jobTitle: "Fundador, Propietario Legal y Director Editorial",
      worksFor: {
        "@type": "Organization",
        name: SITE_DOMAIN,
        url: `${SITE_URL}/`,
      },
      knowsAbout: [
        "Compatibilidad de fundas para iPad y Samsung Galaxy Tab",
        "Accesorios y teclados para Xiaomi Pad, Lenovo Tab y Huawei MatePad",
        "Fundas SleepCover y protectores para Kindle y Kobo",
        "Protectores de pantalla textura papel y lápices digitales",
      ],
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Pantheon Obsidian Editorial Header (Layout Variant 3) */}
      <section className="pantheon-stage border-b border-white/10">
        <div className="pantheon-grid" aria-hidden="true" />
        <div className="wrap relative py-14 sm:py-20">
          <nav className="font-mono text-xs text-slate-400">
            <Link href="/" className="hover:text-white">
              Inicio
            </Link>{" "}
            / <span className="text-[#f3dfb8]">Carlos Eden Lingan Borja</span>
          </nav>

          <div className="mt-6 grid items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#d4a359]">
                Titularidad Verificada · E-E-A-T · {SITE_DOMAIN}
              </p>
              <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
                Carlos Eden Lingan Borja{" "}
                <span className="font-serif font-normal italic text-[#f3dfb8]">
                  — Charlie Lingan
                </span>
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
                Propietario legal, fundador y responsable editorial de{" "}
                <strong className="text-white">{SITE_DOMAIN}</strong>, plataforma en español
                dedicada a verificar medidas exactas y compatibilidad de fundas, teclados,
                protectores de pantalla y lápices para iPad, Samsung Galaxy Tab, Xiaomi,
                Lenovo, Huawei, Kindle y Kobo.
              </p>
            </div>

            <div className="lg:col-span-4">
              <div className="liquid-lens p-5">
                <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#f3dfb8]">
                  Ficha de Responsable
                </p>
                <dl className="mt-3 space-y-2 text-xs text-slate-300">
                  <div className="flex justify-between gap-2 border-b border-white/10 pb-2">
                    <dt className="text-slate-400">Titular legal</dt>
                    <dd className="text-right font-semibold text-white">
                      CARLOS EDEN LINGAN BORJA
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2 border-b border-white/10 pb-2">
                    <dt className="text-slate-400">Nombre público</dt>
                    <dd className="text-right font-semibold text-[#f3dfb8]">Charlie Lingan</dd>
                  </div>
                  <div className="flex justify-between gap-2 border-b border-white/10 pb-2">
                    <dt className="text-slate-400">Domicilio</dt>
                    <dd className="text-right font-medium text-white">{LEGAL_OWNER.address}</dd>
                  </div>
                  <div className="flex justify-between gap-2 pt-1">
                    <dt className="text-slate-400">Correo oficial</dt>
                    <dd className="text-right font-mono text-[#38bdf8]">
                      info@charlielingan.com
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Flow (Layout Variant 3: Identity -> Niche Purpose -> Dark Trajectory Showcase -> Split Official Site & Contact) */}
      <div className="wrap py-12 sm:py-16">
        {/* Section 1: Owner Identity & Compliance */}
        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <span className="inline-block rounded-full border border-[#d4a359]/40 bg-[#f3dfb8]/30 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#a67832]">
                Transparencia Legal
              </span>
              <h2 className="mt-3 font-display text-2xl font-extrabold text-slate-900 sm:text-3xl">
                Quién dirige QueFundaLeQueda.com: titularidad legal y estándar editorial
              </h2>
            </div>
            <div className="space-y-4 text-sm leading-relaxed text-slate-700 sm:text-base lg:col-span-8">
              <p>
                El sitio web <strong>quefundalequeda.com</strong> pertenece en su totalidad a{" "}
                <strong>CARLOS EDEN LINGAN BORJA, más conocido como Charlie Lingan</strong>,
                quien ejerce como fundador, propietario legal y director editorial responsable
                de todos los contenidos, matrices de compatibilidad y guías publicadas bajo este
                dominio.
              </p>
              <p>
                Esta declaración pública responde al compromiso con las políticas de{" "}
                <strong>Google AdSense</strong>, el{" "}
                <strong>Acuerdo Operativo de Amazon Afiliados</strong> (Amazon Associates
                Operating Agreement) y los criterios <strong>E-E-A-T</strong> de Google. Cada
                recomendación de funda, teclado magnético o cristal templado se construye sobre
                tolerancias reales de chasis y códigos oficiales de modelo, manteniendo plena
                independencia frente a fabricantes y tiendas.
              </p>
            </div>
          </div>
        </section>

        {/* Section 2: Niche Purpose */}
        <section className="mt-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#a67832]">
            Propósito Editorial en Accesorios de Precisión
          </span>
          <h2 className="mt-2 font-display text-2xl font-extrabold text-slate-900 sm:text-3xl">
            La razón de ser de QueFundaLeQueda.com en fundas, teclados y lápices para tablets y eReaders
          </h2>
          <div className="mt-5 grid gap-6 md:grid-cols-2">
            <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
              Comprar una funda o un protector de pantalla para una tablet o lector electrónico
              parece sencillo hasta que llegan las diferencias invisibles entre generaciones: un
              iPad Air de 11&quot; con cámara frontal horizontal frente a modelos previos, un
              Samsung Galaxy Tab S9 FE con medio milímetro adicional de grosor, una Xiaomi Pad 7
              que cambia de formato 16:10 a 3:2, o un Kindle Paperwhite de 12ª generación que
              crece a 7 pulgadas y deja inutilizables las fundas anteriores.
            </p>
            <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
              QueFundaLeQueda.com se creó para evitar ese ciclo de compras equivocadas y
              devoluciones innecesarias. Reunimos códigos oficiales (Axxxx, SM-X, TBxxxFU y
              prefijos de Kindle y Kobo), comprobamos recortes de altavoces, carga magnética del
              lápiz, sensores Auto Sleep/Wake y distribución de teclado en español, ayudando a
              cada lector a elegir con datos claros, análisis honesto y soluciones prácticas que
              ahorran tiempo y dinero.
            </p>
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/buscador/"
              className="inline-flex items-center rounded-full bg-[#090b10] px-5 py-2.5 font-display text-sm font-bold text-[#f3dfb8] transition-colors hover:bg-[#182032]"
            >
              Consultar Buscador de Compatibilidad
            </Link>
            <Link
              href="/sobre-nosotros/"
              className="inline-flex items-center rounded-full border border-slate-300 bg-[#f8f7f4] px-5 py-2.5 font-display text-sm font-bold text-slate-800 transition-colors hover:border-[#d4a359]"
            >
              Conocer Nuestra Metodología
            </Link>
          </div>
        </section>

        {/* Section 3: Dark Obsidian Business Trajectory Showcase */}
        <section className="mt-8 rounded-3xl border border-slate-800 bg-[#090b10] p-6 text-slate-200 shadow-xl sm:p-10">
          <div className="max-w-3xl">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#d4a359]">
              Credenciales Empresariales del Fundador
            </span>
            <h2 className="mt-2 font-display text-2xl font-extrabold text-white sm:text-3xl">
              Trayectoria emprendedora de Charlie Lingan que respalda a QueFundaLeQueda.com
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
              Detrás de la arquitectura editorial de QueFundaLeQueda.com hay una trayectoria real
              como emprendedor digital y constructor de marcas consolidadas, enfocada en crear
              negocios sostenibles, plataformas útiles y marcas reconocibles en distintos
              sectores comerciales y digitales.
            </p>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-[#111622] p-6">
              <div className="gilt-laurel-ring font-display text-lg font-extrabold text-[#f3dfb8]">
                YM
              </div>
              <h3 className="mt-4 font-display text-xl font-bold text-white">You Minox</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                Referencia empresarial en el impulso de proyectos digitales, medios temáticos y
                estrategias de crecimiento orgánico lideradas por Charlie Lingan.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#111622] p-6">
              <div className="gilt-laurel-ring font-display text-lg font-extrabold text-[#f3dfb8]">
                VZ
              </div>
              <h3 className="mt-4 font-display text-xl font-bold text-white">Venzzio</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                Marca propia dentro de la trayectoria de construcción de negocios, identidad
                comercial y posicionamiento desarrollada por el titular.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#111622] p-6">
              <div className="gilt-laurel-ring font-display text-lg font-extrabold text-[#f3dfb8]">
                PF
              </div>
              <h3 className="mt-4 font-display text-xl font-bold text-white">Proflimsa</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                Empresa vinculada a la experiencia en dirección operativa, desarrollo de marca y
                consolidación comercial fuera y dentro del entorno digital.
              </p>
            </div>
          </div>
        </section>

        {/* Section 4 & 5: Split Reference + Direct Contact */}
        <div className="mt-8 grid gap-8 md:grid-cols-2">
          <section className="tech-card p-6 sm:p-8">
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#a67832]">
              Sitio Oficial del Propietario
            </span>
            <h2 className="mt-2 font-display text-xl font-extrabold text-slate-900 sm:text-2xl">
              Portal personal del fundador de QueFundaLeQueda.com
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-700 sm:text-base">
              Para conocer en mayor profundidad el recorrido profesional del titular, revisar sus
              iniciativas actuales y verificar la autoría de sus proyectos web, puedes visitar la{" "}
              <a
                href="https://charlielingan.com"
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-[#a67832] underline decoration-[#d4a359] decoration-2 underline-offset-2 hover:text-[#090b10]"
              >
                web oficial de Charlie Lingan
              </a>
              , espacio central donde documenta su actividad como emprendedor y creador digital.
            </p>
          </section>

          <section className="tech-card border-[#d4a359]/35 bg-gradient-to-br from-white to-[#f3dfb8]/20 p-6 sm:p-8">
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#a67832]">
              Atención Editorial y Comercial
            </span>
            <h2 className="mt-2 font-display text-xl font-extrabold text-slate-900 sm:text-2xl">
              Canal de contacto para reportar códigos de tablet o escribir a QueFundaLeQueda.com
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-700 sm:text-base">
              Si tienes dudas sobre el código exacto de tu iPad, Galaxy Tab, Xiaomi, Lenovo,
              Huawei, Kindle o Kobo, deseas proponer una corrección técnica o enviar una consulta
              comercial, escríbenos directamente a{" "}
              <a
                href="mailto:info@charlielingan.com"
                className="font-bold text-slate-900 underline decoration-[#d4a359] decoration-2 underline-offset-2 hover:text-[#a67832]"
              >
                info@charlielingan.com
              </a>
              .
            </p>
            <div className="mt-5">
              <a
                href="mailto:info@charlielingan.com"
                className="inline-flex items-center rounded-full bg-[#d4a359] px-5 py-2.5 font-display text-sm font-bold text-[#090b10] transition-colors hover:bg-[#c19147]"
              >
                Escribir a info@charlielingan.com
              </a>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
