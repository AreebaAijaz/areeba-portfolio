"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Building2 } from "lucide-react";
import Reveal from "./Reveal";
import { agency } from "@/lib/data";

/** "Currently" card: Areeba's role at AivoraSoul. */
export default function AgencyBlock() {
  return (
    <section className="relative z-10 mx-auto max-w-6xl px-6 py-24">
      <Reveal>
        <div className="relative overflow-hidden rounded-[2rem] border border-line bg-white p-8 sm:p-12">
          <div className="bg-grid absolute inset-0 opacity-60" />
          <motion.div
            className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-accent/15 blur-3xl"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 8, repeat: Infinity }}
          />
          <div className="relative grid gap-10 md:grid-cols-[1.3fr_1fr] md:items-center">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-accent">
                <span className="mr-2 inline-block h-px w-6 translate-y-[-3px] bg-accent align-middle" />
                Currently
              </p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
                {agency.role} at <span className="text-gradient">{agency.name}</span>
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-muted">{agency.about}</p>
              <p className="mt-3 text-muted">
                As CTO I lead the technical side. For larger projects that need more hands — design, marketing or a bigger
                engineering team — I can bring in the {agency.name} team, while you keep working directly with me.
              </p>
              <a
                href={agency.url}
                target="_blank"
                rel="noreferrer"
                className="group mt-6 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm text-white transition hover:bg-accent"
              >
                Visit {agency.name} <ArrowUpRight className="h-4 w-4 transition group-hover:rotate-45" />
              </a>
            </div>
            <div className="rounded-3xl border border-line bg-paper p-6">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent text-white">
                  <Building2 className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-semibold">{agency.name}</p>
                  <p className="text-xs text-muted">{agency.tagline}</p>
                </div>
              </div>
              <h3 className="mt-6 font-mono text-xs uppercase tracking-[0.2em] text-muted">What I lead</h3>
              <ul className="mt-3 space-y-2.5">
                {agency.myFocus.map((f, i) => (
                  <motion.li
                    key={f}
                    initial={{ opacity: 0, x: -8 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + i * 0.1 }}
                    className="flex gap-2 text-sm"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-2" /> {f}
                  </motion.li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
