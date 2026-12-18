import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: "Aviso de Afiliados de Amazon",
  description: `Declaración de transparencia y participación en el Programa de Afiliados de Amazon de ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/aviso-de-afiliados/` },
};

export default function AvisoAfiliadosPage() {
  return (
    <div className="wrap max-w-4xl py-12 sm:py-16">
      <nav className="font-mono text-xs text-slate-500">
        <Link href="/" className="hover:text-slate-900">Inicio</Link> / Aviso de Afiliados
      </nav>
      <h1 className="mt-4 font-display text-3xl font-extrabold text-slate-900 sm:text-4xl">
        Aviso de Afiliados de Amazon
      </h1>
      <div className="prose-qflq mt-6 rounded-3xl border border-slate-200 bg-white p-6 sm:p-10">
        <p>
          <strong>En calidad de Afiliado de Amazon, {SITE_DOMAIN} obtiene ingresos por las compras adscritas que cumplen los requisitos aplicables.</strong>
        </p>
        <p>
          {SITE_DOMAIN}, propiedad de <strong>{LEGAL_OWNER.name}</strong> ({LEGAL_OWNER.address}, contacto:{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="underline">{LEGAL_OWNER.email}</a>), participa en el Programa de Afiliados de Amazon UE (<code>amazon.es</code>) y en el Programa de Afiliados de Amazon Services LLC (<code>amazon.com</code>), diseñados para ofrecer a sitios web un modo de obtener comisiones por publicidad mediante enlaces a Amazon.
        </p>
        <h2>¿Tiene algún coste adicional para ti?</h2>
        <p>
          No. El precio que pagas en Amazon es exactamente el mismo que si accedieras directamente sin utilizar nuestros enlaces. Estas comisiones permiten mantener gratuito el buscador interactivo de compatibilidad, el chat de asistencia y nuestras guías técnicas actualizadas.
        </p>
        <h2>Sobre precios y marcas</h2>
        <p>
          Los rangos de precio orientativos mencionados en nuestras reseñas pueden variar en cualquier momento en Amazon. Amazon y el logotipo de Amazon son marcas comerciales de Amazon.com, Inc. o de sus filiales.
        </p>
      </div>
    </div>
  );
}
