"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ProjectCard from "./ProjectCard";
import Reveal, { SectionHeading } from "./Reveal";
import { projects } from "@/lib/data";

/** Home-page selection of the strongest projects. */
export default function FeaturedWork({ count = 6 }: { count?: number }) {
  const list = projects.filter((p) => p.featured).slice(0, count);
  return (
    <section id="projects" className="relative z-10 mx-auto max-w-6xl px-6 py-28">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionHeading eyebrow="Selected work" title="Systems I've designed and shipped." />
        <Reveal className="mb-12">
          <Link href="/work" className="group inline-flex items-center gap-2 text-sm font-medium text-accent">
            View all {projects.length} projects <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </Link>
        </Reveal>
      </div>
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {list.map((p, i) => (
          <ProjectCard key={p.slug} p={p} index={i} />
        ))}
      </div>
    </section>
  );
}
