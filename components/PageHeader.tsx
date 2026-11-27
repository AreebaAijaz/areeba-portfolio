"use client";

import Link from "next/link";
import { Fragment } from "react";
import { motion } from "framer-motion";
import NeuralCanvas from "./NeuralCanvas";

/** Animated hero used at the top of every inner page. */
export default function PageHeader({
  eyebrow,
  title,
  highlight,
  intro,
  crumbs,
}: {
  eyebrow: string;
  title: string;
  highlight?: string;
  intro: string;
  crumbs: { name: string; href: string }[];
}) {
  return (
    <section className="relative overflow-hidden border-b border-line pb-20 pt-36">
      <div className="bg-grid absolute inset-0" />
      <div className="absolute inset-0 opacity-60">
        <NeuralCanvas />
      </div>
      <div className="pointer-events-none absolute -right-32 -top-20 h-80 w-80 rounded-full bg-accent/15 blur-3xl" />
      <div className="pointer-events-none absolute -left-32 bottom-0 h-72 w-72 rounded-full bg-accent-2/10 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <motion.nav
          aria-label="Breadcrumb"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="font-mono text-xs text-muted"
        >
          {crumbs.map((c, i) => (
            <span key={c.href}>
              {i > 0 && <span className="mx-2 text-line">/</span>}
              {i < crumbs.length - 1 ? (
                <Link href={c.href} className="hover:text-accent">{c.name}</Link>
              ) : (
                <span className="text-ink">{c.name}</span>
              )}
            </span>
          ))}
        </motion.nav>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mt-8 font-mono text-xs uppercase tracking-[0.25em] text-accent"
        >
          <span className="mr-2 inline-block h-px w-6 translate-y-[-3px] bg-accent align-middle" />
          {eyebrow}
        </motion.p>

        <h1 className="mt-4 max-w-4xl text-4xl font-semibold leading-[1.1] tracking-tight sm:text-6xl">
          {title.split(" ").map((w, i) => (
            <Fragment key={i}>
            <motion.span
              initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ delay: 0.15 + i * 0.06, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="inline-block"
            >
              {w}
            </motion.span>{" "}
            </Fragment>
          ))}
          {highlight && (
            <motion.span
              initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ delay: 0.15 + title.split(" ").length * 0.06, duration: 0.6 }}
              className="text-gradient inline-block"
            >
              {highlight}
            </motion.span>
          )}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-6 max-w-2xl text-lg leading-relaxed text-muted"
        >
          {intro}
        </motion.p>
      </div>
    </section>
  );
}
