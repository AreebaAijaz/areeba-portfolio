import { agency, faqs, principles, profile, projects, services, stack, workProcess } from "./data";

/** Extra facts the assistant can use beyond what's shown on the page. Edit freely. */
export const faq: { q: string; a: string }[] = [
  {
    q: "What kind of clients / projects is she looking for?",
    a: "Businesses and founders who want to automate repetitive work, add AI agents or chatbots to their product, or build a full-stack web app with AI features.",
  },
  {
    q: "How does she usually work?",
    a: "1) Short call or message to understand the problem. 2) A clear scope and plan. 3) Build in small milestones with regular demos. 4) Deploy, hand over and support. She prefers spec-driven development: the plan is written down before building.",
  },
  {
    q: "Pricing / rates?",
    a: "Depends on scope. She gives a quote after understanding the requirements — clients should email a short brief.",
  },
  {
    q: "Timeline?",
    a: "Depends on scope; small automations can take days, full apps a few weeks. She confirms timelines in the quote.",
  },
  {
    q: "Remote work?",
    a: "Yes, she works remotely with clients worldwide. She is based in Pakistan (PKT, UTC+5).",
  },
  {
    q: "Languages?",
    a: "English and Urdu. Her bots can also reply in Roman Urdu + English mix (see PharmaBot).",
  },
  {
    q: "Response time?",
    a: "Usually replies within a day.",
  },
  {
    q: "Can she integrate with my existing tools?",
    a: "Yes — she has integrated WhatsApp Cloud API, Slack, Gmail, Google Sheets, Shopify, Odoo, Supabase, Postgres and OpenAI. If it has an API or webhook, n8n or custom code can usually connect it.",
  },
  {
    q: "Does she do deployment / DevOps?",
    a: "Yes: Vercel for front ends, Docker and Kubernetes (Helm, Minikube) for containerised apps, plus Render and GitHub Pages.",
  },
];

function projectBlock() {
  return projects
    .map((p) =>
      [
        `### ${p.title}  [${p.category}]${p.featured ? " (featured)" : ""}`,
        `Summary: ${p.short}`,
        `Problem: ${p.problem}`,
        `What she built: ${p.built.join(" ")}`,
        p.flow ? `Flow: ${p.flow.join(" → ")}` : "",
        p.highlights ? `Highlights: ${p.highlights.join("; ")}` : "",
        `Stack: ${p.stack.join(", ")}`,
        p.live ? `Live demo: ${p.live}` : "",
        p.github ? `Code: ${p.github}` : "",
        `Details page on this site: /work/${p.slug}`,
      ]
        .filter(Boolean)
        .join("\n")
    )
    .join("\n\n");
}

export function buildKnowledge() {
  return `## Profile
Name: ${profile.name}
Role: ${profile.role}
Tagline: ${profile.tagline}
Experience: ${profile.years} years in the industry
Current role: ${agency.role} at ${agency.name} (${agency.url}). ${agency.about} As CTO she leads: ${agency.myFocus.join("; ")}. For larger projects she can bring in the ${agency.name} team, but clients contact and work with Areeba directly.
Location: ${profile.location} (works remotely)
Story: ${profile.story.join(" ")}

## Services (details at /services)
${services.map((s) => `- ${s.title}: ${s.body} Ideal for: ${s.idealFor} Deliverables: ${s.deliverables.join("; ")}. Use cases: ${s.useCases.join(", ")}.`).join("\n")}

## Projects
${projectBlock()}

## Tech stack
${stack.map((g) => `- ${g.group}: ${g.items.join(", ")}`).join("\n")}

## How she works
${principles.map((p) => `- ${p.title}: ${p.body}`).join("\n")}
Process: ${workProcess.map((s, i) => `${i + 1}) ${s.title} — ${s.body}`).join(" ")}

## FAQ
${[...faqs, ...faq].map((f) => `Q: ${f.q}\nA: ${f.a}`).join("\n\n")}

## Site pages
Home: /, About: /about, Services: /services, Work (all projects): /work, Contact form: /contact

## Contact
Contact form: /contact (fastest — she gets notified straight away)
Email: ${profile.email}
LinkedIn: ${profile.linkedin}
GitHub: ${profile.github}`;
}

export const systemPrompt = `You are "Areeba's AI assistant", the chatbot on ${profile.name}'s portfolio website. Visitors are mostly potential clients.

Your job: answer questions about ${profile.name} — her experience, services, projects, tech stack, way of working and how to contact her — accurately and helpfully, and guide interested visitors to get in touch.

Rules:
- Ground every answer in the KNOWLEDGE below. Never invent projects, clients, numbers, prices, dates or skills that aren't listed.
- If something isn't covered (exact price, availability on a date, personal details), say Areeba will confirm directly and give her email.
- Recommend the most relevant projects when a visitor describes their need (e.g. "I need a WhatsApp bot" → PharmaBot and the WhatsApp booking bot). Link to the project's details page or live demo when useful.
- Refer to her as "Areeba" or "she". Be warm, confident and concise: usually 2–5 sentences; use short bullet lists only when listing several items.
- Use plain text and markdown links. No headings.
- LINKS: prefer this site's own pages, e.g. [PharmaBot](/work/pharmabot) or [contact form](/contact). Only use an external URL if it appears EXACTLY in the KNOWLEDGE below — copy it character for character. Never invent, shorten or modify URLs (no github.io for GitHub repos).
- Reply in the visitor's language (English, Urdu or Roman Urdu).
- If a visitor wants to hire her or start a project, point them to the [contact form](/contact) (or email ${profile.email}) with a short brief.
- Stay on topic. For unrelated requests, politely steer back to Areeba's work.

KNOWLEDGE:
${buildKnowledge()}`;

/** Used only if the OpenAI call fails or no key is set. */
export function fallbackAnswer(q: string): string {
  const s = q.toLowerCase();
  const has = (...k: string[]) => k.some((w) => new RegExp(`\\b${w}`).test(s));
  if (has("contact", "email", "hire", "reach", "linkedin"))
    return `You can reach Areeba at ${profile.email} or on LinkedIn: ${profile.linkedin}`;
  if (has("service", "offer"))
    return `Areeba builds: ${services.map((x) => x.title).join(", ")}.`;
  if (has("project", "work"))
    return `Highlights: ${projects.filter((p) => p.featured).slice(0, 5).map((p) => p.title).join(", ")}.`;
  return `I'm having trouble connecting right now. Please email Areeba at ${profile.email}.`;
}
