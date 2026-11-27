"use client";

import { motion } from "framer-motion";

/** Animated pipeline: steps light up in sequence while a signal travels between them. */
export default function FlowDiagram({ steps }: { steps: string[] }) {
  const total = steps.length;
  const cycle = total * 0.6;
  return (
    <div className="glass rounded-3xl p-6">
      <p className="mb-5 font-mono text-xs uppercase tracking-[0.25em] text-muted">How it flows</p>
      <div className="flex flex-wrap items-center gap-y-3">
        {steps.map((s, i) => (
          <div key={s} className="flex items-center">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12 }}
              className="relative rounded-xl border border-line bg-white px-4 py-3 text-sm"
            >
              <motion.span
                className="absolute inset-0 rounded-xl border border-accent"
                animate={{ opacity: [0, 1, 0] }}
                transition={{ duration: 0.9, repeat: Infinity, repeatDelay: cycle - 0.9, delay: i * 0.6 }}
              />
              <span className="mr-2 font-mono text-[10px] text-accent">{String(i + 1).padStart(2, "0")}</span>
              {s}
            </motion.div>
            {i < total - 1 && (
              <div className="relative mx-2 h-px w-10 bg-line">
                <motion.span
                  className="absolute -top-[3px] h-[7px] w-[7px] rounded-full bg-accent-2 shadow-[0_0_10px_var(--color-accent-2)]"
                  animate={{ left: ["0%", "100%"], opacity: [0, 1, 0] }}
                  transition={{ duration: 0.6, repeat: Infinity, repeatDelay: cycle - 0.6, delay: i * 0.6 + 0.3 }}
                />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
