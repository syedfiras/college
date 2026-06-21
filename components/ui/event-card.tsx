"use client";

import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import { CalendarDays, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type EventCardProps = {
  icon: LucideIcon;
  title: string;
  description: string;
  date: string;
  category: string;
  index?: number;
  className?: string;
};

const categoryColors: Record<string, string> = {
  workshop: "bg-blue-100 text-blue-700 border-blue-200",
  "guest-session": "bg-purple-100 text-purple-700 border-purple-200",
  hackathon: "bg-teal-100 text-teal-700 border-teal-200",
  competition: "bg-amber-100 text-amber-700 border-amber-200",
  cultural: "bg-rose-100 text-rose-700 border-rose-200"
};

const categoryLabels: Record<string, string> = {
  workshop: "Workshop",
  "guest-session": "Guest Session",
  hackathon: "Hackathon",
  competition: "Competition",
  cultural: "Cultural"
};

export function EventCard({ icon: Icon, title, description, date, category, index = 0, className }: EventCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -3 }}
      className={cn(
        "group rounded-[var(--radius-xl)] border border-border bg-white p-6 transition-all duration-300 ease-[var(--ease-premium)] hover:shadow-[var(--shadow-lift)]",
        className
      )}
    >
      <div className="flex items-start justify-between gap-4">
        <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-[rgb(13_127_232_/_0.1)] text-accent transition-transform duration-300 group-hover:scale-110">
          <Icon className="size-5" strokeWidth={1.75} aria-hidden />
        </span>
        <span className={cn("rounded-full border px-3 py-1 text-xs font-extrabold capitalize", categoryColors[category] ?? "bg-secondary text-primary")}>
          {categoryLabels[category] ?? category}
        </span>
      </div>
      <h3 className="mt-4 font-display text-lg font-extrabold text-primary">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-muted-foreground">{description}</p>
      <div className="mt-5 flex items-center justify-between">
        <span className="flex items-center gap-1.5 text-xs font-bold text-muted-foreground">
          <CalendarDays className="size-3.5" aria-hidden />
          {date}
        </span>
        <Button variant="ghost" size="sm" className="gap-1 text-xs font-extrabold opacity-0 transition-opacity group-hover:opacity-100">
          Register <ArrowRight className="size-3" aria-hidden />
        </Button>
      </div>
    </motion.div>
  );
}
