"use client";

import Image from "next/image";
import Link from "next/link";
import { Fragment, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Github, Linkedin } from "lucide-react";
import NeuralCanvas from "./NeuralCanvas";
import Typewriter from "./Typewriter";
import { agency, profile } from "@/lib/data";

const words = ["I", "build", "AI", "agents,", "automations", "&", "full-stack", "apps."];

export default function Hero() {
  const [imgOk, setImgOk] = useState(true);

  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden pt-28">
      <div className="bg-grid absolute inset-0" />
      <div className="absolute inset-0">
        <NeuralCanvas />
      </div>
      <div className="pointer-events-none absolute -left-40 top-20 h-[420px] w-[420px] rounded-full bg-accent/15 blur-3xl" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-[420px] w-[420px] rounded-full bg-accent-2/15 blur-3xl" />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-14 px-6 md:grid-cols-[1.3fr_1fr]">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="glass inline-flex items-center gap-2 rounded-full px-3 py-1 font-mono text-xs text-muted"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            Available for projects
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="mt-6 font-mono text-sm text-accent"
          >
            {profile.name} — {profile.role}
          </motion.p>
          <motion.a
            href={agency.url}
            target="_blank"
            rel="noreferrer"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="group mt-3 inline-flex items-center gap-2 rounded-full border border-accent/20 bg-white/70 py-1 pl-1 pr-3 text-xs backdrop-blur transition hover:border-accent/50"
          >
            <span className="rounded-full bg-gradient-to-r from-accent to-accent-2 px-2 py-0.5 font-mono text-[10px] text-white">{agency.role}</span>
            <span className="font-medium">{agency.name}</span>
            <ArrowRight className="h-3 w-3 -rotate-45 text-muted transition group-hover:rotate-0 group-hover:text-accent" />
          </motion.a>

          <h1 className="mt-3 text-4xl font-semibold leading-[1.08] tracking-tight sm:text-6xl">
            {words.map((w, i) => (
              <Fragment key={i}>
              <motion.span
                initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ delay: 0.3 + i * 0.08, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className={`inline-block ${w === "AI" || w === "agents," ? "text-gradient" : ""}`}
              >
                {w}
              </motion.span>{" "}
              </Fragment>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1 }}
            className="mt-6 max-w-xl text-lg text-muted"
          >
            {profile.years} years turning ideas into working software — from multi-agent systems and
            WhatsApp bots to production Next.js apps.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.25 }}
            className="glass mt-7 max-w-md rounded-xl px-4 py-3 font-mono text-xs text-muted sm:text-sm"
          >
            <span className="text-accent">areeba@ai</span>:<span className="text-accent-2">~</span>${" "}
            <Typewriter
              lines={[
                "deploying multi-agent orchestrator...",
                "scoring leads with GPT-4 → Slack ✓",
                "syncing Shopify → Odoo invoices ✓",
                "training fraud-detection model...",
              ]}
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <Link
              href="/work"
              className="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm text-white transition hover:bg-accent hover:shadow-[0_10px_30px_-10px_var(--color-accent)]"
            >
              View my work <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </Link>
            <Link href="/contact" className="glass rounded-full px-6 py-3 text-sm transition hover:border-accent/40">
              Let&apos;s talk
            </Link>
            <a aria-label="GitHub" href={profile.github} target="_blank" rel="noreferrer" className="glass grid h-11 w-11 place-items-center rounded-full transition hover:text-accent">
              <Github className="h-4 w-4" />
            </a>
            <a aria-label="LinkedIn" href={profile.linkedin} target="_blank" rel="noreferrer" className="glass grid h-11 w-11 place-items-center rounded-full transition hover:text-accent">
              <Linkedin className="h-4 w-4" />
            </a>
          </motion.div>
        </div>

        {/* Portrait with orbiting rings */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto aspect-square w-full max-w-[380px]"
        >
          <motion.div
            className="absolute inset-0 rounded-full border border-dashed border-accent/30"
            animate={{ rotate: 360 }}
            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          >
            <span className="absolute -top-1.5 left-1/2 h-3 w-3 rounded-full bg-accent shadow-[0_0_12px_var(--color-accent)]" />
          </motion.div>
          <motion.div
            className="absolute inset-6 rounded-full border border-accent-2/30"
            animate={{ rotate: -360 }}
            transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
          >
            <span className="absolute -bottom-1 left-1/3 h-2 w-2 rounded-full bg-accent-2 shadow-[0_0_10px_var(--color-accent-2)]" />
          </motion.div>

          <div className="float absolute inset-12 overflow-hidden rounded-full bg-gradient-to-br from-accent/20 to-accent-2/20 p-1 shadow-[0_30px_80px_-20px_rgba(109,74,255,0.45)]">
            <div className="relative h-full w-full overflow-hidden rounded-full bg-white">
              {imgOk ? (
                <Image
                  src={profile.photo}
                  alt={profile.name}
                  fill
                  priority
                  sizes="300px"
                  className="object-cover"
                  onError={() => setImgOk(false)}
                />
              ) : (
                <div className="grid h-full w-full place-items-center text-6xl font-semibold text-gradient">AA</div>
              )}
            </div>
          </div>

          {[
            { t: "AI Agents", c: "left-0 top-10" },
            { t: "n8n", c: "-right-2 top-1/3" },
            { t: "Next.js", c: "bottom-8 left-4" },
          ].map((b, i) => (
            <motion.span
              key={b.t}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: [0, -6, 0] }}
              transition={{ opacity: { delay: 1.2 + i * 0.15 }, y: { duration: 4 + i, repeat: Infinity, ease: "easeInOut" } }}
              className={`glass absolute ${b.c} rounded-full px-3 py-1 font-mono text-xs shadow-sm`}
            >
              {b.t}
            </motion.span>
          ))}
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 md:block"
      >
        <div className="flex h-9 w-5 justify-center rounded-full border border-line pt-1.5">
          <motion.span
            animate={{ y: [0, 10, 0], opacity: [1, 0.2, 1] }}
            transition={{ duration: 1.8, repeat: Infinity }}
            className="h-1.5 w-1 rounded-full bg-accent"
          />
        </div>
      </motion.div>
    </section>
  );
}
