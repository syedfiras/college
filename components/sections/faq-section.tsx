"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, HelpCircle, Search } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { faqItems } from "@/constants/conversion";
import { cn } from "@/lib/utils";

const categories = ["All", ...new Set(faqItems.map((f) => f.category))];

export function FaqSection() {
  const [active, setActive] = useState<number | null>(null);
  const [filter, setFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = useMemo(() => {
    return faqItems.filter((f) => {
      const matchCategory = filter === "All" || f.category === filter;
      const matchSearch = searchQuery.length < 2 || f.question.toLowerCase().includes(searchQuery.toLowerCase()) || f.answer.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCategory && matchSearch;
    });
  }, [filter, searchQuery]);

  return (
    <section id="faq" className="section-padding bg-white">
      <div className="container-premium">
        <Reveal>
          <SectionHeading
            eyebrow="FAQ"
            title="Clear answers before families make a decision."
            description="We address the real questions families ask before choosing a college."
          />
        </Reveal>
        <div className="mx-auto mt-8 max-w-3xl">
          <div className="relative mb-6">
            <Search className="absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
            <input
              type="text"
              placeholder="Search questions..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="h-12 w-full rounded-[var(--radius-lg)] border border-input bg-white pl-11 pr-4 text-sm font-semibold text-primary shadow-[var(--shadow-quiet)] transition duration-200 placeholder:text-muted-foreground/72 focus-visible:outline-none focus-visible:ring-4 focus-visible:border-ring focus-visible:ring-ring/18"
              aria-label="Search frequently asked questions"
            />
          </div>
          <div className="mb-6 flex flex-wrap gap-2" role="tablist" aria-label="Filter FAQ by category">
            {categories.map((cat) => (
              <button
                key={cat}
                role="tab"
                aria-selected={filter === cat}
                onClick={() => { setFilter(cat); setActive(null); }}
                className={cn(
                  "rounded-full px-4 py-2 text-xs font-extrabold transition-all duration-300",
                  filter === cat
                    ? "bg-accent text-white shadow-[0_8px_20px_-12px_rgb(13_127_232_/_0.6)]"
                    : "bg-secondary text-muted-foreground hover:bg-secondary/70 hover:text-primary",
                )}
              >
                {cat}
              </button>
            ))}
          </div>
          <AnimatePresence mode="wait">
            {filtered.length === 0 ? (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center py-12 text-center"
              >
                <HelpCircle className="size-10 text-muted-foreground/40" aria-hidden />
                <p className="mt-3 text-sm font-semibold text-muted-foreground">No matching questions found.</p>
              </motion.div>
            ) : (
              <motion.div
                key={`${filter}-${searchQuery}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="divide-y divide-border overflow-hidden rounded-[1.5rem] border border-border bg-white shadow-soft"
              >
                {filtered.map((faq, index) => {
                  const isOpen = active === index;
                  const panelId = `faq-panel-${index}`;
                  const buttonId = `faq-trigger-${index}`;
                  return (
                    <div key={faq.question}>
                      <button
                        id={buttonId}
                        className="focus-ring flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-secondary/40"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => setActive(isOpen ? null : index)}
                      >
                        <span className="font-display text-lg font-extrabold text-primary">{faq.question}</span>
                        <motion.span
                          animate={{ rotate: isOpen ? 180 : 0 }}
                          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                          className="flex size-8 shrink-0 items-center justify-center rounded-full bg-accent/10"
                        >
                          <ChevronDown className="size-4 text-accent" aria-hidden />
                        </motion.span>
                      </button>
                      <div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        className="overflow-hidden"
                        style={{ display: isOpen ? "block" : "none" }}
                      >
                        {isOpen && (
                          <div className="border-t border-border/50 px-6 pb-6 pt-4">
                            <p className="leading-7 text-muted-foreground">{faq.answer}</p>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </motion.div>
            )}
          </AnimatePresence>
          <p className="mt-6 text-center text-sm text-muted-foreground">
            Still have questions?{" "}
            <button
              type="button"
              onClick={() => document.dispatchEvent(new CustomEvent("open-callback"))}
              className="font-extrabold text-accent underline-offset-2 hover:underline"
            >
              Talk to a counselor
            </button>
          </p>
        </div>
      </div>
    </section>
  );
}
