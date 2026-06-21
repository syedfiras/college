"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { cn } from "@/lib/utils";

type TestimonialCardProps = {
  quote: string;
  name: string;
  role: string;
  initials: string;
  variant?: "student" | "parent";
  className?: string;
};

const colorMap = {
  student: {
    badge: "bg-[rgb(13_127_232_/_0.11)] text-accent",
    initials: "bg-[rgb(13_127_232_/_0.11)] text-accent",
    quote: "text-accent/25",
    border: "hover:border-accent/30"
  },
  parent: {
    badge: "bg-[rgb(233_169_58_/_0.16)] text-[#80520b]",
    initials: "bg-[rgb(233_169_58_/_0.16)] text-[#80520b]",
    quote: "text-[rgb(233_169_58_/_0.25)]",
    border: "hover:border-[rgb(233_169_58_/_0.3)]"
  }
};

export function TestimonialCard({ quote, name, role, initials, variant = "student", className }: TestimonialCardProps) {
  const colors = colorMap[variant];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -3 }}
      className={cn(
        "group flex h-full flex-col rounded-[var(--radius-xl)] border border-border bg-card p-7 transition-all duration-300 ease-[var(--ease-premium)] hover:shadow-[var(--shadow-lift)]",
        colors.border,
        className
      )}
    >
      <Quote className={cn("size-7 shrink-0", colors.quote)} aria-hidden />
      <blockquote className="mt-4 flex-1 text-base leading-7 text-primary/85">
        &ldquo;{quote}&rdquo;
      </blockquote>
      <div className="mt-6 flex items-center gap-3 border-t border-border pt-5">
        <span className={cn("grid size-10 shrink-0 place-items-center rounded-full text-sm font-extrabold", colors.initials)}>
          {initials}
        </span>
        <div>
          <p className="font-display text-sm font-extrabold text-primary">{name}</p>
          <p className="mt-0.5 text-xs font-semibold text-muted-foreground">{role}</p>
        </div>
      </div>
    </motion.div>
  );
}
