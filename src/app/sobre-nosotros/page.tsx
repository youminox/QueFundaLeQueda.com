import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: "Sobre Nosotros y Metodología Editorial",
  description: `Conoce quién está detrás de ${SITE_DOMAIN} y cómo verificamos medidas en milímetros, códigos de modelo y compatibilidad real de fundas y accesorios.`,
  alternates: { canonical: `${SITE_URL}/sobre-nosotros/` },
};

export default function SobreNosotrosPage() {
  return (
    <div className="wrap max-w-4xl py-12 sm:py-16">
      <nav className="font-mono text-xs text-slate-500">
        <Link href="/" className="hover:text-slate-900">Inicio</Link> / Sobre Nosotros
      </nav>
      <h1 className="mt-4 font-display text-3xl font-extrabold text-slate-900 sm:text-5xl">
        Sobre Nosotros y Metodología Editorial
      </h1>
      <p className="mt-4 text-lg text-slate-600">
        <strong>{SITE_DOMAIN}</strong> nace con un objetivo práctico: eliminar la frustración y las devoluciones al comprar fundas, teclados, protectores de pantalla y lápices digitales para tablets y lectores electrónicos en España y Latinoamérica.
      </p>

      <div className="prose-qflq mt-8 space-y-6 rounded-3xl border border-slate-200 bg-white p-6 sm:p-10">
        <section>
          <h2 className="mt-0">Cómo investigamos y evaluamos la compatibilidad</h2>
          <p>
            Antes de publicar una comparativa o guía de compatibilidad en {SITE_DOMAIN}, nuestro equipo contrasta cuatro variables técnicas verificables:
          </p>
          <ul className="list-disc space-y-2 pl-5 text-slate-700">
            <li><strong>Códigos oficiales de chasis:</strong> referenciamos los identificadores grabados por cada fabricante (códigos <code>Axxxx</code> en Apple iPad, <code>SM-Xxxx</code>/<code>SM-Pxxx</code> en Samsung Galaxy Tab, <code>TBxxxFU</code> en Lenovo y prefijos de serie en Amazon Kindle y Kobo).</li>
            <li><strong>Dimensiones y tolerancias en milímetros:</strong> una diferencia de 0.6 mm en grosor (como entre Galaxy Tab S9 y Tab S9 FE) o un cambio de relación de aspecto (Xiaomi Pad 6 en 16:10 frente a Pad 7 en 3:2) impide que una carcasa rígida ajuste correctamente.</li>
            <li><strong>Recortes de cámara, micrófonos e imanes:</strong> revisamos la posición del módulo fotográfico, botones Touch ID, altavoces y la compatibilidad del sensor Hall (<em>Auto Sleep/Wake</em>) y matrices magnéticas para no interferir con lápices Wacom EMR (S Pen / Kindle Scribe) ni con la carga inalámbrica del Apple Pencil Pro.</li>
            <li><strong>Selección de marcas reales en Amazon:</strong> priorizamos fabricantes con historial comprobable de ajuste y disponibilidad en <code>amazon.es</code> y <code>amazon.com</code> (Logitech, ESR, Zugu, Spigen, JETech, OtterBox, Supcase, Paperlike, Bellemond, CoBak, MoKo, Fintie, TUDIA, Tomtoc, Dexnor, Nillkin, Metapen, Lamicall y Ugreen).</li>
          </ul>
        </section>

        <section>
          <h2>Independencia y transparencia</h2>
          <p>
            Este sitio web es propiedad de <strong>{LEGAL_OWNER.name}</strong>, domiciliado en <strong>{LEGAL_OWNER.address}</strong>. {SITE_DOMAIN} se financia mediante publicidad (Google AdSense) y enlaces del Programa de Afiliados de Amazon. Ninguna marca paga por alterar nuestro veredicto o por ocultar incompatibilidades físicas.
          </p>
          <p>
            Si detectas un código de modelo nuevo o deseas enviarnos una consulta editorial, escríbenos a{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`} className="font-semibold text-slate-900 underline">
              {LEGAL_OWNER.email}
            </a>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
