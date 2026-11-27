import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import FeaturedWork from "@/components/FeaturedWork";
import Process from "@/components/Process";
import TechStack from "@/components/TechStack";
import CTA from "@/components/CTA";
import JsonLd from "@/components/JsonLd";
import { agencyLd, pageMeta, personLd, serviceLd, websiteLd } from "@/lib/site";
import { profile } from "@/lib/data";

export const metadata = pageMeta({
  title: `${profile.name} — Full-Stack AI Engineer & AI Automation`,
  description: `${profile.summary} Explore projects in multi-agent systems, RAG chatbots, WhatsApp bots and n8n automations.`,
  path: "/",
});

export default function Home() {
  return (
    <>
      <JsonLd data={[personLd(), agencyLd(), websiteLd(), serviceLd()]} />
      <Hero />
      <About />
      <Services />
      <FeaturedWork />
      <Process />
      <TechStack compact />
      <CTA />
    </>
  );
}
