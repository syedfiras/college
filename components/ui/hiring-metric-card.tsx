"use client";

import { AnimatedCounter } from "@/components/ui/animated-counter";
import { Building2, ScrollText, ShieldCheck, UsersRound } from "lucide-react";
import { motion } from "framer-motion";

const iconMap = {
  building2: Building2,
  shieldCheck: ShieldCheck,
  usersRound: UsersRound,
  scrollText: ScrollText,
} as const;

type HiringMetricCardProps = {
  icon: keyof typeof iconMap;
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  label: string;
  detail: string;
  index?: number;
};

export function HiringMetricCard({
  icon,
  value,
  prefix = "",
  suffix = "",
  decimals = 0,
  label,
  detail,
  index = 0,
}: HiringMetricCardProps) {
  const Icon = iconMap[icon];
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
      className="rounded-[var(--radius-md)] border border-border bg-white p-4 shadow-[var(--shadow-quiet)] transition-all duration-300 ease-[var(--ease-premium)] hover:-translate-y-0.5 hover:shadow-[var(--shadow-soft)]"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="font-display text-xl font-extrabold leading-none text-primary sm:text-2xl">
            <AnimatedCounter value={value} prefix={prefix} suffix={suffix} decimals={decimals} />
          </p>
          <p className="mt-1.5 text-[0.7rem] font-extrabold leading-tight text-primary">{label}</p>
        </div>
        <span className="grid size-8 shrink-0 place-items-center rounded-[var(--radius-sm)] bg-[rgb(13_127_232_/_0.1)] text-accent">
          <Icon className="size-3.5" aria-hidden />
        </span>
      </div>
      <p className="mt-2 text-[0.65rem] leading-relaxed text-muted-foreground">{detail}</p>
    </motion.div>
  );
}
