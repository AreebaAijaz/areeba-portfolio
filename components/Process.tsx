"use client";

import { motion } from "framer-motion";
import Reveal, { SectionHeading } from "./Reveal";
import { workProcess } from "@/lib/data";

/** Four-step process with an animated connecting line. */
export default function Process() {
  return (
    <section className="relative z-10 mx-auto max-w-6xl px-6 py-24">
      <SectionHeading eyebrow="How I work" title="From first message to live system." />
      <div className="relative grid gap-6 md:grid-cols-4">
        <div className="absolute left-0 right-0 top-6 hidden h-px bg-line md:block">
          <motion.div
            className="h-full origin-left bg-gradient-to-r from-accent to-accent-2"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.6, ease: "easeInOut" }}
          />
        </div>
        {workProcess.map((s, i) => (
          <Reveal key={s.title} delay={0.2 + i * 0.25}>
            <div className="relative">
              <div className="relative z-10 grid h-12 w-12 place-items-center rounded-full border border-line bg-white font-mono text-sm text-accent shadow-sm">
                0{i + 1}
                <motion.span
                  className="absolute inset-0 rounded-full border border-accent"
                  animate={{ scale: [1, 1.5], opacity: [0.6, 0] }}
                  transition={{ duration: 2, repeat: Infinity, delay: i * 0.5 }}
                />
              </div>
              <h3 className="mt-5 text-lg font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{s.body}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
