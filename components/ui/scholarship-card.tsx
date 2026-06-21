"use client";

import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import { CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

type ScholarshipCardProps = {
  icon: LucideIcon;
  title: string;
  description: string;
  benefits: string[];
  index?: number;
  highlight?: boolean;
  className?: string;
};

export function ScholarshipCard({ icon: Icon, title, description, benefits, index = 0, highlight = false, className }: ScholarshipCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -2 }}
      className={cn(
        "group rounded-[var(--radius-xl)] border p-5 transition-all duration-300 ease-[var(--ease-premium)] hover:shadow-[var(--shadow-lift)]",
        highlight
          ? "border-accent/30 bg-gradient-to-br from-[rgb(13_127_232_/_0.04)] to-[rgb(13_127_232_/_0.01)]"
          : "border-border bg-card",
        className
      )}
    >
      <div className="flex items-start gap-4">
        <span className={cn(
          "grid size-12 shrink-0 place-items-center rounded-2xl transition-transform duration-300 group-hover:scale-110",
          highlight ? "bg-accent text-white" : "bg-[rgb(20_185_159_/_0.13)] text-teal-600"
        )}>
          <Icon className="size-5.5" strokeWidth={1.75} aria-hidden />
        </span>
        <div className="min-w-0">
          <h3 className="font-display text-lg font-extrabold text-primary">{title}</h3>
          <p className="mt-1 text-sm leading-6 text-muted-foreground">{description}</p>
        </div>
      </div>
      <div className="mt-4 space-y-2 pl-16">
        {benefits.map((benefit) => (
          <span key={benefit} className="flex items-center gap-2 text-sm font-medium text-primary/80">
            <CheckCircle2 className="size-4 shrink-0 text-teal-600" aria-hidden />
            {benefit}
          </span>
        ))}
      </div>
    </motion.div>
  );
}
