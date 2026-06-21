"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

type DomainTagProps = {
  label: string;
  index?: number;
};

const accentMap = [
  "bg-[rgb(13_127_232_/_0.1)] text-[#075eb3] border-[rgb(13_127_232_/_0.2)]",
  "bg-[rgb(20_185_159_/_0.1)] text-[#047a69] border-[rgb(20_185_159_/_0.2)]",
  "bg-[rgb(124_58_237_/_0.1)] text-[#5b21b6] border-[rgb(124_58_237_/_0.2)]",
  "bg-[rgb(233_169_58_/_0.12)] text-[#80520b] border-[rgb(233_169_58_/_0.2)]",
  "bg-[rgb(16_185_129_/_0.1)] text-[#047857] border-[rgb(16_185_129_/_0.2)]",
  "bg-[rgb(13_127_232_/_0.08)] text-[#075eb3] border-[rgb(13_127_232_/_0.15)]",
  "bg-[rgb(20_185_159_/_0.08)] text-[#047a69] border-[rgb(20_185_159_/_0.15)]",
  "bg-[rgb(233_169_58_/_0.1)] text-[#80520b] border-[rgb(233_169_58_/_0.18)]",
] as const;

export function DomainTag({ label, index = 0 }: DomainTagProps) {
  return (
    <motion.span
      initial={{ opacity: 0, scale: 0.92 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{ duration: 0.3, delay: index * 0.025, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ scale: 1.06 }}
      className={cn(
        "inline-flex rounded-full border px-3 py-1 text-[0.68rem] font-extrabold tracking-wide transition-colors duration-200",
        accentMap[index % accentMap.length],
      )}
    >
      {label}
    </motion.span>
  );
}
