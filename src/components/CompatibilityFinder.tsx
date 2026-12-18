"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import AmazonButton from "@/components/AmazonButton";
import { DEVICE_COMPATIBILITY_DB, type DeviceCompatibilityEntry } from "@/lib/amazon";
import { openChat, SELECT_DEVICE_EVENT } from "@/lib/chat-constants";

const BRANDS = [
  "Todas",
  "Apple",
  "Samsung",
  "Xiaomi / Redmi",
  "Lenovo",
  "Huawei",
  "Amazon Kindle",
  "Kobo",
] as const;

export default function CompatibilityFinder() {
  const [brand, setBrand] = useState<string>("Apple");
  const [selectedLine, setSelectedLine] = useState<string>("Todas");
  const [selectedSize, setSelectedSize] = useState<string>("Todos");
  const [codeQuery, setCodeQuery] = useState<string>("");
  const [selectedId, setSelectedId] = useState<string>(DEVICE_COMPATIBILITY_DB[0].id);

  useEffect(() => {
    const onSelect = (ev: Event) => {
      const detail = (ev as CustomEvent<{ brand?: string; query?: string }>).detail;
      if (detail?.brand) {
        setBrand(detail.brand);
        setSelectedLine("Todas");
        setSelectedSize("Todos");
      }
      if (detail?.query) {
        setCodeQuery(detail.query);
      }
    };
    window.addEventListener(SELECT_DEVICE_EVENT, onSelect);
    return () => window.removeEventListener(SELECT_DEVICE_EVENT, onSelect);
  }, []);

  const lines = useMemo(() => {
    const set = new Set<string>(["Todas"]);
    DEVICE_COMPATIBILITY_DB.forEach((d) => {
      if (brand === "Todas" || d.brand === brand) set.add(d.line);
    });
    return Array.from(set);
  }, [brand]);

  const sizes = useMemo(() => {
    const set = new Set<string>(["Todos"]);
    DEVICE_COMPATIBILITY_DB.forEach((d) => {
      if ((brand === "Todas" || d.brand === brand) && (selectedLine === "Todas" || d.line === selectedLine)) {
        set.add(d.screenInches);
      }
    });
    return Array.from(set);
  }, [brand, selectedLine]);

  const filteredDevices = useMemo(() => {
    const q = codeQuery.trim().toLowerCase();
    return DEVICE_COMPATIBILITY_DB.filter((d) => {
      if (q) {
        const hay = `${d.brand} ${d.line} ${d.modelName} ${d.generation} ${d.screenInches} ${d.codes.join(" ")}`.toLowerCase();
        return hay.includes(q);
      }
      if (brand !== "Todas" && d.brand !== brand) return false;
      if (selectedLine !== "Todas" && d.line !== selectedLine) return false;
      if (selectedSize !== "Todos" && d.screenInches !== selectedSize) return false;
      return true;
    });
  }, [brand, selectedLine, selectedSize, codeQuery]);

  const activeDevice: DeviceCompatibilityEntry | undefined =
    filteredDevices.find((d) => d.id === selectedId) || filteredDevices[0] || DEVICE_COMPATIBILITY_DB[0];

  const resetFilters = () => {
    setBrand("Todas");
    setSelectedLine("Todas");
    setSelectedSize("Todos");
    setCodeQuery("");
  };

  return (
    <div id="buscador" className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-900/5 sm:p-8">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <span className="inline-flex rounded-full bg-amber-100 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-amber-900">
            Buscador Interactivo de Compatibilidad
          </span>
          <h2 className="mt-2 font-display text-2xl font-extrabold text-slate-900 sm:text-3xl">
            Encuentra la funda exacta para tu modelo
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Filtra por marca, línea, tamaño o escribe directamente el código trasero (ej.{" "}
            <strong className="font-mono text-slate-900">A2902</strong>,{" "}
            <strong className="font-mono text-slate-900">A3354</strong>,{" "}
            <strong className="font-mono text-slate-900">SM-X510</strong>,{" "}
            <strong className="font-mono text-slate-900">TB330FU</strong>,{" "}
            <strong className="font-mono text-slate-900">SA568B</strong>,{" "}
            <strong className="font-mono text-slate-900">N428</strong>).
          </p>
        </div>
        {(codeQuery || selectedLine !== "Todas" || selectedSize !== "Todos") && (
          <button
            type="button"
            onClick={resetFilters}
            className="font-mono text-xs font-semibold text-slate-500 underline hover:text-slate-900"
          >
            Limpiar filtros
          </button>
        )}
      </div>

      {/* Controls Grid */}
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <label className="block">
          <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-slate-500">
            1. Marca
          </span>
          <select
            value={brand}
            onChange={(e) => {
              setBrand(e.target.value);
              setSelectedLine("Todas");
              setSelectedSize("Todos");
              setCodeQuery("");
            }}
            className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm font-semibold text-slate-900 focus:border-[#d4a359] focus:bg-white"
          >
            {BRANDS.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-slate-500">
            2. Línea / Modelo
          </span>
          <select
            value={selectedLine}
            onChange={(e) => {
              setSelectedLine(e.target.value);
              setSelectedSize("Todos");
              setCodeQuery("");
            }}
            className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm font-semibold text-slate-900 focus:border-[#d4a359] focus:bg-white"
          >
            {lines.map((l) => (
              <option key={l} value={l}>
                {l}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-slate-500">
            3. Tamaño de Pantalla
          </span>
          <select
            value={selectedSize}
            onChange={(e) => {
              setSelectedSize(e.target.value);
              setCodeQuery("");
            }}
            className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm font-semibold text-slate-900 focus:border-[#d4a359] focus:bg-white"
          >
            {sizes.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-slate-500">
            4. Buscar por Código Trasero
          </span>
          <input
            type="text"
            value={codeQuery}
            onChange={(e) => setCodeQuery(e.target.value)}
            placeholder="Ej. A2902, SM-X210, N428..."
            className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 font-mono text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#d4a359] focus:bg-white"
          />
        </label>
      </div>

      {/* Matching Device Pills */}
      <div className="mt-5">
        <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500">
          Selecciona la generación exacta ({filteredDevices.length} coincidencias):
        </p>
        {filteredDevices.length === 0 ? (
          <div className="mt-3 rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-5 text-center">
            <p className="text-sm text-slate-700">
              No encontramos el código <strong>{codeQuery}</strong> en la selección rápida.
            </p>
            <button
              type="button"
              onClick={() => openChat(`¿Qué funda le queda exactamente al dispositivo con código ${codeQuery}?`)}
              className="mt-3 rounded-xl bg-[#090b10] px-4 py-2 text-xs font-bold text-white hover:bg-slate-800"
            >
              Consultar este código en el Chat IA
            </button>
          </div>
        ) : (
          <div className="mt-2.5 flex flex-wrap gap-2">
            {filteredDevices.map((d) => {
              const active = activeDevice?.id === d.id;
              return (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => setSelectedId(d.id)}
                  className={`rounded-xl border px-3.5 py-2 text-left text-xs font-semibold transition-colors ${
                    active
                      ? "border-[#090b10] bg-[#090b10] text-white"
                      : "border-slate-200 bg-white text-slate-700 hover:border-[#d4a359]"
                  }`}
                >
                  <span>{d.modelName}</span>
                  <span className={`ml-2 font-mono text-[10px] ${active ? "text-[#f3dfb8]" : "text-slate-400"}`}>
                    {d.codes[0]}
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Active Result Panel */}
      {activeDevice && filteredDevices.length > 0 && (
        <div className="mt-7 rounded-2xl border border-slate-200 bg-[#faf9f6] p-5 sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-5">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-md bg-[#090b10] px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#f3dfb8]">
                  {activeDevice.brand}
                </span>
                <span className="rounded-md bg-sky-100 px-2.5 py-0.5 font-mono text-[11px] font-bold text-sky-900">
                  {activeDevice.screenInches} · {activeDevice.generation}
                </span>
              </div>
              <h3 className="mt-2 font-display text-2xl font-extrabold text-slate-900">
                {activeDevice.modelName}
              </h3>
              <p className="mt-1 font-mono text-xs text-slate-600">
                Códigos: <strong>{activeDevice.codes.join(", ")}</strong> · Chasis:{" "}
                <strong>{activeDevice.dimensionsMm}</strong>
              </p>
              <p className="mt-1 text-xs text-slate-600">
                Pantalla: {activeDevice.aspectOrType} · Lápiz: <strong>{activeDevice.stylusSupport}</strong>
              </p>
            </div>
            <Link
              href={`/${activeDevice.clusterSlug}/`}
              className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 font-display text-xs font-bold text-slate-900 hover:border-[#d4a359]"
            >
              Ver todas las guías de {activeDevice.brand} →
            </Link>
          </div>

          {/* Compatibility Traffic Light */}
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4">
              <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-emerald-900">
                ✓ Compatibilidad confirmada
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-emerald-950">
                {activeDevice.compatibleSiblings}
              </p>
            </div>
            <div className="rounded-xl border border-amber-200 bg-amber-50/80 p-4">
              <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-amber-900">
                ⚠ ¡Atención! Modelos NO compatibles
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-amber-950">
                {activeDevice.incompatibleWarnings}
              </p>
            </div>
          </div>

          {/* 4 Curated Amazon Accessories */}
          <div className="mt-6">
            <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-slate-500">
              Accesorios compatibles verificados en Amazon:
            </p>
            <div className="mt-3 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
              {Object.values(activeDevice.accessories).map((slot) => (
                <div
                  key={slot.slotLabel}
                  className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4"
                >
                  <div>
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#a67832]">
                      {slot.slotLabel}
                    </span>
                    <h4 className="mt-1 font-display text-sm font-extrabold text-slate-900">
                      {slot.productName}
                    </h4>
                    <p className="mt-1 text-xs text-slate-600">{slot.shortNote}</p>
                  </div>
                  <div className="mt-3.5">
                    <AmazonButton
                      spec={{
                        queryES: slot.queryES,
                        queryUS: slot.queryUS,
                        asinES: slot.asinES,
                        asinUS: slot.asinUS,
                      }}
                      label="Ver en Amazon"
                      size="sm"
                      variant="primary"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
