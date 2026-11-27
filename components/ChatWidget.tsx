"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Send, Sparkles, X } from "lucide-react";
import { agency, profile, projects } from "@/lib/data";

/** External links the bot may show. Anything else it outputs is rendered as plain text, so made-up URLs never appear as links. */
const ALLOWED = new Set(
  [profile.github, profile.linkedin, agency.url, ...projects.flatMap((p) => [p.github, p.live])]
    .filter(Boolean)
    .map((u) => (u as string).replace(/\/$/, ""))
);
const isAllowed = (url: string) => url.startsWith("/") || url.startsWith("mailto:") || ALLOWED.has(url.replace(/\/$/, ""));

type Msg = { role: "user" | "assistant"; content: string };

const suggestions = [
  "What services does Areeba offer?",
  "I need a WhatsApp bot for my business",
  "Tell me about the AI Employee (FTE)",
  "How can I hire her?",
];

/** Renders **bold**, [label](url) and bare URLs as links. */
function RichText({ text }: { text: string }) {
  const parts = text.split(/(\[[^\]]+\]\([^)\s]+\)|https?:\/\/[^\s)]+|[\w.+-]+@[\w-]+\.[\w.]+|\*\*[^*]+\*\*)/g);
  return (
    <>
      {parts.map((p, i) => {
        const md = p.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
        if (md) {
          if (!isAllowed(md[2])) return <span key={i}>{md[1]}</span>;
          const internal = md[2].startsWith("/");
          return (
            <a key={i} href={md[2]} target={internal ? undefined : "_blank"} rel="noreferrer" className="text-accent underline underline-offset-2">
              {md[1]}
            </a>
          );
        }
        if (/^[\w.+-]+@[\w-]+\.[\w.]+$/.test(p))
          return (
            <a key={i} href={`mailto:${p}`} className="text-accent underline underline-offset-2">
              {p}
            </a>
          );
        if (/^https?:\/\//.test(p) && !isAllowed(p.replace(/[.,]$/, ""))) return <span key={i}>{p}</span>;
        if (/^https?:\/\//.test(p))
          return (
            <a key={i} href={p} target="_blank" rel="noreferrer" className="break-all text-accent underline underline-offset-2">
              {p}
            </a>
          );
        if (/^\*\*[^*]+\*\*$/.test(p)) return <strong key={i}>{p.slice(2, -2)}</strong>;
        return <span key={i}>{p}</span>;
      })}
    </>
  );
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([
    { role: "assistant", content: "Hi! I'm Areeba's AI assistant. Ask me about her work, services or how to get in touch." },
  ]);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading, open]);

  const send = async (text: string) => {
    const q = text.trim();
    if (!q || loading) return;
    const next: Msg[] = [...messages, { role: "user", content: q }];
    setMessages(next);
    setInput("");
    setLoading(true);
    try {
      const ctl = new AbortController();
      const timer = setTimeout(() => ctl.abort(), 30000);
      const r = await fetch("/api/chat", {
        signal: ctl.signal,
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next.slice(1) }),
      });
      if (!r.body) throw new Error("no body");
      const reader = r.body.getReader();
      const decoder = new TextDecoder();
      let acc = "";
      let started = false;
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        acc += decoder.decode(value, { stream: true });
        if (!started) {
          started = true;
          setLoading(false);
          setMessages((m) => [...m, { role: "assistant", content: acc }]);
        } else {
          setMessages((m) => [...m.slice(0, -1), { role: "assistant", content: acc }]);
        }
      }
      clearTimeout(timer);
      if (!started) setMessages((m) => [...m, { role: "assistant", content: acc || "Sorry, no answer came back." }]);
    } catch {
      setMessages((m) => [...m, { role: "assistant", content: "That took too long — please try again, or use the contact form (/contact) or email areebaaijaz.dev@gmail.com." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <motion.button
        aria-label={open ? "Close chat" : "Open chat"}
        onClick={() => setOpen((v) => !v)}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 2, type: "spring" }}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-5 right-5 z-[70] grid h-14 w-14 place-items-center rounded-full bg-ink text-white shadow-[0_12px_40px_-8px_rgba(109,74,255,0.6)]"
      >
        {!open && <span className="absolute inset-0 animate-ping rounded-full bg-accent/40" />}
        <AnimatePresence mode="wait" initial={false}>
          <motion.span key={open ? "x" : "s"} initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}>
            {open ? <X className="h-5 w-5" /> : <Sparkles className="h-5 w-5" />}
          </motion.span>
        </AnimatePresence>
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 300, damping: 28 }}
            className="glass fixed bottom-24 right-5 z-[70] flex h-[520px] max-h-[calc(100svh-8rem)] w-[calc(100vw-2.5rem)] max-w-[380px] origin-bottom-right flex-col overflow-hidden rounded-3xl shadow-[0_30px_80px_-20px_rgba(20,10,60,0.35)]"
          >
            <div className="flex items-center gap-3 border-b border-line bg-white/70 px-5 py-4">
              <span className="relative grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-accent to-accent-2 text-white">
                <Sparkles className="h-4 w-4" />
                <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-white bg-emerald-500" />
              </span>
              <div>
                <p className="text-sm font-semibold">Ask about Areeba</p>
                <p className="font-mono text-[11px] text-muted">AI assistant · online</p>
              </div>
            </div>

            <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
              {messages.map((m, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <p
                    className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                      m.role === "user" ? "rounded-br-md bg-ink text-white" : "rounded-bl-md border border-line bg-white"
                    }`}
                  >
                    {m.role === "assistant" ? <RichText text={m.content} /> : m.content}
                  </p>
                </motion.div>
              ))}
              {loading && (
                <div className="flex gap-1 rounded-2xl border border-line bg-white px-4 py-3 w-fit">
                  {[0, 1, 2].map((d) => (
                    <motion.span
                      key={d}
                      className="h-1.5 w-1.5 rounded-full bg-accent"
                      animate={{ y: [0, -4, 0] }}
                      transition={{ duration: 0.6, repeat: Infinity, delay: d * 0.15 }}
                    />
                  ))}
                </div>
              )}
              {messages.length === 1 && (
                <div className="flex flex-wrap gap-2 pt-1">
                  {suggestions.map((s) => (
                    <button key={s} onClick={() => send(s)} className="rounded-full border border-accent/30 bg-accent/5 px-3 py-1.5 text-xs text-accent transition hover:bg-accent hover:text-white">
                      {s}
                    </button>
                  ))}
                </div>
              )}
              <div ref={endRef} />
            </div>

            <form
              onSubmit={(e) => { e.preventDefault(); send(input); }}
              className="flex items-center gap-2 border-t border-line bg-white/70 p-3"
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type your question…"
                className="flex-1 rounded-full border border-line bg-white px-4 py-2.5 text-sm outline-none transition focus:border-accent"
              />
              <button
                disabled={loading || !input.trim()}
                aria-label="Send"
                className="grid h-10 w-10 place-items-center rounded-full bg-accent text-white transition disabled:opacity-40"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
