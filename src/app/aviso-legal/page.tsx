import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: "Aviso Legal y Contacto",
  description: `Datos legales del titular y canal de contacto oficial de ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/aviso-legal/` },
};

export default function AvisoLegalPage() {
  return (
    <div className="wrap max-w-4xl py-12 sm:py-16">
      <nav className="font-mono text-xs text-slate-500">
        <Link href="/" className="hover:text-slate-900">Inicio</Link> / Aviso Legal y Contacto
      </nav>
      <h1 className="mt-4 font-display text-3xl font-extrabold text-slate-900 sm:text-4xl">
        Aviso Legal y Contacto
      </h1>
      <div className="prose-qflq mt-6 rounded-3xl border border-slate-200 bg-white p-6 sm:p-10">
        <h2>Datos identificativos del titular</h2>
        <ul className="list-disc space-y-2 pl-5 text-slate-700">
          <li><strong>Sitio web:</strong> {SITE_DOMAIN} ({SITE_URL})</li>
          <li><strong>Titular:</strong> {LEGAL_OWNER.name}</li>
          <li><strong>Domicilio:</strong> {LEGAL_OWNER.address}</li>
          <li><strong>Correo electrónico:</strong>{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`} className="font-semibold text-slate-900 underline">
              {LEGAL_OWNER.email}
            </a>
          </li>
        </ul>
        <h2>Contacto editorial y soporte</h2>
        <p>
          Para consultas sobre compatibilidad de modelos no listados, correcciones técnicas, privacidad o colaboraciones editoriales, escríbenos directamente a{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="font-semibold text-slate-900 underline">
            {LEGAL_OWNER.email}
          </a>
          . También puedes utilizar el chat en línea ubicado en la esquina inferior derecha de cualquier página.
        </p>
      </div>
    </div>
  );
}
