"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import ProjectCard from "./ProjectCard";
import Reveal, { SectionHeading } from "./Reveal";
import { projects, type Category } from "@/lib/data";

const MotionLink = motion.create(Link);

const filters: ("All" | Category)[] = ["All", "AI Agents", "Automation", "Full-Stack", "ML"];

export default function Projects({ heading = true }: { heading?: boolean }) {
  const [f, setF] = useState<(typeof filters)[number]>("All");
  const featured = projects.filter((p) => p.featured && (f === "All" || p.category === f));
  const more = projects.filter((p) => !p.featured && (f === "All" || p.category === f));

  return (
    <section id="projects" className="relative z-10 mx-auto max-w-6xl px-6 py-20">
      {heading && (
        <SectionHeading eyebrow="Selected work" title="Systems I've designed and shipped." sub="Click any project for the problem, the build and the stack." />
      )}

      <Reveal className="mb-10 flex flex-wrap gap-2">
        {filters.map((x) => (
          <button
            key={x}
            onClick={() => setF(x)}
            aria-pressed={f === x}
            className={`relative rounded-full px-4 py-2 text-sm transition ${f === x ? "text-white" : "text-muted hover:text-ink"}`}
          >
            {f === x && (
              <motion.span layoutId="pill" className="absolute inset-0 rounded-full bg-ink" transition={{ type: "spring", stiffness: 400, damping: 30 }} />
            )}
            <span className="relative">{x}</span>
          </button>
        ))}
      </Reveal>

      {featured.length > 0 && (
      <motion.div layout className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {featured.map((p, i) => (
            <ProjectCard key={p.slug} p={p} index={i} />
          ))}
        </AnimatePresence>
      </motion.div>
      )}

      {more.length > 0 && (
        <>
          <h3 className={`mb-5 font-mono ${featured.length ? "mt-16" : ""} text-xs uppercase tracking-[0.25em] text-muted`}>More builds</h3>
          <motion.div layout className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <AnimatePresence mode="popLayout">
              {more.map((p, i) => (
                <MotionLink
                  layout
                  key={p.slug}
                  href={`/work/${p.slug}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ delay: i * 0.05 }}
                  whileHover={{ y: -4 }}
                  className="ring-glow group rounded-2xl border border-line bg-white p-5"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] text-accent">{p.category}</span>
                    <ArrowUpRight className="h-4 w-4 text-muted transition group-hover:rotate-45 group-hover:text-accent" />
                  </div>
                  <h4 className="mt-3 font-semibold">{p.title}</h4>
                  <p className="mt-1.5 text-sm text-muted">{p.short}</p>
                </MotionLink>
              ))}
            </AnimatePresence>
          </motion.div>
        </>
      )}
    </section>
  );
}
