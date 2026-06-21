"use client";

import { motion } from "framer-motion";
import { recruiters } from "@/constants/site";

export function RecruiterStrip() {
  const logos = [...recruiters, ...recruiters];

  return (
    <div className="overflow-hidden rounded-[1.25rem] border border-border bg-white py-3 shadow-[var(--shadow-quiet)]">
      <motion.div
        className="flex w-max gap-2.5 px-3"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 32, repeat: Infinity, ease: "linear" }}
      >
        {logos.map((logo, index) => (
          <div
            key={`${logo}-${index}`}
            className="grid h-12 min-w-[110px] place-items-center rounded-xl bg-secondary/60 px-4 text-xs font-extrabold tracking-tight text-primary/70"
          >
            {logo}
          </div>
        ))}
      </motion.div>
    </div>
  );
}
