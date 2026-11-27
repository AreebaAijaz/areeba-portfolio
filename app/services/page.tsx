import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";
import Process from "@/components/Process";
import FAQ from "@/components/FAQ";
import CTA from "@/components/CTA";
import JsonLd from "@/components/JsonLd";
import ServiceIcon from "@/components/ServiceIcon";
import { breadcrumbLd, faqLd, pageMeta, serviceLd } from "@/lib/site";
import { agency, faqs, profile, projects, services } from "@/lib/data";

export const metadata = pageMeta({
  title: `Services — AI Agents, n8n Automations & Full-Stack Apps | ${profile.name}`,
  description:
    "Hire Areeba Aijaz for AI agent development, RAG chatbots, WhatsApp bots, n8n workflow automation, full-stack Next.js/FastAPI apps and machine learning. Remote, worldwide.",
  path: "/services",
});

const serviceFaqs = faqs.filter((f) => !/Who is|AivoraSoul/i.test(f.q));

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={[
          serviceLd(),
          faqLd(serviceFaqs),
          breadcrumbLd([{ name: "Home", path: "/" }, { name: "Services", path: "/services" }]),
        ]}
      />
      <PageHeader
        eyebrow="Services"
        title="AI that does the work,"
        highlight="software that ships."
        intro="I help businesses automate repetitive work, add AI agents to their products and build full-stack applications — from the first spec to a deployed, documented system."
        crumbs={[{ name: "Home", href: "/" }, { name: "Services", href: "/services" }]}
      />

      {/* Quick jump */}
      <nav aria-label="Services" className="sticky top-20 z-30 mx-auto mt-8 flex max-w-fit flex-wrap justify-center gap-2 rounded-full px-2 py-2 glass">
        {services.map((s) => (
          <a key={s.slug} href={`#${s.slug}`} className="rounded-full px-4 py-1.5 text-sm text-muted transition hover:bg-accent/10 hover:text-ink">
            {s.title}
          </a>
        ))}
      </nav>

      <div className="relative z-10 mx-auto max-w-6xl space-y-10 px-6 py-16">
        {services.map((s, i) => {
          const related = projects.filter((p) => s.related.includes(p.slug));
          return (
            <section key={s.slug} id={s.slug} className="scroll-mt-36">
              <Reveal>
                <article className="ring-glow relative overflow-hidden rounded-[2rem] border border-line bg-white p-8 sm:p-10">
                  <span className="pointer-events-none absolute -right-4 -top-10 font-mono text-[9rem] font-bold leading-none text-accent/5">
                    0{i + 1}
                  </span>
                  <div className="relative grid gap-10 lg:grid-cols-[1.1fr_1fr]">
                    <div>
                      <ServiceIcon icon={s.icon} />
                      <h2 className="mt-5 text-3xl font-semibold tracking-tight">{s.title}</h2>
                      <p className="mt-3 text-lg text-muted">{s.body}</p>
                      <p className="mt-5 rounded-xl bg-accent/5 p-4 text-sm leading-relaxed">
                        <span className="font-semibold text-accent">Ideal for: </span>
                        {s.idealFor}
                      </p>
                      <div className="mt-6 flex flex-wrap gap-1.5">
                        {s.tools.map((t) => (
                          <span key={t} className="rounded-full border border-line px-3 py-1 text-xs text-muted">{t}</span>
                        ))}
                      </div>
                    </div>
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-1">
                      <div>
                        <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-accent">What you get</h3>
                        <ul className="mt-3 space-y-2">
                          {s.deliverables.map((d) => (
                            <li key={d} className="flex gap-2 text-sm">
                              <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent-2" /> {d}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-accent">Typical use cases</h3>
                        <ul className="mt-3 flex flex-wrap gap-2">
                          {s.useCases.map((u) => (
                            <li key={u} className="rounded-lg bg-paper px-3 py-1.5 text-sm">{u}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  {related.length > 0 && (
                    <div className="relative mt-10 border-t border-line pt-6">
                      <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-muted">Proof — related projects</h3>
                      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                        {related.map((p) => (
                          <Link
                            key={p.slug}
                            href={`/work/${p.slug}`}
                            className="group flex items-start justify-between gap-2 rounded-xl border border-line p-4 transition hover:border-accent/40 hover:bg-accent/5"
                          >
                            <span className="text-sm font-medium">{p.title}</span>
                            <ArrowUpRight className="h-4 w-4 shrink-0 text-muted transition group-hover:rotate-45 group-hover:text-accent" />
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </article>
              </Reveal>
            </section>
          );
        })}
      </div>

      <section className="relative z-10 mx-auto max-w-6xl px-6">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-dashed border-accent/40 bg-accent/5 p-6 sm:flex-row sm:items-center">
            <p className="text-sm leading-relaxed">
              <span className="font-semibold">Bigger project?</span> As {agency.role} of{" "}
              <a href={agency.url} target="_blank" rel="noreferrer" className="font-medium text-accent underline underline-offset-2">{agency.name}</a>, I can bring in a full team — design, marketing and more engineers — while you keep working directly with me.
            </p>
            <Link href="/contact" className="shrink-0 rounded-full bg-ink px-5 py-2.5 text-sm text-white transition hover:bg-accent">Discuss it</Link>
          </div>
        </Reveal>
      </section>

      <Process />
      <FAQ items={serviceFaqs} />
      <CTA title="Not sure which service" highlight="fits?" body="Describe the problem in a few lines — I'll suggest the simplest thing that works." />
    </>
  );
}
