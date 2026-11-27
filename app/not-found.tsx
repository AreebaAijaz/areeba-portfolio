import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page not found — Areeba Aijaz",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="relative flex min-h-[80vh] items-center justify-center overflow-hidden px-6 pt-24 text-center">
      <div className="bg-grid absolute inset-0" />
      <div className="relative">
        <p className="font-mono text-sm text-accent">404 · route not found</p>
        <h1 className="mt-4 text-5xl font-semibold tracking-tight">This page wandered off.</h1>
        <p className="mt-4 text-muted">Even the agents couldn&apos;t find it. Try one of these instead:</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {[
            ["Home", "/"],
            ["Work", "/work"],
            ["Services", "/services"],
            ["Contact", "/contact"],
          ].map(([l, h]) => (
            <Link key={h} href={h} className="glass rounded-full px-5 py-2.5 text-sm transition hover:border-accent/40 hover:text-accent">
              {l}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
