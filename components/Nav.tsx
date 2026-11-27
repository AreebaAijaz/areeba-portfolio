"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { profile } from "@/lib/data";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/work", label: "Work" },
  { href: "/contact", label: "Contact" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 20);
    on();
    window.addEventListener("scroll", on);
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-3 z-50 flex justify-center px-4"
    >
      <nav
        className={`flex w-full max-w-5xl items-center justify-between rounded-full px-5 py-2.5 transition-all duration-300 ${
          scrolled ? "glass shadow-[0_8px_30px_rgba(20,10,60,0.06)]" : "border border-transparent"
        }`}
      >
        <Link href="/" className="flex items-center gap-2 font-semibold tracking-tight">
          <span className="relative grid h-7 w-7 place-items-center rounded-lg bg-ink font-mono text-xs text-white">
            AA
            <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-accent-2 shadow-[0_0_8px_var(--color-accent-2)]" />
          </span>
          <span className="hidden sm:inline">{profile.name}</span>
        </Link>

        <ul className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className={`relative rounded-full px-3.5 py-1.5 text-sm transition hover:text-ink ${isActive(l.href) ? "text-ink" : "text-muted"}`}
              >
                {isActive(l.href) && (
                  <motion.span layoutId="nav-active" className="absolute inset-0 rounded-full bg-accent/10" transition={{ type: "spring", stiffness: 400, damping: 30 }} />
                )}
                <span className="relative">{l.label}</span>
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <Link
            href="/contact"
            className="hidden rounded-full bg-ink px-4 py-1.5 text-sm text-white transition hover:bg-accent sm:block"
          >
            Hire me
          </Link>
          <button
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="grid h-8 w-8 place-items-center rounded-full border border-line md:hidden"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {open && (
        <motion.ul
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass absolute top-16 w-[calc(100%-2rem)] max-w-5xl rounded-2xl p-2 md:hidden"
        >
          {links.map((l) => (
            <li key={l.href}>
              <Link onClick={() => setOpen(false)} href={l.href} className={`block rounded-xl px-4 py-3 text-sm hover:bg-accent/5 ${isActive(l.href) ? "bg-accent/10 font-medium" : ""}`}>
                {l.label}
              </Link>
            </li>
          ))}
          <li className="p-2">
            <Link onClick={() => setOpen(false)} href="/contact" className="block rounded-full bg-ink px-4 py-3 text-center text-sm text-white">
              Hire me
            </Link>
          </li>
        </motion.ul>
      )}
    </motion.header>
  );
}
