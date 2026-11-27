import { Building2, Clock, Github, Globe2, Linkedin, Mail } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import ContactForm from "@/components/ContactForm";
import Reveal from "@/components/Reveal";
import FAQ from "@/components/FAQ";
import JsonLd from "@/components/JsonLd";
import { breadcrumbLd, faqLd, pageMeta, siteUrl } from "@/lib/site";
import { agency, faqs, profile } from "@/lib/data";

export const metadata = pageMeta({
  title: `Contact ${profile.name} — Hire an AI Engineer`,
  description: `Contact ${profile.name} to build an AI agent, WhatsApp bot, n8n automation or full-stack web app. Share your project and get a reply within a day.`,
  path: "/contact",
});

const contactFaqs = faqs.filter((f) => /cost|long|remotely/i.test(f.q));

const steps = [
  { t: "I read your message", b: "Usually the same or next day." },
  { t: "Quick call or reply", b: "To understand goals, users and constraints." },
  { t: "Clear proposal", b: "Scope, milestones, timeline and quote." },
];

export default function ContactPage() {
  const contactPageLd = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    url: `${siteUrl}/contact`,
    name: `Contact ${profile.name}`,
    about: { "@id": `${siteUrl}/#person` },
  };

  return (
    <>
      <JsonLd
        data={[
          contactPageLd,
          faqLd(contactFaqs),
          breadcrumbLd([{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }]),
        ]}
      />
      <PageHeader
        eyebrow="Contact"
        title="Let's build something"
        highlight="that runs itself."
        intro="Tell me about your project — what you want to build, automate or fix. The more context, the better my first reply will be."
        crumbs={[{ name: "Home", href: "/" }, { name: "Contact", href: "/contact" }]}
      />

      <section className="relative z-10 mx-auto grid max-w-6xl gap-10 px-6 py-20 lg:grid-cols-[1.5fr_1fr]">
        <Reveal>
          <ContactForm />
        </Reveal>

        <div className="space-y-5">
          <Reveal delay={0.1}>
            <div className="rounded-3xl border border-line bg-white p-6">
              <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-accent">Direct</h2>
              <ul className="mt-4 space-y-3">
                {[
                  { Icon: Mail, label: profile.email, href: `mailto:${profile.email}` },
                  { Icon: Linkedin, label: "LinkedIn", href: profile.linkedin },
                  { Icon: Github, label: "GitHub", href: profile.github },
                  { Icon: Building2, label: `${agency.name} — ${agency.role}`, href: agency.url },
                ].map(({ Icon, label, href }) => (
                  <li key={href}>
                    <a
                      href={href}
                      target={href.startsWith("mailto") ? undefined : "_blank"}
                      rel="noreferrer"
                      className="group flex items-center gap-3 rounded-xl p-2 transition hover:bg-accent/5"
                    >
                      <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent/10 text-accent transition group-hover:bg-accent group-hover:text-white">
                        <Icon className="h-4 w-4" />
                      </span>
                      <span className="truncate text-sm">{label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-2xl border border-line bg-white p-4">
                <Clock className="h-4 w-4 text-accent" />
                <p className="mt-2 text-sm font-medium">Replies within a day</p>
              </div>
              <div className="rounded-2xl border border-line bg-white p-4">
                <Globe2 className="h-4 w-4 text-accent" />
                <p className="mt-2 text-sm font-medium">Remote · {profile.timezone}</p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="rounded-3xl border border-line bg-white p-6">
              <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-accent">What happens next</h2>
              <ol className="relative mt-5 space-y-5 border-l border-line pl-6">
                {steps.map((s, i) => (
                  <li key={s.t} className="relative">
                    <span className="absolute -left-[33px] grid h-5 w-5 place-items-center rounded-full bg-accent font-mono text-[10px] text-white">
                      {i + 1}
                    </span>
                    <p className="text-sm font-medium">{s.t}</p>
                    <p className="text-sm text-muted">{s.b}</p>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>
        </div>
      </section>

      <FAQ items={contactFaqs} title="Before you write" />
    </>
  );
}
