import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap py-24 text-center">
      <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#a67832]">Error 404</p>
      <h1 className="mt-3 font-display text-4xl font-extrabold text-slate-900">
        Página no encontrada
      </h1>
      <p className="mx-auto mt-3 max-w-md text-sm text-slate-600">
        No encontramos la guía que buscas. Usa nuestro buscador interactivo para localizar la funda compatible con tu tablet o eReader.
      </p>
      <div className="mt-6 flex justify-center gap-3">
        <Link href="/" className="rounded-xl bg-[#090b10] px-5 py-2.5 text-sm font-bold text-white">
          Ir al inicio
        </Link>
        <Link href="/buscador/" className="rounded-xl bg-[#d4a359] px-5 py-2.5 text-sm font-extrabold text-[#090b10]">
          Abrir Buscador
        </Link>
      </div>
    </div>
  );
}
