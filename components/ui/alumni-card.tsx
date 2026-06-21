"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Building2, Calendar, GraduationCap } from "lucide-react";
import { cn } from "@/lib/utils";

type AlumniCardProps = {
  name: string;
  role: string;
  company: string;
  program: string;
  summary: string;
  milestone: string;
  initials: string;
  year: number;
  index?: number;
  className?: string;
};

export function AlumniCard({ name, role, company, program, summary, milestone, initials, year, index = 0, className }: AlumniCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -3 }}
      className={cn(
        "group relative rounded-[var(--radius-xl)] border border-border bg-card p-6 transition-all duration-300 ease-[var(--ease-premium)] hover:shadow-[var(--shadow-lift)]",
        className
      )}
    >
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <span className="grid size-12 shrink-0 place-items-center rounded-full bg-[rgb(13_127_232_/_0.11)] text-lg font-extrabold text-accent">
            {initials}
          </span>
          <div>
            <p className="font-display text-base font-extrabold text-primary">{name}</p>
            <div className="mt-0.5 flex items-center gap-1 text-xs font-semibold text-muted-foreground">
              <Calendar className="size-3" aria-hidden />
              <span>Class of {year}</span>
            </div>
          </div>
        </div>
        <ArrowUpRight className="size-4 text-muted-foreground transition-colors group-hover:text-accent" aria-hidden />
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <span className="inline-flex items-center gap-1 rounded-full bg-[rgb(13_127_232_/_0.08)] px-2.5 py-1 text-xs font-bold text-accent">
          <Building2 className="size-3" aria-hidden />
          {company}
        </span>
        <span className="inline-flex items-center gap-1 rounded-full bg-[rgb(20_185_159_/_0.1)] px-2.5 py-1 text-xs font-bold text-teal-600">
          <GraduationCap className="size-3" aria-hidden />
          {program}
        </span>
      </div>

      <p className="mt-4 text-sm leading-6 text-muted-foreground">{summary}</p>

      <div className="mt-4 rounded-xl bg-[rgb(13_127_232_/_0.05)] px-4 py-3">
        <p className="text-xs font-extrabold text-accent uppercase tracking-wider">Milestone</p>
        <p className="mt-1 text-sm font-bold text-primary">{milestone}</p>
      </div>
    </motion.div>
  );
}
