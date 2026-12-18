import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: "Términos y Condiciones",
  description: `Términos y condiciones de uso del portal informativo y comparativo ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/terminos-y-condiciones/` },
};

export default function TerminosPage() {
  return (
    <div className="wrap max-w-4xl py-12 sm:py-16">
      <nav className="font-mono text-xs text-slate-500">
        <Link href="/" className="hover:text-slate-900">Inicio</Link> / Términos y Condiciones
      </nav>
      <h1 className="mt-4 font-display text-3xl font-extrabold text-slate-900 sm:text-4xl">
        Términos y Condiciones de Uso
      </h1>
      <div className="prose-qflq mt-6 rounded-3xl border border-slate-200 bg-white p-6 sm:p-10">
        <p><strong>Última actualización:</strong> 18 de diciembre de 2026.</p>
        <h2>1. Titularidad y aceptación</h2>
        <p>
          El acceso y uso de <strong>{SITE_DOMAIN}</strong> implica la aceptación de estos términos. Este sitio web es propiedad de <strong>{LEGAL_OWNER.name}</strong>, domiciliado en <strong>{LEGAL_OWNER.address}</strong>, correo electrónico{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="underline">{LEGAL_OWNER.email}</a>.
        </p>
        <h2>2. Naturaleza del contenido</h2>
        <p>
          {SITE_DOMAIN} ofrece guías informativas, tablas comparativas, un buscador interactivo de compatibilidad y un asistente virtual orientativo sobre fundas, protectores y accesorios para tablets y lectores electrónicos. Aunque verificamos las medidas y códigos de modelo con el máximo rigor, {SITE_DOMAIN} no vende productos directamente ni gestiona envíos, garantías o devoluciones.
        </p>
        <h2>3. Precios y disponibilidad en tiendas de terceros</h2>
        <p>
          Las compras se completan exclusivamente en Amazon.es o Amazon.com. El precio final, disponibilidad, impuestos y condiciones de envío aplicables son los mostrados en la página oficial de Amazon en el momento de realizar el pedido.
        </p>
        <h2>4. Propiedad intelectual</h2>
        <p>
          Todos los textos, compilaciones de compatibilidad, diseño visual e imágenes editoriales propias de {SITE_DOMAIN} están protegidos por derechos de autor. Las marcas Apple, iPad, Samsung, Galaxy Tab, Xiaomi, Redmi, Lenovo, Huawei, Amazon, Kindle y Kobo pertenecen a sus respectivos propietarios y se mencionan únicamente con fines descriptivos de compatibilidad.
        </p>
      </div>
    </div>
  );
}
