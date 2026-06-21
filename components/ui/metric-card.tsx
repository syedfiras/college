"use client";

import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import { AnimatedCounter } from "@/components/ui/animated-counter";
import { cn } from "@/lib/utils";

type MetricCardProps = {
  icon: LucideIcon;
  label: string;
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  detail: string;
  index?: number;
  className?: string;
};

export function MetricCard({ icon: Icon, label, value, prefix, suffix, decimals, detail, index = 0, className }: MetricCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "flex items-start gap-4 rounded-[var(--radius-xl)] border border-border/60 bg-white/70 p-5 backdrop-blur-sm transition-shadow duration-300 hover:shadow-[var(--shadow-soft)]",
        className
      )}
    >
      <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-[rgb(13_127_232_/_0.1)] text-accent">
        <Icon className="size-5" strokeWidth={1.75} aria-hidden />
      </span>
      <div>
        <p className="font-display text-2xl font-extrabold text-primary">
          <AnimatedCounter value={value} prefix={prefix} suffix={suffix} decimals={decimals} />
        </p>
        <p className="mt-0.5 text-sm font-bold text-primary">{label}</p>
        <p className="mt-0.5 text-xs font-semibold text-muted-foreground">{detail}</p>
      </div>
    </motion.div>
  );
}
