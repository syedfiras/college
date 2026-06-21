"use client";

import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type StudentLifeCardProps = {
  icon: LucideIcon;
  title: string;
  description: string;
  tags: string[];
  index?: number;
  className?: string;
};

const tagColorMap: Record<string, string> = {
  Coding: "bg-blue-100 text-blue-700",
  AI: "bg-purple-100 text-purple-700",
  "Open Source": "bg-slate-100 text-slate-700",
  Build: "bg-teal-100 text-teal-700",
  Compete: "bg-amber-100 text-amber-700",
  Win: "bg-green-100 text-green-700",
  Music: "bg-rose-100 text-rose-700",
  Drama: "bg-pink-100 text-pink-700",
  Art: "bg-orange-100 text-orange-700",
  Cricket: "bg-emerald-100 text-emerald-700",
  Basketball: "bg-amber-100 text-amber-700",
  Fitness: "bg-lime-100 text-lime-700",
  Council: "bg-indigo-100 text-indigo-700",
  Mentoring: "bg-cyan-100 text-cyan-700",
  Management: "bg-slate-100 text-slate-700",
  Startup: "bg-violet-100 text-violet-700",
  Grants: "bg-teal-100 text-teal-700",
  Mentorship: "bg-blue-100 text-blue-700",
  Content: "bg-red-100 text-red-700",
  Design: "bg-fuchsia-100 text-fuchsia-700",
  Media: "bg-sky-100 text-sky-700",
  NGO: "bg-emerald-100 text-emerald-700",
  Sustainability: "bg-green-100 text-green-700",
  Teaching: "bg-amber-100 text-amber-700"
};

export function StudentLifeCard({ icon: Icon, title, description, tags, index = 0, className }: StudentLifeCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -3 }}
      className={cn(
        "group rounded-[var(--radius-xl)] border border-border bg-white p-6 transition-all duration-300 ease-[var(--ease-premium)] hover:shadow-[var(--shadow-lift)]",
        className
      )}
    >
      <span className="grid size-12 place-items-center rounded-2xl bg-[rgb(13_127_232_/_0.1)] text-accent transition-transform duration-300 group-hover:scale-110">
        <Icon className="size-5.5" strokeWidth={1.75} aria-hidden />
      </span>
      <h3 className="mt-4 font-display text-lg font-extrabold text-primary">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-muted-foreground">{description}</p>
      <div className="mt-4 flex flex-wrap gap-1.5">
        {tags.map((tag) => (
          <span key={tag} className={cn("rounded-full px-2.5 py-0.5 text-xs font-bold", tagColorMap[tag] ?? "bg-secondary text-primary")}>
            {tag}
          </span>
        ))}
      </div>
    </motion.div>
  );
}
