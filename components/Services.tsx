"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Bot, Brain, Code2, Workflow } from "lucide-react";
import Reveal, { SectionHeading } from "./Reveal";
import { services } from "@/lib/data";

export const serviceIcons = { web: Code2, agent: Bot, flow: Workflow, ml: Brain };

export default function Services() {
  return (
    <section id="services" className="relative z-10 border-y border-line bg-white/60">
      <div className="mx-auto max-w-6xl px-6 py-28">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="What I build"
            title="From a single agent to the whole product."
            sub="I take a problem from idea to deployed system — the AI logic, the integrations and the interface."
          />
          <Reveal className="mb-12">
            <Link href="/services" className="group inline-flex items-center gap-2 text-sm font-medium text-accent">
              All services <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => {
            const Icon = serviceIcons[s.icon];
            return (
              <Reveal key={s.title} delay={i * 0.08}>
                <motion.div whileHover={{ y: -6 }} transition={{ type: "spring", stiffness: 300, damping: 20 }} className="h-full">
                  <Link
                    href={`/services#${s.slug}`}
                    className="ring-glow group block h-full rounded-2xl border border-line bg-white p-6"
                  >
                    <div className="relative mb-5 grid h-12 w-12 place-items-center rounded-xl bg-accent/10 text-accent transition group-hover:bg-accent group-hover:text-white">
                      <Icon className="h-5 w-5" />
                      <span className="absolute inset-0 rounded-xl border border-accent/30 opacity-0 transition group-hover:scale-125 group-hover:opacity-100" />
                    </div>
                    <p className="font-mono text-xs text-muted">0{i + 1}</p>
                    <h3 className="mt-1 text-lg font-semibold">{s.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{s.body}</p>
                  </Link>
                </motion.div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
