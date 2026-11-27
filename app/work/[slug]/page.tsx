import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, ArrowUpRight, Github } from "lucide-react";
import Reveal from "@/components/Reveal";
import FlowDiagram from "@/components/FlowDiagram";
import JsonLd from "@/components/JsonLd";
import CTA from "@/components/CTA";
import { breadcrumbLd, pageMeta, projectLd } from "@/lib/site";
import { profile, projects, services } from "@/lib/data";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) return {};
  return pageMeta({
    title: `${p.title} — ${p.featured ? "Case Study" : "Project"} | ${profile.name}`,
    description: `${p.short} Built with ${p.stack.slice(0, 5).join(", ")}.`,
    path: `/work/${p.slug}`,
  });
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const idx = projects.findIndex((x) => x.slug === slug);
  if (idx === -1) notFound();
  const p = projects[idx];
  const featured = projects.filter((x) => x.featured);
  const next = featured[(featured.findIndex((x) => x.slug === slug) + 1) % featured.length];
  const relatedServices = services.filter((s) => s.related.includes(p.slug));

  return (
    <article className="relative z-10">
      <JsonLd
        data={[
          projectLd(p.slug),
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "Work", path: "/work" },
            { name: p.title, path: `/work/${p.slug}` },
          ]),
        ]}
      />
      <div className="bg-grid absolute inset-x-0 top-0 h-[520px]" />
      <div className="relative mx-auto max-w-4xl px-6 pb-24 pt-32">
        <Reveal>
          <Link href="/work" className="inline-flex items-center gap-2 text-sm text-muted hover:text-accent">
            <ArrowLeft className="h-4 w-4" /> All projects
          </Link>
        </Reveal>

        <Reveal delay={0.05}>
          <span className="mt-8 inline-block rounded-full bg-accent/10 px-3 py-1 font-mono text-xs text-accent">{p.category}</span>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">{p.title}</h1>
          <p className="mt-4 max-w-2xl text-lg text-muted">{p.short}</p>
        </Reveal>

        <Reveal delay={0.1} className="mt-8 flex flex-wrap gap-3">
          {p.live && (
            <a href={p.live} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm text-white transition hover:bg-accent">
              Live demo <ArrowUpRight className="h-4 w-4" />
            </a>
          )}
          {p.github && (
            <a href={p.github} target="_blank" rel="noreferrer" className="glass inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm">
              <Github className="h-4 w-4" /> Source code
            </a>
          )}
        </Reveal>

        {p.flow && (
          <Reveal delay={0.15} className="mt-14">
            <FlowDiagram steps={p.flow} />
          </Reveal>
        )}

        <div className="mt-14 grid gap-10 md:grid-cols-[1fr_220px]">
          <div className="space-y-10">
            {p.featured && (
            <Reveal>
              <h2 className="font-mono text-xs uppercase tracking-[0.25em] text-accent">The problem</h2>
              <p className="mt-3 text-lg leading-relaxed">{p.problem}</p>
            </Reveal>
            )}
            <Reveal>
              <h2 className="font-mono text-xs uppercase tracking-[0.25em] text-accent">{p.featured ? "What I built" : "What it includes"}</h2>
              <ul className="mt-4 space-y-3">
                {p.built.map((b, i) => (
                  <li key={i} className="flex gap-3 leading-relaxed text-muted">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    {b}
                  </li>
                ))}
              </ul>
            </Reveal>
            {p.highlights && (
              <Reveal className="grid gap-3 sm:grid-cols-2">
                {p.highlights.map((h) => (
                  <div key={h} className="rounded-2xl border border-line bg-white p-5 font-semibold text-gradient">{h}</div>
                ))}
              </Reveal>
            )}
          </div>
          <Reveal>
            <aside className="rounded-2xl border border-line bg-white p-5">
              <h2 className="font-mono text-xs uppercase tracking-[0.25em] text-accent">Stack</h2>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {p.stack.map((s) => (
                  <span key={s} className="rounded-full border border-line px-2.5 py-1 text-xs text-muted">{s}</span>
                ))}
              </div>
            </aside>
            {relatedServices.length > 0 && (
              <aside className="mt-4 rounded-2xl border border-line bg-white p-5">
                <h2 className="font-mono text-xs uppercase tracking-[0.25em] text-accent">Service</h2>
                <ul className="mt-3 space-y-2 text-sm">
                  {relatedServices.map((s) => (
                    <li key={s.slug}>
                      <Link href={`/services#${s.slug}`} className="hover:text-accent">{s.title} →</Link>
                    </li>
                  ))}
                </ul>
              </aside>
            )}
          </Reveal>
        </div>

        {next && next.slug !== p.slug && (
          <Reveal className="mt-20">
            <Link href={`/work/${next.slug}`} className="ring-glow group flex items-center justify-between rounded-3xl border border-line bg-white p-7">
              <span>
                <span className="block font-mono text-xs text-muted">Next project</span>
                <span className="mt-1 block text-xl font-semibold">{next.title}</span>
              </span>
              <ArrowUpRight className="h-6 w-6 transition group-hover:rotate-45 group-hover:text-accent" />
            </Link>
          </Reveal>
        )}
      </div>
      <CTA title="Need a system like" highlight="this one?" />
    </article>
  );
}
