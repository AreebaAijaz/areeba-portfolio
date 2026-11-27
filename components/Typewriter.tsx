"use client";

import { useEffect, useState } from "react";

/** Cycles through lines with a type / delete effect. */
export default function Typewriter({ lines, className = "" }: { lines: string[]; className?: string }) {
  const [i, setI] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const full = lines[i % lines.length];
    let delay = deleting ? 28 : 55;
    if (!deleting && text === full) delay = 1600;
    if (deleting && text === "") delay = 300;

    const t = setTimeout(() => {
      if (!deleting && text === full) setDeleting(true);
      else if (deleting && text === "") { setDeleting(false); setI((v) => v + 1); }
      else setText(full.slice(0, text.length + (deleting ? -1 : 1)));
    }, delay);
    return () => clearTimeout(t);
  }, [text, deleting, i, lines]);

  return (
    <span className={className}>
      {text}
      <span className="blink ml-0.5 inline-block h-[1em] w-[7px] translate-y-[2px] bg-accent" />
    </span>
  );
}
