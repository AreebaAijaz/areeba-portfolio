"use client";

import { motion } from "framer-motion";
import Reveal, { SectionHeading } from "./Reveal";
import { principles } from "@/lib/data";

export default function Principles() {
  return (
    <section className="relative z-10 border-y border-line bg-white/60">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <SectionHeading eyebrow="How I work" title="Principles behind every build." />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {principles.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.06}>
              <motion.div
                whileHover={{ y: -4 }}
                className="ring-glow group relative h-full overflow-hidden rounded-2xl border border-line bg-white p-6"
              >
                <span className="absolute -right-3 -top-6 font-mono text-7xl font-bold text-accent/5 transition group-hover:text-accent/10">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="relative text-lg font-semibold">{p.title}</h3>
                <p className="relative mt-2 text-sm leading-relaxed text-muted">{p.body}</p>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
