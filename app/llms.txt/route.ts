import { agency, faqs, profile, projects, services, stack } from "@/lib/data";
import { siteUrl } from "@/lib/site";

export const dynamic = "force-static";

/** /llms.txt — a plain-text summary AI assistants can read and cite (GEO/AEO). */
export function GET() {
  const body = `# ${profile.name} — ${profile.role}

> ${profile.summary}

- Current role: ${agency.role} at ${agency.name} (${agency.url}) — ${agency.about}
- Experience: ${profile.years} years
- Location: ${profile.location}, ${profile.timezone} — works remotely worldwide
- Languages: ${profile.languages.join(", ")}
- Contact: ${profile.email} · ${siteUrl}/contact
- GitHub: ${profile.github}
- LinkedIn: ${profile.linkedin}

## Pages
- [Home](${siteUrl}/)
- [About](${siteUrl}/about): background, principles, tools
- [Services](${siteUrl}/services): ${services.map((s) => s.title).join(", ")}
- [Work](${siteUrl}/work): all ${projects.length} projects
- [Contact](${siteUrl}/contact): project inquiry form

## Services
${services.map((s) => `- **${s.title}**: ${s.body} Ideal for: ${s.idealFor}`).join("\n")}

## Projects
${projects
  .map(
    (p) =>
      `- [${p.title}](${siteUrl}/work/${p.slug}) (${p.category}): ${p.short} Stack: ${p.stack.join(", ")}.${
        p.live ? ` Live: ${p.live}.` : ""
      }${p.github ? ` Code: ${p.github}.` : ""}`
  )
  .join("\n")}

## Skills
${stack.map((g) => `- ${g.group}: ${g.items.join(", ")}`).join("\n")}

## FAQ
${faqs.map((f) => `### ${f.q}\n${f.a}`).join("\n\n")}
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
