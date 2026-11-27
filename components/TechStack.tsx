"use client";

import { motion } from "framer-motion";
import Reveal, { SectionHeading } from "./Reveal";
import { marquee, stack } from "@/lib/data";

export default function TechStack({ compact = false }: { compact?: boolean }) {
  const row = [...marquee, ...marquee];
  return (
    <section id="stack" className="relative z-10 border-y border-line bg-white/60 py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading eyebrow="Tech stack" title="Tools I reach for." />
      </div>

      <div className={`relative overflow-hidden ${compact ? "" : "mb-14"} [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]`}>
        <div className="marquee flex w-max gap-3">
          {row.map((t, i) => (
            <span key={i} aria-hidden={i >= marquee.length || undefined} className="glass whitespace-nowrap rounded-full px-5 py-2 font-mono text-sm text-muted">
              {t}
            </span>
          ))}
        </div>
      </div>

      {!compact && (
      <div className="mx-auto grid max-w-6xl gap-5 px-6 sm:grid-cols-2 lg:grid-cols-5">
        {stack.map((g, gi) => (
          <Reveal key={g.group} delay={gi * 0.07}>
            <div className="h-full rounded-2xl border border-line bg-white p-5">
              <h3 className="font-mono text-xs uppercase tracking-wider text-accent">{g.group}</h3>
              <ul className="mt-4 space-y-2">
                {g.items.map((it, i) => (
                  <motion.li
                    key={it}
                    initial={{ opacity: 0, x: -8 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: gi * 0.07 + i * 0.05 }}
                    className="flex items-center gap-2 text-sm"
                  >
                    <span className="h-1 w-1 rounded-full bg-accent-2" />
                    {it}
                  </motion.li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
      )}
    </section>
  );
}
