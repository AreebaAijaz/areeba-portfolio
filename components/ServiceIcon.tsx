"use client";

import { motion } from "framer-motion";
import { Bot, Brain, Code2, Workflow } from "lucide-react";
import type { ServiceIcon as Icon } from "@/lib/data";

const icons = { web: Code2, agent: Bot, flow: Workflow, ml: Brain };

/** Icon tile with orbiting dot. */
export default function ServiceIcon({ icon }: { icon: Icon }) {
  const I = icons[icon];
  return (
    <div className="relative grid h-14 w-14 place-items-center rounded-2xl bg-accent text-white shadow-[0_10px_30px_-10px_var(--color-accent)]">
      <I className="h-6 w-6" />
      <motion.span
        className="absolute inset-[-6px]"
        animate={{ rotate: 360 }}
        transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
      >
        <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-accent-2 shadow-[0_0_8px_var(--color-accent-2)]" />
      </motion.span>
    </div>
  );
}
