"use client";

import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import { BadgeCheck } from "lucide-react";
import { cn } from "@/lib/utils";

type FacultyProfileCardProps = {
  name: string;
  title: string;
  qualifications: string;
  experience: string;
  achievements: string[];
  focus: string;
  initials: string;
  icon: LucideIcon;
  index?: number;
  className?: string;
};

export function FacultyProfileCard({ name, title, qualifications, experience, achievements, focus, initials, icon: Icon, index = 0, className }: FacultyProfileCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -3 }}
      className={cn(
        "group rounded-[var(--radius-xl)] border border-border bg-white p-6 transition-all duration-300 ease-[var(--ease-premium)] hover:shadow-[var(--shadow-lift)]",
        className
      )}
    >
      <div className="flex items-start gap-4">
        <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-primary text-white transition-transform duration-300 group-hover:scale-105">
          <Icon className="size-6" strokeWidth={1.75} aria-hidden />
        </span>
        <div className="min-w-0">
          <h3 className="font-display text-xl font-extrabold text-primary">{name}</h3>
          <p className="mt-0.5 text-sm font-bold text-accent">{title}</p>
        </div>
      </div>

      <div className="mt-5 space-y-2 border-t border-border pt-4">
        <div>
          <p className="text-xs font-extrabold text-muted-foreground uppercase tracking-wider">Qualifications</p>
          <p className="mt-0.5 text-sm font-semibold text-primary">{qualifications}</p>
        </div>
        <div>
          <p className="text-xs font-extrabold text-muted-foreground uppercase tracking-wider">Experience</p>
          <p className="mt-0.5 text-sm font-semibold text-primary">{experience}</p>
        </div>
      </div>

      <div className="mt-4 space-y-2">
        {achievements.map((achievement) => (
          <span key={achievement} className="flex items-start gap-2 text-xs font-semibold text-muted-foreground">
            <BadgeCheck className="mt-0.5 size-3.5 shrink-0 text-teal-600" aria-hidden />
            {achievement}
          </span>
        ))}
      </div>

      <div className="mt-5 rounded-xl bg-[rgb(13_127_232_/_0.06)] px-4 py-3">
        <p className="text-xs font-extrabold text-muted-foreground uppercase tracking-wider">Research & Teaching Focus</p>
        <p className="mt-1 text-sm font-bold text-primary">{focus}</p>
      </div>
    </motion.div>
  );
}
