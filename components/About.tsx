"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { animate, useInView } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Reveal, { SectionHeading } from "./Reveal";
import { highlights, profile } from "@/lib/data";

export function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  useEffect(() => {
    if (!inView || !ref.current) return;
    const c = animate(0, to, {
      duration: 1.6,
      ease: "easeOut",
      onUpdate: (v) => { if (ref.current) ref.current.textContent = Math.round(v) + suffix; },
    });
    return () => c.stop();
  }, [inView, to, suffix]);
  return <span ref={ref}>{to}{suffix}</span>;
}

export function Highlights() {
  return (
    <div className="grid grid-cols-2 gap-4">
      {highlights.map((s, i) => (
        <Reveal key={s.label} delay={0.1 + i * 0.08}>
          <div className="ring-glow glass h-full rounded-2xl p-5">
            <div className="text-4xl font-semibold tracking-tight text-gradient">
              <Counter to={s.value} suffix={s.suffix} />
            </div>
            <p className="mt-2 text-sm text-muted">{s.label}</p>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

/** Home-page teaser for the About page. */
export default function About() {
  return (
    <section id="about" className="relative z-10 mx-auto max-w-6xl px-6 py-28">
      <SectionHeading eyebrow="About" title="Engineer first. AI by focus." />
      <div className="grid gap-12 md:grid-cols-[1.4fr_1fr]">
        <div className="space-y-5 text-lg leading-relaxed text-muted">
          {profile.story.slice(0, 2).map((p, i) => (
            <Reveal key={i} delay={i * 0.1}>
              <p className={i === 0 ? "text-ink" : ""}>{p}</p>
            </Reveal>
          ))}
          <Reveal delay={0.2}>
            <Link href="/about" className="group inline-flex items-center gap-2 text-base font-medium text-accent">
              More about me <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>
        <Highlights />
      </div>
    </section>
  );
}
