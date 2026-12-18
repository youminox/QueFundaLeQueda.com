"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { CHAT_ENDPOINT, OPEN_CHAT_EVENT } from "@/lib/chat-constants";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

const DEFAULT_WELCOME =
  "¡Hola! Dime la marca, modelo o el código trasero (ej. A2902, SM-X510, TB330FU, Kindle Paperwhite 12ª Gen o Kobo) de tu tablet o lector y te confirmo al instante qué funda, teclado, protector o lápiz le queda exactamente.";

const INITIAL_SUGGESTIONS = [
  "¿Le queda la funda del iPad 10 al iPad A16 (11ª gen)?",
  "¿Qué funda sirve para el Kindle Paperwhite 12ª gen?",
  "¿Cómo sé qué modelo exacto de Samsung Tab tengo?",
];

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: "assistant", content: DEFAULT_WELCOME },
  ]);
  const [suggestions, setSuggestions] = useState<string[]>(INITIAL_SUGGESTIONS);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [visitorId, setVisitorId] = useState<string>("qflq-visitor");
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    try {
      let vid = localStorage.getItem("qflq_visitor_id");
      if (!vid) {
        vid = `qflq-${Math.random().toString(36).slice(2, 10)}`;
        localStorage.setItem("qflq_visitor_id", vid);
      }
      setVisitorId(vid);
    } catch {
      // ignore storage restrictions
    }

    fetch(CHAT_ENDPOINT)
      .then((r) => r.json())
      .then((d) => {
        if (d?.ok && d?.config?.welcome_message) {
          setMessages([{ role: "assistant", content: d.config.welcome_message }]);
        }
      })
      .catch(() => {});

    const onOpenEvent = (ev: Event) => {
      const custom = ev as CustomEvent<{ prompt?: string }>;
      setOpen(true);
      if (custom?.detail?.prompt) setInput(custom.detail.prompt);
    };
    window.addEventListener(OPEN_CHAT_EVENT, onOpenEvent);
    return () => window.removeEventListener(OPEN_CHAT_EVENT, onOpenEvent);
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  async function sendMessage(text: string) {
    const clean = text.trim();
    if (!clean || loading) return;

    setMessages((prev) => [...prev, { role: "user", content: clean }]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch(CHAT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "chat",
          visitor_id: visitorId,
          session_id: sessionId,
          page_url: window.location.href,
          message: clean,
        }),
      });
      const data = await res.json();
      if (data?.ok) {
        if (data.session_id) setSessionId(data.session_id);
        setMessages((prev) => [...prev, { role: "assistant", content: data.reply }]);
        if (Array.isArray(data.suggested_options) && data.suggested_options.length > 0) {
          setSuggestions(data.suggested_options);
        }
      } else {
        setMessages((prev) => [
          ...prev,
          { role: "assistant", content: "No pude responder ahora mismo. Prueba de nuevo en unos segundos o usa nuestro Buscador Interactivo." },
        ]);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: "Error de conexión temporal. Puedes usar el Buscador Interactivo arriba para comprobar tu código." },
      ]);
    } finally {
      setLoading(false);
    }
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {open ? (
        <div className="flex h-[510px] w-[350px] max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-2xl border border-slate-700 bg-[#0d111a] text-white shadow-2xl">
          <div className="flex items-center justify-between border-b border-white/10 bg-[#141a28] px-4 py-3">
            <div>
              <p className="font-display text-sm font-extrabold text-white">Asistente de Compatibilidad</p>
              <p className="font-mono text-[10px] text-[#f3dfb8]">QueFundaLeQueda.com · IA en español</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-lg border border-white/15 px-2.5 py-1 text-xs font-semibold text-slate-300 hover:text-white"
              aria-label="Cerrar chat"
            >
              ✕
            </button>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto p-3.5 text-sm">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`max-w-[88%] whitespace-pre-wrap rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed ${
                  m.role === "user"
                    ? "ml-auto bg-[#d4a359] font-medium text-[#090b10]"
                    : "mr-auto border border-white/10 bg-[#182032] text-slate-100"
                }`}
              >
                {m.content}
              </div>
            ))}
            {loading && (
              <div className="mr-auto rounded-2xl border border-white/10 bg-[#182032] px-3.5 py-2 text-xs text-slate-400">
                Comprobando compatibilidad...
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {suggestions.length > 0 && messages.length <= 2 && (
            <div className="flex flex-wrap gap-1.5 border-t border-white/5 bg-[#101521] px-3 py-2">
              {suggestions.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => sendMessage(s)}
                  className="rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-[11px] text-slate-200 hover:border-[#d4a359]"
                >
                  {s}
                </button>
              ))}
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex gap-2 border-t border-white/10 bg-[#141a28] p-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Escribe tu modelo o código..."
              className="flex-1 rounded-xl border border-white/15 bg-[#090b10] px-3 py-2 text-xs text-white placeholder:text-slate-500 focus:border-[#d4a359] focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="rounded-xl bg-[#d4a359] px-3.5 py-2 text-xs font-extrabold text-[#090b10] disabled:opacity-50"
            >
              Enviar
            </button>
          </form>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex items-center gap-2 rounded-full border border-[#d4a359]/60 bg-[#090b10] px-4 py-3 font-display text-xs font-extrabold text-white shadow-xl shadow-black/40 transition-transform hover:-translate-y-0.5 hover:bg-[#141a28]"
        >
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          ¿Dudas con tu funda? Chat IA
        </button>
      )}
    </div>
  );
}
