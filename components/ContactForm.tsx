"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { services } from "@/lib/data";

const budgets = ["Under $500", "$500 – $1,500", "$1,500 – $5,000", "$5,000+", "Not sure yet"];
const timelines = ["ASAP", "Within a month", "1–3 months", "Just exploring"];

type Status = "idle" | "sending" | "sent" | "error";

function Field({
  label,
  name,
  type = "text",
  required,
  placeholder,
  autoComplete,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
  autoComplete?: string;
}) {
  return (
    <label className="block">
      <span className="text-sm font-medium">
        {label} {required && <span className="text-accent">*</span>}
      </span>
      <input
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        autoComplete={autoComplete}
        className="mt-1.5 w-full rounded-xl border border-line bg-white px-4 py-3 text-sm outline-none transition placeholder:text-muted/60 focus:border-accent focus:ring-4 focus:ring-accent/10"
      />
    </label>
  );
}

function Chips({ name, options, value, onChange }: { name: string; options: string[]; value: string; onChange: (v: string) => void }) {
  return (
    <div className="mt-2 flex flex-wrap gap-2" role="radiogroup">
      {options.map((o) => (
        <button
          type="button"
          role="radio"
          aria-checked={value === o}
          key={o}
          onClick={() => onChange(value === o ? "" : o)}
          className={`relative rounded-full border px-3.5 py-1.5 text-sm transition ${
            value === o ? "border-accent text-white" : "border-line text-muted hover:border-accent/40 hover:text-ink"
          }`}
        >
          {value === o && <motion.span layoutId={`chip-${name}`} className="absolute inset-0 rounded-full bg-accent" />}
          <span className="relative">{o}</span>
        </button>
      ))}
    </div>
  );
}

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [service, setService] = useState("");
  const [budget, setBudget] = useState("");
  const [timeline, setTimeline] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const payload = { ...Object.fromEntries(fd.entries()), service, budget, timeline };
    setStatus("sending");
    setError("");
    try {
      const r = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const d = await r.json().catch(() => ({}));
      if (!r.ok || !d.ok) throw new Error(d.error || "Something went wrong.");
      setStatus("sent");
      form.reset();
      setService("");
      setBudget("");
      setTimeline("");
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  return (
    <div className="relative overflow-hidden rounded-[2rem] border border-line bg-white p-6 shadow-[0_30px_80px_-40px_rgba(109,74,255,0.35)] sm:p-10">
      <AnimatePresence mode="wait">
        {status === "sent" ? (
          <motion.div
            key="sent"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="flex min-h-[420px] flex-col items-center justify-center text-center"
          >
            <motion.div
              initial={{ scale: 0, rotate: -30 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 200, damping: 12 }}
              className="relative grid h-20 w-20 place-items-center rounded-full bg-accent text-white"
            >
              <CheckCircle2 className="h-9 w-9" />
              <motion.span
                className="absolute inset-0 rounded-full border-2 border-accent"
                animate={{ scale: [1, 1.8], opacity: [0.7, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              />
            </motion.div>
            <h3 className="mt-6 text-2xl font-semibold">Message sent!</h3>
            <p className="mt-2 max-w-sm text-muted">
              Thanks for reaching out. I&apos;ll read your message and reply to your email — usually within a day.
            </p>
            <button onClick={() => setStatus("idle")} className="mt-6 text-sm font-medium text-accent">
              Send another message
            </button>
          </motion.div>
        ) : (
          <motion.form key="form" onSubmit={onSubmit} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-6">
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Your name" name="name" required placeholder="Jane Doe" autoComplete="name" />
              <Field label="Email" name="email" type="email" required placeholder="jane@company.com" autoComplete="email" />
            </div>
            <Field label="Company / website" name="company" placeholder="Optional" autoComplete="organization" />

            <div>
              <span className="text-sm font-medium">What do you need?</span>
              <Chips name="service" options={[...services.map((s) => s.title), "Something else"]} value={service} onChange={setService} />
            </div>
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <span className="text-sm font-medium">Budget</span>
                <Chips name="budget" options={budgets} value={budget} onChange={setBudget} />
              </div>
              <div>
                <span className="text-sm font-medium">Timeline</span>
                <Chips name="timeline" options={timelines} value={timeline} onChange={setTimeline} />
              </div>
            </div>

            <label className="block">
              <span className="text-sm font-medium">
                Tell me about the project <span className="text-accent">*</span>
              </span>
              <textarea
                name="message"
                required
                minLength={10}
                rows={5}
                placeholder="What are you trying to build or automate? Which tools do you use today?"
                className="mt-1.5 w-full resize-y rounded-xl border border-line bg-white px-4 py-3 text-sm outline-none transition placeholder:text-muted/60 focus:border-accent focus:ring-4 focus:ring-accent/10"
              />
            </label>

            {/* Honeypot — hidden from people, bots fill it */}
            <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

            {status === "error" && (
              <motion.p initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
                {error}
              </motion.p>
            )}

            <button
              type="submit"
              disabled={status === "sending"}
              className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-medium text-white transition hover:bg-accent disabled:opacity-60 sm:w-auto"
            >
              {status === "sending" ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" /> Sending…
                </>
              ) : (
                <>
                  Send message <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                </>
              )}
            </button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
