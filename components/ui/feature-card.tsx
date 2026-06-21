"use client";

import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type FeatureCardProps = {
  icon: LucideIcon;
  title: string;
  description: string;
  index?: number;
  className?: string;
};

const iconBgMap: Record<string, string> = {
  Handshake: "bg-[rgb(13_127_232_/_0.11)] text-accent",
  Rocket: "bg-[rgb(20_185_159_/_0.13)] text-teal-600",
  MonitorSmartphone: "bg-[rgb(233_169_58_/_0.15)] text-[#80520b]",
  BriefcaseBusiness: "bg-[rgb(13_127_232_/_0.11)] text-accent",
  Lightbulb: "bg-[rgb(233_169_58_/_0.15)] text-[#80520b]",
  GraduationCap: "bg-[rgb(130_90_220_/_0.12)] text-[#5a30a0]",
  BrainCircuit: "bg-[rgb(20_185_159_/_0.13)] text-teal-600",
  Target: "bg-[rgb(13_127_232_/_0.11)] text-accent",
  MessagesSquare: "bg-[rgb(233_169_58_/_0.15)] text-[#80520b]",
  HandHelping: "bg-[rgb(20_185_159_/_0.13)] text-teal-600"
};

export function FeatureCard({ icon: Icon, title, description, index = 0, className }: FeatureCardProps) {
  const iconColorClass = iconBgMap[Icon.displayName ?? Icon.name] ?? "bg-[rgb(13_127_232_/_0.11)] text-accent";

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -4 }}
      className={cn(
        "group relative rounded-[var(--radius-xl)] border border-border bg-card p-6 transition-shadow duration-300 ease-[var(--ease-premium)] hover:shadow-[var(--shadow-lift)]",
        className
      )}
    >
      <div className={cn("grid size-12 place-items-center rounded-2xl transition-transform duration-300 group-hover:scale-110", iconColorClass)}>
        <Icon className="size-5.5" strokeWidth={1.75} aria-hidden />
      </div>
      <h3 className="mt-5 font-display text-lg font-extrabold text-primary">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-muted-foreground">{description}</p>
    </motion.div>
  );
}
