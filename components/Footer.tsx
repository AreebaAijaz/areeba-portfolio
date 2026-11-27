import Link from "next/link";
import { agency, profile, services } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-line bg-white/60">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-semibold">{profile.name}</p>
          <p className="mt-1 text-sm text-accent">{profile.role}</p>
          <a href={agency.url} target="_blank" rel="noreferrer" className="mt-1 block text-sm text-muted hover:text-accent">
            {agency.role}, {agency.name} ↗
          </a>
          <p className="mt-4 text-sm leading-relaxed text-muted">{profile.summary}</p>
        </div>
        <nav aria-label="Pages">
          <p className="font-mono text-xs uppercase tracking-wider text-muted">Pages</p>
          <ul className="mt-4 space-y-2 text-sm">
            {[
              ["Home", "/"],
              ["About", "/about"],
              ["Services", "/services"],
              ["Work", "/work"],
              ["Contact", "/contact"],
            ].map(([l, h]) => (
              <li key={h}><Link className="hover:text-accent" href={h}>{l}</Link></li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Services">
          <p className="font-mono text-xs uppercase tracking-wider text-muted">Services</p>
          <ul className="mt-4 space-y-2 text-sm">
            {services.map((s) => (
              <li key={s.slug}><Link className="hover:text-accent" href={`/services#${s.slug}`}>{s.title}</Link></li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-muted">Connect</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li><a className="hover:text-accent" href={`mailto:${profile.email}`}>{profile.email}</a></li>
            <li><a className="hover:text-accent" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>
            <li><a className="hover:text-accent" href={profile.github} target="_blank" rel="noreferrer">GitHub</a></li>
            <li><a className="hover:text-accent" href={agency.url} target="_blank" rel="noreferrer">{agency.name}</a></li>
            <li className="text-muted">{profile.location} · {profile.timezone}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-line">
        <p className="mx-auto max-w-6xl px-6 py-5 font-mono text-xs text-muted">
          © {new Date().getFullYear()} {profile.name} · built with Next.js & a few agents
        </p>
      </div>
    </footer>
  );
}
