import PageHeader from "@/components/PageHeader";
import Projects from "@/components/Projects";
import CTA from "@/components/CTA";
import JsonLd from "@/components/JsonLd";
import { breadcrumbLd, pageMeta, workListLd } from "@/lib/site";
import { profile, projects } from "@/lib/data";

export const metadata = pageMeta({
  title: `Work & Projects — ${profile.name}`,
  description: `${projects.length} projects by ${profile.name}: multi-agent AI systems, RAG chatbots, WhatsApp bots, n8n automations, Stripe APIs and full-stack Next.js apps — with problem, build and stack for each.`,
  path: "/work",
});

export default function WorkPage() {
  return (
    <>
      <JsonLd data={[workListLd(), breadcrumbLd([{ name: "Home", path: "/" }, { name: "Work", path: "/work" }])]} />
      <PageHeader
        eyebrow="Work"
        title="Systems I've designed"
        highlight="and shipped."
        intro="Every project below comes from real code on GitHub. Open any card to see the problem, what I built, how it flows and the stack behind it."
        crumbs={[{ name: "Home", href: "/" }, { name: "Work", href: "/work" }]}
      />
      <Projects heading={false} />
      <CTA title="Want something like this" highlight="for your business?" />
    </>
  );
}
