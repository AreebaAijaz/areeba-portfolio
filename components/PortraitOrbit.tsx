"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { profile } from "@/lib/data";

/** Circular portrait with slowly rotating rings (matches the home hero). */
export default function PortraitOrbit() {
  return (
    <div className="relative aspect-square w-full max-w-[340px]">
      <div className="absolute inset-4 rounded-full bg-gradient-to-br from-accent/30 to-accent-2/30 blur-2xl" />
      <motion.div
        className="absolute inset-0 rounded-full border border-dashed border-accent/30"
        animate={{ rotate: 360 }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
      >
        <span className="absolute -top-1.5 left-1/2 h-3 w-3 rounded-full bg-accent shadow-[0_0_12px_var(--color-accent)]" />
      </motion.div>
      <motion.div
        className="absolute inset-5 rounded-full border border-accent-2/30"
        animate={{ rotate: -360 }}
        transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
      >
        <span className="absolute -bottom-1 left-1/3 h-2 w-2 rounded-full bg-accent-2 shadow-[0_0_10px_var(--color-accent-2)]" />
      </motion.div>
      <div className="float absolute inset-10 rounded-full bg-gradient-to-br from-accent to-accent-2 p-1 shadow-[0_30px_80px_-20px_rgba(109,74,255,0.45)]">
        <div className="relative h-full w-full overflow-hidden rounded-full bg-white">
          <Image src={profile.photo} alt={`Portrait of ${profile.name}`} fill sizes="300px" className="object-cover" />
        </div>
      </div>
    </div>
  );
}
