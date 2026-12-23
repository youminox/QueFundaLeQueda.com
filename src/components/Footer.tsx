import Link from "next/link";
import { CLUSTERS, LEGAL_OWNER, SITE_DOMAIN } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-slate-200 bg-[#090b10] text-slate-300">
      <div className="wrap py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <Link href="/" className="font-display text-xl font-extrabold text-white">
              QueFunda<span className="text-[#d4a359]">LeQueda</span>.com
            </Link>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-400">
              Guía independiente en español especializada en compatibilidad real de fundas, teclados, protectores de pantalla, lápices digitales y soportes para tablets y lectores electrónicos en España y Latinoamérica.
            </p>
            <p className="mt-4 max-w-md text-xs leading-relaxed text-slate-500">
              Aviso de afiliados: En calidad de Afiliado de Amazon, {SITE_DOMAIN} obtiene ingresos por las compras adscritas que cumplen los requisitos aplicables (Amazon.es y Amazon.com), sin ningún coste adicional para el usuario.
            </p>
          </div>

          <div>
            <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-[#f3dfb8]">
              Categorías
            </h3>
            <ul className="mt-3.5 space-y-2 text-sm">
              {CLUSTERS.map((c) => (
                <li key={c.id}>
                  <Link href={`/${c.id}/`} className="text-slate-400 hover:text-white">
                    {c.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-[#f3dfb8]">
              Legal y Confianza
            </h3>
            <ul className="mt-3.5 space-y-2 text-sm">
              <li><Link href="/buscador/" className="text-slate-400 hover:text-white">Buscador Interactivo</Link></li>
              <li><Link href="/guias/" className="text-slate-400 hover:text-white">Índice de Guías</Link></li>
              <li><Link href="/sobre-nosotros/" className="text-slate-400 hover:text-white">Sobre Nosotros y Metodología</Link></li>
              <li><Link href="/aviso-de-afiliados/" className="text-slate-400 hover:text-white">Aviso de Afiliados Amazon</Link></li>
              <li><Link href="/politica-de-privacidad/" className="text-slate-400 hover:text-white">Política de Privacidad</Link></li>
              <li><Link href="/terminos-y-condiciones/" className="text-slate-400 hover:text-white">Términos y Condiciones</Link></li>
              <li><Link href="/aviso-legal/" className="text-slate-400 hover:text-white">Aviso Legal y Contacto</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-slate-400">
          <p>
            © 2026 {SITE_DOMAIN} · Esta web es Propiedad de{" "}
            <Link
              href="/carlos-eden-lingan-borja/"
              className="font-semibold text-[#f3dfb8] underline decoration-[#d4a359]/60 underline-offset-2 transition-colors hover:text-white"
            >
              CARLOS EDEN LINGAN BORJA
            </Link>
            . Contacto:{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`} className="underline hover:text-slate-200">
              {LEGAL_OWNER.email}
            </a>
          </p>
          <p className="font-mono text-[11px] text-slate-500">
            Apple, Samsung, Xiaomi, Lenovo, Huawei, Kindle y Kobo son marcas registradas de sus respectivos titulares.
          </p>
        </div>
      </div>
    </footer>
  );
}
