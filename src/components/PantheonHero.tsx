"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { openChat, selectDeviceInFinder } from "@/lib/chat-constants";

interface PantheonLens {
  id: string;
  index: string;
  brand: string;
  device: string;
  code: string;
  size: string;
  icon: string;
  highlight: string;
  verdict: string;
  topMatch: string;
  searchQuery: string;
  clusterSlug: string;
}

const PANTHEON_LENSES: PantheonLens[] = [
  {
    id: "ipad-a16",
    index: "01",
    brand: "Apple",
    device: "iPad 10ª / A16 (11ª)",
    code: "A2696 · A3354",
    size: "10.9\" / 11\"",
    icon: "📱",
    highlight: "Mismo chasis exacto",
    verdict: "248.6 × 179.5 × 7.0 mm. Comparten fundas y teclados al 100%.",
    topMatch: "Logitech Combo Touch · ESR Rebound",
    searchQuery: "A3354",
    clusterSlug: "fundas-ipad",
  },
  {
    id: "ipad-air-m3",
    index: "02",
    brand: "Apple",
    device: "iPad Air 11\" M2/M3",
    code: "A2902 · A3266",
    size: "11\"",
    icon: "✨",
    highlight: "Apple Pencil Pro",
    verdict: "No compatible con Apple Pencil 2ª Gen por cámara horizontal.",
    topMatch: "ESR Shift Magnetic · Zugu Case",
    searchQuery: "A2902",
    clusterSlug: "fundas-ipad",
  },
  {
    id: "ipad-pro-m4",
    index: "03",
    brand: "Apple",
    device: "iPad Pro 11\" / 13\" M4",
    code: "A2836 · A2925",
    size: "11\" / 13\"",
    icon: "💎",
    highlight: "5.1–5.3 mm OLED",
    verdict: "Chasis exclusivo. Ninguna funda de iPad Pro anterior encaja.",
    topMatch: "Magic Keyboard M4 · Pitaka MagEZ",
    searchQuery: "A2836",
    clusterSlug: "fundas-ipad",
  },
  {
    id: "tab-s9-fe",
    index: "04",
    brand: "Samsung",
    device: "Galaxy Tab S9 FE",
    code: "SM-X510 · X516",
    size: "10.9\"",
    icon: "📐",
    highlight: "0.6 mm más gruesa",
    verdict: "No compres fundas rígidas de Tab S9 normal: cambia el grosor.",
    topMatch: "Smart Book Cover · Spigen Rugged",
    searchQuery: "SM-X510",
    clusterSlug: "fundas-samsung-tab",
  },
  {
    id: "tab-s10-ultra",
    index: "05",
    brand: "Samsung",
    device: "Galaxy Tab S10+ / Ultra",
    code: "SM-X820 · X920",
    size: "12.4\" / 14.6\"",
    icon: "🖥️",
    highlight: "Aro de cámara mayor",
    verdict: "Mismas medidas que S9+/Ultra con bisel de cámara más amplio.",
    topMatch: "Spigen Tough Armor · Dexnor",
    searchQuery: "SM-X820",
    clusterSlug: "fundas-samsung-tab",
  },
  {
    id: "xiaomi-pad-7",
    index: "06",
    brand: "Xiaomi / Redmi",
    device: "Xiaomi Pad 7 / 7 Pro",
    code: "2410CRP4CG",
    size: "11.2\" (3:2)",
    icon: "⚡",
    highlight: "Cambio de formato",
    verdict: "Incompatible con Pad 6 (16:10). Focus Pen magnético arriba.",
    topMatch: "Xiaomi Keyboard · Nillkin Bumper",
    searchQuery: "Pad 7",
    clusterSlug: "fundas-xiaomi-pad",
  },
  {
    id: "lenovo-m11",
    index: "07",
    brand: "Lenovo",
    device: "Lenovo Tab M11",
    code: "TB330FU",
    size: "11\"",
    icon: "🛡️",
    highlight: "Distinta a M10 Plus",
    verdict: "Comparte molde con Tab K11, no con M10 Plus 3ª Gen (10.61\").",
    topMatch: "Fintie Folio · MoKo Kids EVA",
    searchQuery: "TB330FU",
    clusterSlug: "fundas-lenovo-huawei",
  },
  {
    id: "kindle-pw12",
    index: "08",
    brand: "Amazon Kindle",
    device: "Paperwhite 12ª / Colorsoft",
    code: "SA568B · SA569P",
    size: "7\" E-Ink",
    icon: "📖",
    highlight: "Comparten chasis 7\"",
    verdict: "No le quedan fundas de Paperwhite 11ª Gen (6.8\").",
    topMatch: "Oficial Amazon · CoBak · Fintie",
    searchQuery: "SA568B",
    clusterSlug: "fundas-kindle",
  },
  {
    id: "kobo-libra-colour",
    index: "09",
    brand: "Kobo",
    device: "Kobo Libra Colour",
    code: "N428",
    size: "7\" Color",
    icon: "📚",
    highlight: "Kobo Stylus 2",
    verdict: "Incompatible con Kobo Libra 2 (N418). Puerto USB-C desplazado.",
    topMatch: "Notebook SleepCover · TUDIA FLIP",
    searchQuery: "N428",
    clusterSlug: "fundas-kobo-ereaders",
  },
];

