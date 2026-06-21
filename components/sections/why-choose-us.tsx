"use client";

import { SectionHeading } from "@/components/ui/section-heading";
import { FeatureCard } from "@/components/ui/feature-card";
import { features } from "@/constants/site";

export function WhyChooseUs() {
  return (
    <section id="why-choose" className="section-padding bg-white">
      <div className="container-premium">
        <SectionHeading
          eyebrow="Why choose us"
          title="Ten reasons students and families trust this institution."
          description="Every feature is designed around one outcome: making you career-ready and confidence-strong."
        />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {features.map((feature, index) => {
            const isFeatured = index === 0 || index === 3;
            return (
              <FeatureCard
                key={feature.title}
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
                index={index}
                className={
                  isFeatured ? "sm:col-span-2 lg:col-span-2 xl:col-span-2" : ""
                }
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
