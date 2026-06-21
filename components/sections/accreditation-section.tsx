"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/section-heading";
import { accreditationItems } from "@/constants/site";
import { cn } from "@/lib/utils";

const typeConfig = {
  accreditation: "border-blue-200/60 bg-blue-50/50",
  award: "border-amber-200/60 bg-amber-50/50",
  recognition: "border-teal-200/60 bg-teal-50/50",
  compliance: "border-slate-200/60 bg-slate-50/50"
} as const;

const iconColorConfig: Record<string, string> = {
  BadgeCheck: "text-accent bg-[rgb(13_127_232_/_0.11)]",
  ScrollText: "text-[#5a30a0] bg-[rgb(130_90_220_/_0.1)]",
  Trophy: "text-teal-600 bg-[rgb(20_185_159_/_0.12)]",
  Medal: "text-[#80520b] bg-[rgb(233_169_58_/_0.14)]",
  Star: "text-amber-600 bg-[rgb(233_169_58_/_0.14)]",
  CheckCircle2: "text-emerald-600 bg-[rgb(20_185_159_/_0.12)]"
};

export function AccreditationSection() {
  return (
    <section id="accreditation" className="section-padding bg-white">
      <div className="container-premium">
        <SectionHeading
          eyebrow="Accreditations & recognition"
          title="Standards that set us apart."
          description="Every accreditation, award, and recognition reflects our commitment to quality education."
        />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {accreditationItems.map((item, index) => {
            const Icon = item.icon;
            const iconColorClass = iconColorConfig[Icon.displayName ?? Icon.name] ?? "text-accent bg-[rgb(13_127_232_/_0.11)]";

            return (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -3 }}
                className={cn(
                  "group rounded-[var(--radius-xl)] border p-6 transition-all duration-300 ease-[var(--ease-premium)] hover:shadow-[var(--shadow-lift)]",
                  typeConfig[item.type]
                )}
              >
                <div className="flex items-start justify-between">
                  <span className={cn("grid size-12 place-items-center rounded-2xl transition-transform duration-300 group-hover:scale-110", iconColorClass)}>
                    <Icon className="size-5.5" strokeWidth={1.75} aria-hidden />
                  </span>
                  <span className="text-xs font-extrabold text-muted-foreground">{item.year}</span>
                </div>
                <h3 className="mt-4 font-display text-lg font-extrabold text-primary">{item.name}</h3>
                <p className="mt-1 text-xs font-bold text-muted-foreground">{item.issuer}</p>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{item.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
