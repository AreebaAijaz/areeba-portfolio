"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";

export default function CTA({
  title = "Have a process that should",
  highlight = "run itself?",
  body = "Tell me what you want to build or automate. I usually reply within a day.",
}: {
  title?: string;
  highlight?: string;
  body?: string;
}) {
  return (
    <section className="relative z-10 mx-auto max-w-6xl px-6 py-24">
      <Reveal>
        <div className="relative overflow-hidden rounded-[2rem] bg-ink p-10 text-white sm:p-16">
          <div className="absolute inset-0 opacity-20 [background-image:linear-gradient(to_right,rgba(255,255,255,.15)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,.15)_1px,transparent_1px)] [background-size:44px_44px]" />
          <motion.div
            className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-accent/50 blur-3xl"
            animate={{ scale: [1, 1.25, 1], opacity: [0.5, 0.9, 0.5] }}
            transition={{ duration: 8, repeat: Infinity }}
          />
          <motion.div
            className="absolute -bottom-24 left-10 h-72 w-72 rounded-full bg-accent-2/40 blur-3xl"
            animate={{ scale: [1.2, 1, 1.2] }}
            transition={{ duration: 10, repeat: Infinity }}
          />
          <div className="relative flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
            <div>
              <h2 className="max-w-2xl text-3xl font-semibold tracking-tight sm:text-5xl">
                {title}{" "}
                <span className="bg-gradient-to-r from-[#b7a6ff] to-accent-2 bg-clip-text text-transparent">{highlight}</span>
              </h2>
              <p className="mt-4 max-w-xl text-white/70">{body}</p>
            </div>
            <Link
              href="/contact"
              className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-medium text-ink transition hover:bg-accent hover:text-white"
            >
              Start a project <ArrowUpRight className="h-4 w-4 transition group-hover:rotate-45" />
            </Link>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
