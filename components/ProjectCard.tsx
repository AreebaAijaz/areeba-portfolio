"use client";

import Link from "next/link";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/data";

/** 3D tilt card with a cursor-following spotlight. */
export default function ProjectCard({ p, index }: { p: Project; index: number }) {
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rx = useSpring(useTransform(my, [0, 1], [7, -7]), { stiffness: 200, damping: 20 });
  const ry = useSpring(useTransform(mx, [0, 1], [-7, 7]), { stiffness: 200, damping: 20 });
  const bg = useTransform(
    [mx, my],
    ([x, y]: number[]) => `radial-gradient(320px circle at ${x * 100}% ${y * 100}%, rgba(109,74,255,0.12), transparent 60%)`
  );

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      style={{ perspective: 1000 }}
      className="min-w-0"
    >
      <motion.div
        onPointerMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          mx.set((e.clientX - r.left) / r.width);
          my.set((e.clientY - r.top) / r.height);
        }}
        onPointerLeave={() => { mx.set(0.5); my.set(0.5); }}
        style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
        className="group relative h-full overflow-hidden rounded-3xl border border-line bg-white"
      >
        <motion.div style={{ background: bg }} className="pointer-events-none absolute inset-0 opacity-0 transition group-hover:opacity-100" />
        <Link href={`/work/${p.slug}`} className="relative flex h-full flex-col p-7">
          <div className="flex items-center justify-between">
            <span className="rounded-full bg-accent/10 px-3 py-1 font-mono text-[11px] text-accent">{p.category}</span>
            <span className="grid h-9 w-9 place-items-center rounded-full border border-line transition group-hover:rotate-45 group-hover:border-accent group-hover:bg-accent group-hover:text-white">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </div>

          {/* Mini animated flow diagram */}
          {p.flow && (
            <div className="my-6 flex flex-wrap items-center gap-1" style={{ transform: "translateZ(30px)" }}>
              {p.flow.slice(0, 4).map((step, i, arr) => (
                <div key={step} className="flex min-w-0 items-center gap-1">
                  <span className="rounded-md border border-line bg-paper px-2 py-1 font-mono text-[10px] text-muted">
                    {step}
                  </span>
                  {i < arr.length - 1 && (
                    <span className="relative block h-px w-4 shrink-0 overflow-hidden bg-line">
                      <motion.span
                        className="absolute inset-y-0 w-2 bg-accent"
                        animate={{ x: [-8, 16] }}
                        transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.2, ease: "linear" }}
                      />
                    </span>
                  )}
                </div>
              ))}
            </div>
          )}

          <h3 className="mt-auto text-xl font-semibold tracking-tight" style={{ transform: "translateZ(20px)" }}>
            {p.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-muted">{p.short}</p>
          <div className="mt-5 flex flex-wrap gap-1.5">
            {p.stack.slice(0, 5).map((s) => (
              <span key={s} className="rounded-full border border-line px-2.5 py-0.5 text-[11px] text-muted">{s}</span>
            ))}
          </div>
          {p.live && <span className="mt-4 font-mono text-[11px] text-emerald-600">● live demo</span>}
        </Link>
      </motion.div>
    </motion.div>
  );
}
