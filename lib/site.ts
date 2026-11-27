import type { Metadata } from "next";
import { agency, faqs, profile, projects, services, stack } from "./data";

/** Set NEXT_PUBLIC_SITE_URL to your real domain once deployed (e.g. https://areebaaijaz.com). */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://areebaaijaz.vercel.app").replace(/\/$/, "");

export const keywords = [
  "Areeba Aijaz",
  "Full-Stack AI Engineer",
  "AivoraSoul CTO",
  "AivoraSoul co-founder",
  "AI engineer Pakistan",
  "AI agent developer",
  "OpenAI Agents SDK developer",
  "n8n automation expert",
  "WhatsApp chatbot developer",
  "RAG chatbot developer",
  "Next.js developer",
  "FastAPI developer",
  "AI automation freelancer",
  "MCP server developer",
];

export function pageMeta({
  title,
  description,
  path = "/",
  image,
}: {
  title: string;
  description: string;
  path?: string;
  image?: string;
}): Metadata {
  const url = `${siteUrl}${path}`;
  const img = image || "/opengraph-image";
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: `${profile.name} — ${profile.role}`,
      type: "website",
      locale: "en_US",
      images: [{ url: img, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [img],
    },
  };
}

/* ---------------- JSON-LD (structured data for Google & AI answer engines) ---------------- */

export const personLd = () => ({
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${siteUrl}/#person`,
  name: profile.name,
  jobTitle: profile.role,
  description: profile.summary,
  url: siteUrl,
  image: `${siteUrl}${profile.photo}`,
  email: `mailto:${profile.email}`,
  address: { "@type": "PostalAddress", addressCountry: "PK" },
  knowsLanguage: profile.languages,
  sameAs: [profile.github, profile.linkedin],
  worksFor: { "@id": `${siteUrl}/#agency` },
  hasOccupation: [
    { "@type": "Occupation", name: profile.role },
    { "@type": "Occupation", name: `${agency.role}, ${agency.name}` },
  ],
  knowsAbout: Array.from(new Set(stack.flatMap((g) => g.items))).slice(0, 30),
});

export const agencyLd = () => ({
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${siteUrl}/#agency`,
  name: agency.name,
  url: agency.url,
  slogan: agency.tagline,
  description: agency.about,
  founder: { "@id": `${siteUrl}/#person` },
  employee: { "@type": "Person", "@id": `${siteUrl}/#person`, name: profile.name, jobTitle: agency.role },
});

export const websiteLd = () => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${siteUrl}/#website`,
  url: siteUrl,
  name: `${profile.name} — ${profile.role}`,
  description: profile.summary,
  inLanguage: "en",
  publisher: { "@id": `${siteUrl}/#person` },
});

export const serviceLd = () => ({
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${siteUrl}/#service`,
  name: `${profile.name} — AI Engineering & Automation`,
  url: `${siteUrl}/services`,
  image: `${siteUrl}${profile.photo}`,
  email: profile.email,
  areaServed: "Worldwide",
  provider: { "@id": `${siteUrl}/#person` },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Services",
    itemListElement: services.map((s) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: s.title, description: s.body, url: `${siteUrl}/services#${s.slug}` },
    })),
  },
});

export const faqLd = (items = faqs) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: items.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
});

export const breadcrumbLd = (items: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((it, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: it.name,
    item: `${siteUrl}${it.path}`,
  })),
});

export const projectLd = (slug: string) => {
  const p = projects.find((x) => x.slug === slug);
  if (!p) return null;
  return {
    "@context": "https://schema.org",
    "@type": p.github ? "SoftwareSourceCode" : "CreativeWork",
    name: p.title,
    description: p.short,
    url: `${siteUrl}/work/${p.slug}`,
    author: { "@id": `${siteUrl}/#person` },
    keywords: p.stack.join(", "),
    ...(p.github ? { codeRepository: p.github } : {}),
    ...(p.live ? { sameAs: p.live } : {}),
  };
};

export const workListLd = () => ({
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: `Projects by ${profile.name}`,
  itemListElement: projects.map((p, i) => ({
    "@type": "ListItem",
    position: i + 1,
    url: `${siteUrl}/work/${p.slug}`,
    name: p.title,
  })),
});
