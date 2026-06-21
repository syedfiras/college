"use client";

import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type CampusCardProps = {
  icon: LucideIcon;
  title: string;
  description: string;
  color: "blue" | "teal" | "gold" | "purple" | "rose" | "emerald" | "indigo" | "amber";
  size: "sm" | "md" | "lg" | "xl";
  index?: number;
  className?: string;
};

const colorConfig = {
  blue: "from-blue-600/20 to-blue-800/5",
  teal: "from-teal-600/20 to-teal-800/5",
  gold: "from-amber-500/20 to-amber-700/5",
  purple: "from-purple-600/20 to-purple-800/5",
  rose: "from-rose-500/20 to-rose-700/5",
  emerald: "from-emerald-600/20 to-emerald-800/5",
  indigo: "from-indigo-600/20 to-indigo-800/5",
  amber: "from-amber-500/20 to-amber-700/5"
};

const sizeConfig = {
  sm: "sm:col-span-1 sm:row-span-1",
  md: "sm:col-span-1 sm:row-span-1",
  lg: "sm:col-span-2 sm:row-span-1",
  xl: "sm:col-span-2 sm:row-span-2"
};

const iconColorMap: Record<string, string> = {
  Microscope: "text-accent",
  MonitorSmartphone: "text-teal-600",
  Library: "text-purple-600",
  Dumbbell: "text-amber-600",
  Tent: "text-rose-600",
  UtensilsCrossed: "text-emerald-600",
  Music: "text-indigo-600",
  Laptop: "text-accent"
};

export function CampusCard({ icon: Icon, title, description, color, size, index = 0, className }: CampusCardProps) {
  const gradient = colorConfig[color];
  const gridSize = sizeConfig[size];
  const iconColor = iconColorMap[Icon.displayName ?? Icon.name] ?? "text-accent";

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.04, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -4 }}
      className={cn(
        "group relative overflow-hidden rounded-[var(--radius-xl)] border border-border bg-card p-6 transition-all duration-300 ease-[var(--ease-premium)] hover:shadow-[var(--shadow-lift)]",
        gridSize,
        className
      )}
    >
      <div className={cn("absolute inset-0 bg-gradient-to-br opacity-0 transition-opacity duration-500 group-hover:opacity-100", gradient)} />
      <div className="relative z-10 flex h-full flex-col justify-between">
        <span className={cn("grid size-12 place-items-center rounded-2xl bg-[rgb(13_127_232_/_0.1)] transition-transform duration-300 group-hover:scale-110", iconColor)}>
          <Icon className="size-5.5" strokeWidth={1.75} aria-hidden />
        </span>
        <div className="mt-4">
          <h3 className="font-display text-lg font-extrabold text-primary">{title}</h3>
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.1 }}
            className="mt-2 text-sm leading-6 text-muted-foreground"
          >
            {description}
          </motion.p>
        </div>
      </div>
    </motion.div>
  );
}
