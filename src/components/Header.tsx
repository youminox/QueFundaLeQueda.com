"use client";

import { useState } from "react";
import Link from "next/link";
import { CLUSTERS, SITE_DOMAIN } from "@/lib/site";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#090b10]/92 text-white backdrop-blur-xl">
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5 font-display text-base font-extrabold tracking-tight">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#d4a359]/60 bg-[#d4a359]/15 text-sm text-[#f3dfb8]">
            QF
          </span>
          <span>
            QueFunda<span className="text-[#d4a359]">LeQueda</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-5 text-xs font-semibold text-slate-300 lg:flex" aria-label="Navegación principal">
          <Link href="/buscador/" className="rounded-lg bg-white/10 px-3 py-1.5 text-[#f3dfb8] hover:bg-white/15">
            Buscador Interactivo
          </Link>
          <Link href="/fundas-ipad/" className="hover:text-white">iPad</Link>
          <Link href="/fundas-samsung-tab/" className="hover:text-white">Samsung</Link>
          <Link href="/fundas-xiaomi-pad/" className="hover:text-white">Xiaomi</Link>
          <Link href="/fundas-lenovo-huawei/" className="hover:text-white">Lenovo &amp; Huawei</Link>
          <Link href="/fundas-kindle/" className="hover:text-white">Kindle</Link>
          <Link href="/fundas-kobo-ereaders/" className="hover:text-white">Kobo</Link>
          <Link href="/guias/" className="hover:text-white">Todas las Guías</Link>
        </nav>

        <button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 px-3 py-1.5 text-xs font-semibold text-white lg:hidden"
          aria-expanded={menuOpen}
          aria-label="Abrir menú"
        >
          {menuOpen ? "Cerrar" : "Menú"}
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-white/10 bg-[#0d1018] px-5 py-4 lg:hidden">
          <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">{SITE_DOMAIN}</p>
          <div className="mt-3 grid gap-2 text-sm font-semibold">
            <Link href="/buscador/" onClick={() => setMenuOpen(false)} className="rounded-lg bg-[#d4a359]/15 px-3 py-2 text-[#f3dfb8]">
              Buscador Interactivo de Compatibilidad
            </Link>
            {CLUSTERS.map((c) => (
              <Link
                key={c.id}
                href={`/${c.id}/`}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-2 text-slate-200 hover:bg-white/5"
              >
                {c.icon} {c.shortName}
              </Link>
            ))}
            <Link href="/guias/" onClick={() => setMenuOpen(false)} className="rounded-lg px-3 py-2 text-slate-200 hover:bg-white/5">
              Todas las Guías
            </Link>
            <Link href="/sobre-nosotros/" onClick={() => setMenuOpen(false)} className="rounded-lg px-3 py-2 text-slate-400 hover:bg-white/5">
              Sobre Nosotros y Metodología
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
