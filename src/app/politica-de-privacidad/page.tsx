import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: "Política de Privacidad",
  description: `Política de privacidad y protección de datos personales de ${SITE_DOMAIN}, titularidad de ${LEGAL_OWNER.name}.`,
  alternates: { canonical: `${SITE_URL}/politica-de-privacidad/` },
};

export default function PrivacidadPage() {
  return (
    <div className="wrap max-w-4xl py-12 sm:py-16">
      <nav className="font-mono text-xs text-slate-500">
        <Link href="/" className="hover:text-slate-900">Inicio</Link> / Política de Privacidad
      </nav>
      <h1 className="mt-4 font-display text-3xl font-extrabold text-slate-900 sm:text-4xl">
        Política de Privacidad
      </h1>
      <div className="prose-qflq mt-6 rounded-3xl border border-slate-200 bg-white p-6 sm:p-10">
        <p><strong>Última actualización:</strong> 18 de diciembre de 2026.</p>
        <h2>1. Responsable del tratamiento</h2>
        <p>
          El sitio web <strong>{SITE_DOMAIN}</strong> pertenece a <strong>{LEGAL_OWNER.name}</strong>, domiciliado en <strong>{LEGAL_OWNER.address}</strong>, con correo electrónico de contacto{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="underline">{LEGAL_OWNER.email}</a>.
        </p>
        <h2>2. Datos recopilados y finalidad</h2>
        <p>
          En {SITE_DOMAIN} no solicitamos registro obligatorio ni datos bancarios. Únicamente se procesan: (a) datos técnicos anónimos de navegación y cookies de terceros (Google AdSense) para mostrar anuncios relevantes, (b) la zona horaria o idioma local del navegador de forma local en tu dispositivo para sugerir la tienda Amazon correspondiente (España o USA/Latam) y guardar tu preferencia en <code>localStorage</code>, y (c) los mensajes que decidas enviar voluntariamente a través del chat de asistencia en línea o por correo electrónico para resolver tu consulta sobre compatibilidad de fundas y accesorios.
        </p>
        <h2>3. Cookies y publicidad (Google AdSense y Amazon)</h2>
        <p>
          Google, como proveedor asociado, utiliza cookies para publicar anuncios basados en las visitas anteriores del usuario a este u otros sitios web. Puedes gestionar o desactivar la publicidad personalizada en la configuración de anuncios de Google. Al hacer clic en un enlace hacia Amazon.es o Amazon.com, Amazon puede instalar cookies de seguimiento conforme a su propia política de privacidad.
        </p>
        <h2>4. Derechos del usuario</h2>
        <p>
          Puedes solicitar el acceso, rectificación o eliminación de cualquier consulta enviada a través del chat o correo electrónico escribiendo a{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="underline">{LEGAL_OWNER.email}</a>.
        </p>
      </div>
    </div>
  );
}