export default function PantheonHero({ publishedCount }: { publishedCount: number }) {
  const stageRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [activeLens, setActiveLens] = useState<PantheonLens>(PANTHEON_LENSES[0]);
  const [dragOffset, setDragOffset] = useState(0);
  const dragState = useRef({ dragging: false, startX: 0, baseOffset: 0, velocity: 0 });
  const scrollState = useRef({ lastY: 0, bend: 0 });

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const onPointerMove = (e: PointerEvent) => {
      const rect = stage.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      stage.style.setProperty("--mx", `${x.toFixed(1)}%`);
      stage.style.setProperty("--my", `${y.toFixed(1)}%`);
    };

    stage.addEventListener("pointermove", onPointerMove, { passive: true });
    if (reduced) {
      return () => stage.removeEventListener("pointermove", onPointerMove);
    }

    scrollState.current.lastY = window.scrollY;
    let rafId = 0;

    const tick = () => {
      const currentY = window.scrollY;
      const dy = currentY - scrollState.current.lastY;
      scrollState.current.lastY = currentY;

      // Scroll-driven convex/concave lens bend + drag inertia
      const targetBend = Math.max(-18, Math.min(18, dy * 0.42 + dragState.current.velocity * 0.35));
      scrollState.current.bend += (targetBend - scrollState.current.bend) * 0.14;
      dragState.current.velocity *= 0.9;

      const track = trackRef.current;
      if (track) {
        const trackRect = track.getBoundingClientRect();
        const centerX = trackRect.left + trackRect.width / 2;
        const bend = scrollState.current.bend;

        cardRefs.current.forEach((card) => {
          if (!card) return;
          const r = card.getBoundingClientRect();
          const cardCenter = r.left + r.width / 2;
          const norm = Math.max(-1.4, Math.min(1.4, (cardCenter - centerX) / (trackRect.width * 0.55 || 1)));
          const dist = Math.abs(norm);
          const scale = 1.03 - dist * 0.085;
          const arcY = (dist * dist) * 18 + norm * norm * bend * 0.6;
          const rotY = norm * -11 + bend * norm * 0.35;
          const rotX = -bend * 0.25;
          card.style.transform = `perspective(1000px) translate3d(0, ${arcY.toFixed(1)}px, 0) rotateY(${rotY.toFixed(2)}deg) rotateX(${rotX.toFixed(2)}deg) scale3d(${scale.toFixed(3)}, ${scale.toFixed(3)}, 1)`;
        });
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      stage.removeEventListener("pointermove", onPointerMove);
    };
  }, []);

  const shiftGallery = (delta: number) => {
    dragState.current.velocity = delta > 0 ? 14 : -14;
    setDragOffset((prev) => Math.max(-680, Math.min(680, prev + delta)));
  };

  return (
    <section ref={stageRef} className="pantheon-stage pt-10 pb-14 sm:pt-14 sm:pb-20">
      <div className="pantheon-grid" aria-hidden="true" />

      <div className="wrap relative z-10">
        {/* Top Metadata Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-5">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#d4a359]/45 bg-[#d4a359]/10 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#f3dfb8]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#38bdf8]" />
              Bóveda Óptica de Compatibilidad
            </span>
            <span className="font-mono text-[11px] text-slate-400">
              {publishedCount} guías activas verificadas · 36+ chasis en mm
            </span>
          </div>
          <div className="font-mono text-[11px] text-slate-400">
            España (<span className="text-[#f3dfb8]">Amazon.es</span>) · USA &amp; Latam (<span className="text-[#38bdf8]">Amazon.com</span>)
          </div>
        </div>

        {/* Main Hero Headline */}
        <div className="mx-auto mt-10 max-w-4xl text-center">
          <h1 className="font-display text-4xl font-extrabold tracking-tight text-white sm:text-6xl">
            ¿Qué funda{" "}
            <span className="font-serif font-normal italic text-[#f3dfb8]">realmente</span>{" "}
            le queda a tu tablet o eReader?
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Evita devoluciones en Amazon. Comprueba al milímetro el código trasero{" "}
            <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-xs text-[#f3dfb8]">Axxxx</code>,{" "}
            <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-xs text-[#f3dfb8]">SM-Xxxx</code> o{" "}
            <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-xs text-[#f3dfb8]">TBxxxFU</code>{" "}
            para Apple iPad, Samsung Galaxy Tab, Xiaomi, Lenovo, Huawei, Kindle y Kobo.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
            <a
              href="#buscador"
              className="inline-flex items-center gap-2 rounded-xl bg-[#d4a359] px-6 py-3.5 font-display text-sm font-extrabold text-[#090b10] shadow-lg shadow-[#d4a359]/25 transition-transform hover:-translate-y-0.5 hover:bg-[#e7c183]"
            >
              Abrir Buscador Interactivo
              <span aria-hidden="true">↓</span>
            </a>
            <button
              type="button"
              onClick={() => openChat("Hola, quiero saber qué funda le queda exactamente a mi dispositivo:")}
              className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-5 py-3.5 font-display text-sm font-semibold text-white backdrop-blur-md transition-colors hover:border-[#38bdf8]/60 hover:bg-white/10"
            >
              Preguntar por Chat IA
            </button>
            <Link
              href="/guias/"
              className="inline-flex items-center gap-1.5 px-4 py-3 font-mono text-xs font-semibold text-slate-300 underline decoration-white/25 underline-offset-4 hover:text-white"
            >
              Explorar todas las guías →
            </Link>
          </div>
        </div>
      </div>

      {/* Revolving / Bowing Liquid-Glass Lens Wall (Pantheon Signature) */}
      <div className="relative z-10 mt-12">
        <div className="wrap mb-4 flex items-center justify-between">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-slate-400">
            Desliza o pulsa una lente para inspeccionar compatibilidad
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => shiftGallery(260)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white hover:border-[#d4a359] hover:bg-white/10"
              aria-label="Desplazar lentes a la izquierda"
            >
              ←
            </button>
            <button
              type="button"
              onClick={() => shiftGallery(-260)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white hover:border-[#d4a359] hover:bg-white/10"
              aria-label="Desplazar lentes a la derecha"
            >
              →
            </button>
          </div>
        </div>

        <div
          ref={trackRef}
          className="flex items-stretch justify-start gap-5 overflow-x-auto px-6 pb-8 pt-3 sm:justify-center sm:overflow-visible sm:px-0"
          style={{ scrollbarWidth: "none" }}
          onPointerDown={(e) => {
            dragState.current.dragging = true;
            dragState.current.startX = e.clientX;
            dragState.current.baseOffset = dragOffset;
          }}
          onPointerMove={(e) => {
            if (!dragState.current.dragging) return;
            const dx = e.clientX - dragState.current.startX;
            dragState.current.velocity = dx * 0.08;
            setDragOffset(Math.max(-680, Math.min(680, dragState.current.baseOffset + dx)));
          }}
          onPointerUp={() => {
            dragState.current.dragging = false;
          }}
          onPointerLeave={() => {
            dragState.current.dragging = false;
          }}
        >
          <div
            className="flex items-stretch gap-5 transition-transform duration-300 ease-out"
            style={{ transform: `translate3d(${dragOffset}px, 0, 0)` }}
          >
            {PANTHEON_LENSES.map((lens, idx) => {
              const isActive = activeLens.id === lens.id;
              return (
                <button
                  key={lens.id}
                  ref={(el) => {
                    cardRefs.current[idx] = el;
                  }}
                  type="button"
                  onClick={() => setActiveLens(lens)}
                  className={`liquid-lens group w-[230px] shrink-0 p-5 text-left sm:w-[250px] ${
                    isActive ? "liquid-lens-active" : ""
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="gilt-laurel-ring text-2xl" aria-hidden="true">
                      {lens.icon}
                    </span>
                    <span className="font-mono text-[11px] font-semibold text-[#f3dfb8]/80">
                      {lens.index}/09
                    </span>
                  </div>
                  <div className="mt-4">
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#38bdf8]">
                      {lens.brand} · {lens.size}
                    </p>
                    <h2 className="mt-1 font-display text-lg font-extrabold text-white">
                      {lens.device}
                    </h2>
                    <p className="mt-1 font-mono text-[11px] text-slate-300">{lens.code}</p>
                  </div>
                  <div className="mt-4 rounded-xl border border-white/10 bg-black/30 px-3 py-2 text-xs font-medium text-[#f3dfb8]">
                    {lens.highlight}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Active Lens Spec Spotlight */}
      <div className="wrap relative z-10 mt-2">
        <div className="liquid-lens mx-auto flex max-w-4xl flex-col gap-4 rounded-2xl p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#f3dfb8]">
              Lente activa · {activeLens.brand} ({activeLens.code})
            </p>
            <p className="mt-1 font-display text-lg font-bold text-white">{activeLens.device}</p>
            <p className="mt-1 text-sm text-slate-300">{activeLens.verdict}</p>
            <p className="mt-1.5 font-mono text-xs text-[#38bdf8]">
              Recomendado en Amazon: {activeLens.topMatch}
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => selectDeviceInFinder(activeLens.brand, activeLens.searchQuery)}
              className="rounded-xl bg-white px-4 py-2.5 font-display text-xs font-extrabold text-[#090b10] transition-colors hover:bg-[#f3dfb8]"
            >
              Verificar en Buscador
            </button>
            <Link
              href={`/${activeLens.clusterSlug}/`}
              className="rounded-xl border border-white/25 px-4 py-2.5 font-display text-xs font-semibold text-white hover:border-[#d4a359]"
            >
              Ver Hub →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
