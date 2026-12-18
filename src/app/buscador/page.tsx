import type { Metadata } from "next";
import Link from "next/link";
import CompatibilityFinder from "@/components/CompatibilityFinder";
import AmazonProductCard from "@/components/AmazonProductCard";
import { FEATURED_AMAZON_CATALOG } from "@/lib/amazon";
import { SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Buscador Interactivo de Fundas Compatibles`,
  description: `Selecciona la marca, modelo, generación, tamaño o escribe el código trasero de tu tablet o Kindle para ver qué funda le queda exactamente en ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/buscador/` },
  robots: { index: true, follow: true },
};

export default function BuscadorPage() {
  return (
    <div className="pb-16">
      <section className="pantheon-stage py-10 sm:py-14">
        <div className="pantheon-grid" aria-hidden="true" />
        <div className="wrap relative z-10 max-w-3xl">
          <nav className="flex items-center gap-2 font-mono text-xs text-slate-400">
            <Link href="/" className="hover:text-white">Inicio</Link>
            <span>/</span>
            <span className="text-[#f3dfb8]">Buscador Interactivo</span>
          </nav>
          <h1 className="mt-4 font-display text-3xl font-extrabold text-white sm:text-5xl">
            Buscador de compatibilidad de fundas y accesorios
          </h1>
          <p className="mt-3 text-base text-slate-300">
            Verifica códigos oficiales (Apple Axxxx, Samsung SM-Xxxx, Lenovo TBxxxFU, Kindle y Kobo) y descubre en segundos qué fundas, teclados, protectores y lápices encajan sin devoluciones.
          </p>
        </div>
      </section>

      <div className="wrap mt-8 space-y-10">
        <CompatibilityFinder />
        <AmazonProductCard product={FEATURED_AMAZON_CATALOG["fundas-ipad"]} />
      </div>
    </div>
  );
}
