"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, BookOpenCheck, GraduationCap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CtaButton } from "@/components/ui/cta-button";
import { ProgramCard } from "@/components/ui/program-card";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { programCategories, programs } from "@/constants/site";
import { cn } from "@/lib/utils";

type Category = (typeof programCategories)[number];

export function ProgramsSection() {
  const [activeCategory, setActiveCategory] = useState<Category>("All");

  const visiblePrograms = useMemo(() => {
    if (activeCategory === "All") return programs;
    return programs.filter((program) => program.category === activeCategory);
  }, [activeCategory]);

  const tablistId = "programs-tablist";
  const tabpanelId = "programs-tabpanel";

  return (
    <section id="programs" className="section-padding relative overflow-hidden bg-white">
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#eef4fa] to-transparent" aria-hidden />
      <div className="container-premium relative">
        <div className="grid gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:items-end">
          <SectionHeading
            eyebrow="Programs that sell outcomes"
            title="Choose by what you want to become, not by a course code."
            description="Every program is shaped around role clarity, portfolio proof, internship exposure, and placement readiness."
            align="left"
          />

          <Reveal>
            <div className="rounded-[1.5rem] border border-border bg-[#f8fbff] p-4 shadow-[var(--shadow-soft)]">
              <div className="flex items-start gap-3">
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-primary text-white">
                  <GraduationCap className="size-5" aria-hidden />
                </span>
                <div>
                  <p className="font-display text-xl font-extrabold text-primary">Outcome-first admissions guidance</p>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    Counselors help students compare programs by career paths, skills, projects, and recruiter expectations.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex gap-2 overflow-x-auto rounded-full border border-border bg-white p-1 shadow-[var(--shadow-quiet)]" role="tablist" aria-label="Filter programs by discipline" id={tablistId}>
            {programCategories.map((category, i) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={activeCategory === category}
                aria-controls={tabpanelId}
                tabIndex={activeCategory === category ? 0 : -1}
                onClick={() => setActiveCategory(category)}
                onKeyDown={(e) => {
                  const currentIdx = programCategories.indexOf(activeCategory as Category);
                  let nextIdx: number | null = null;
                  if (e.key === "ArrowRight") nextIdx = (currentIdx + 1) % programCategories.length;
                  if (e.key === "ArrowLeft") nextIdx = (currentIdx - 1 + programCategories.length) % programCategories.length;
                  if (nextIdx !== null) {
                    e.preventDefault();
                    setActiveCategory(programCategories[nextIdx] as Category);
                  }
                }}
                className={cn(
                  "focus-ring min-h-10 whitespace-nowrap rounded-full px-4 text-sm font-extrabold transition",
                  activeCategory === category ? "bg-primary text-white shadow-[var(--shadow-soft)]" : "text-primary/72 hover:bg-secondary hover:text-primary"
                )}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap gap-3">
            <Button asChild variant="secondary">
              <a href="#apply">
                <BookOpenCheck aria-hidden /> Explore Programs
              </a>
            </Button>
            <CtaButton asChild variant="accent" showArrow={false}>
              <a href="#apply">
                Apply Now <ArrowRight aria-hidden />
              </a>
            </CtaButton>
          </div>
        </div>

        <motion.div layout className="mt-8 grid gap-5 lg:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {visiblePrograms.map((program, index) => {
              const isFeatured = index === 0 && activeCategory === "All";
              return (
                <motion.div
                  layout
                  key={program.id}
                  initial={{ opacity: 0, y: 18, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 12, scale: 0.98 }}
                  transition={{ duration: 0.36, delay: index * 0.04, ease: [0.22, 1, 0.36, 1] }}
                  className={isFeatured ? "lg:col-span-2" : ""}
                  role="tabpanel"
                  id={tabpanelId}
                  aria-labelledby={tablistId}
                >
                  <ProgramCard program={program} featured={isFeatured} />
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
