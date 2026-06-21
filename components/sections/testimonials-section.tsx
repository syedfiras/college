"use client";

import { useCallback, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SectionHeading } from "@/components/ui/section-heading";
import { TestimonialCard } from "@/components/ui/testimonial-card";
import { studentTestimonials, parentTestimonials } from "@/constants/site";
import { cn } from "@/lib/utils";

const tabs = [
  { id: "student", label: "Student stories" },
  { id: "parent", label: "Parent perspectives" }
] as const;

export function TestimonialsSection() {
  const [activeTab, setActiveTab] = useState<"student" | "parent">("student");
  const isStudent = activeTab === "student";
  const items = isStudent ? studentTestimonials : parentTestimonials;

  const tablistId = "testimonials-tablist";
  const tabpanelId = "testimonials-tabpanel";

  return (
    <section id="testimonials" className="section-padding bg-[#f7fafc]">
      <div className="container-premium">
        <SectionHeading
          eyebrow="Real people, real proof"
          title={isStudent ? "Students who transformed here." : "Parents who trust us."}
          description={
            isStudent
              ? "Hear directly from students who walked this path\u2014and walked out ready."
              : "Families make this decision together. Here is what parents have to say."
          }
        />

        <div className="mt-10 flex justify-center" role="tablist" aria-label="Testimonial type" id={tablistId}>
          <div className="inline-flex rounded-full border border-border bg-white p-1 shadow-[var(--shadow-quiet)]">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                role="tab"
                aria-selected={activeTab === tab.id}
                aria-controls={tabpanelId}
                tabIndex={activeTab === tab.id ? 0 : -1}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "focus-ring rounded-full px-5 py-2 text-sm font-extrabold transition-all duration-300 ease-[var(--ease-premium)]",
                  activeTab === tab.id
                    ? "bg-primary text-white shadow-sm"
                    : "text-muted-foreground hover:text-primary"
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10" role="tabpanel" id={tabpanelId} aria-labelledby={tablistId}>
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
              className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
            >
              {items.map((item, index) => (
                <TestimonialCard
                  key={item.name}
                  quote={item.quote}
                  name={item.name}
                  role={"role" in item ? (item as typeof studentTestimonials[number]).role : (item as typeof parentTestimonials[number]).childInfo}
                  initials={item.initials}
                  variant={isStudent ? "student" : "parent"}
                />
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
