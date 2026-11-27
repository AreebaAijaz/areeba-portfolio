import PortraitOrbit from "@/components/PortraitOrbit";
import PageHeader from "@/components/PageHeader";
import Reveal, { SectionHeading } from "@/components/Reveal";
import { Highlights } from "@/components/About";
import TechStack from "@/components/TechStack";
import FAQ from "@/components/FAQ";
import CTA from "@/components/CTA";
import JsonLd from "@/components/JsonLd";
import Principles from "@/components/Principles";
import AgencyBlock from "@/components/AgencyBlock";
import { agencyLd, breadcrumbLd, faqLd, pageMeta, personLd } from "@/lib/site";
import { faqs, profile, services } from "@/lib/data";

export const metadata = pageMeta({
  title: `About ${profile.name} — ${profile.role}`,
  description: `${profile.summary} Learn about her background, how she works and the tools she uses.`,
  path: "/about",
});

const aboutFaqs = faqs.filter((f) => /Who is|AivoraSoul|remotely|deployment/i.test(f.q));

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={[
          personLd(),
          agencyLd(),
          faqLd(aboutFaqs),
          breadcrumbLd([{ name: "Home", path: "/" }, { name: "About", path: "/about" }]),
        ]}
      />
      <PageHeader
        eyebrow="About"
        title="Engineer first."
        highlight="AI by focus."
        intro={profile.summary}
        crumbs={[{ name: "Home", href: "/" }, { name: "About", href: "/about" }]}
      />

      {/* Story */}
      <section className="relative z-10 mx-auto grid max-w-6xl gap-14 px-6 py-24 md:grid-cols-[1fr_1.3fr]">
        <Reveal>
          <div className="mx-auto flex w-full max-w-sm flex-col items-center">
            <PortraitOrbit />
            <div className="glass mt-8 rounded-2xl px-6 py-3 text-center text-sm">
              <p className="font-semibold">{profile.name}</p>
              <p className="text-muted">{profile.role} · {profile.location}</p>
            </div>
          </div>
        </Reveal>
        <div>
          <SectionHeading eyebrow="My story" title="From web pages to AI systems that do real work." />
          <div className="space-y-5 text-lg leading-relaxed text-muted">
            {profile.story.map((p, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <p className={i === 0 ? "text-ink" : ""}>{p}</p>
              </Reveal>
            ))}
            <Reveal delay={0.3}>
              <dl className="mt-8 grid grid-cols-2 gap-4 text-sm sm:grid-cols-4">
                {[
                  ["Experience", `${profile.years} years`],
                  ["Based in", profile.location],
                  ["Time zone", profile.timezone],
                  ["Languages", profile.languages.join(", ")],
                ].map(([k, v]) => (
                  <div key={k} className="rounded-xl border border-line bg-white p-3">
                    <dt className="font-mono text-[11px] uppercase text-muted">{k}</dt>
                    <dd className="mt-1 font-medium text-ink">{v}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>
      </section>

      <AgencyBlock />

      {/* Numbers */}
      <section className="relative z-10 border-y border-line bg-white/60">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 md:grid-cols-[1fr_1.2fr]">
          <SectionHeading eyebrow="By the numbers" title="Shipped, not just studied." sub="Taken from my GitHub repositories and the projects on this site." />
          <Highlights />
        </div>
      </section>

      {/* Focus areas */}
      <section className="relative z-10 mx-auto max-w-6xl px-6 py-24">
        <SectionHeading eyebrow="What I focus on" title="Four things I do well." />
        <div className="grid gap-5 md:grid-cols-2">
          {services.map((s, i) => (
            <Reveal key={s.slug} delay={i * 0.08}>
              <div className="h-full rounded-2xl border border-line bg-white p-6">
                <p className="font-mono text-xs text-accent">0{i + 1}</p>
                <h3 className="mt-2 text-xl font-semibold">{s.title}</h3>
                <p className="mt-2 text-muted">{s.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <Principles />
      <TechStack />
      <FAQ items={aboutFaqs} title="Quick answers about me" />
      <CTA title="Want to work" highlight="together?" />
    </>
  );
}
