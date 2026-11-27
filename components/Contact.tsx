"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail } from "lucide-react";
import Reveal from "./Reveal";
import { profile } from "@/lib/data";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {}
  };

  const links = [
    { label: "Email", value: profile.email, href: `mailto:${profile.email}`, Icon: Mail },
    { label: "LinkedIn", value: "areeba-aijaz-", href: profile.linkedin, Icon: Linkedin },
    { label: "GitHub", value: "AreebaAijaz", href: profile.github, Icon: Github },
  ];

  return (
    <section id="contact" className="relative z-10 mx-auto max-w-6xl px-6 py-28">
      <Reveal>
        <div className="relative overflow-hidden rounded-[2rem] border border-line bg-white p-10 sm:p-16">
          <div className="bg-grid absolute inset-0 opacity-70" />
          <motion.div
            className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-accent/20 blur-3xl"
            animate={{ scale: [1, 1.2, 1], opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 8, repeat: Infinity }}
          />
          <div className="relative">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-accent">Contact</p>
            <h2 className="mt-4 max-w-2xl text-4xl font-semibold tracking-tight sm:text-5xl">
              Have a process that should <span className="text-gradient">run itself?</span>
            </h2>
            <p className="mt-5 max-w-xl text-lg text-muted">
              Tell me what you want to build or automate. I usually reply within a day.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={`mailto:${profile.email}?subject=Project%20inquiry`}
                className="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm text-white transition hover:bg-accent"
              >
                Start a project <ArrowUpRight className="h-4 w-4 transition group-hover:rotate-45" />
              </a>
              <button onClick={copy} className="glass inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm">
                {copied ? <Check className="h-4 w-4 text-emerald-600" /> : <Copy className="h-4 w-4" />}
                {copied ? "Copied!" : "Copy email"}
              </button>
            </div>

            <div className="mt-12 grid gap-3 sm:grid-cols-3">
              {links.map(({ label, value, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target={label === "Email" ? undefined : "_blank"}
                  rel="noreferrer"
                  className="ring-glow group flex items-center gap-3 rounded-2xl border border-line bg-paper p-4 transition hover:bg-white"
                >
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent/10 text-accent">
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs text-muted">{label}</span>
                    <span className="block truncate text-sm">{value}</span>
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
