"use client";

import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { ScholarshipCard } from "@/components/ui/scholarship-card";
import { scholarshipOptions } from "@/constants/site";

export function ScholarshipsSection() {
  return (
    <section id="scholarships" className="section-padding bg-white">
      <div className="container-premium grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
        <Reveal>
          <p className="eyebrow">Scholarships & financial support</p>
          <h2 className="mt-3 font-display text-4xl font-extrabold text-primary lg:text-5xl">
            Ambition should not stall at the fee conversation.
          </h2>
          <p className="mt-5 text-lg leading-8 text-muted-foreground">
            Every family deserves clarity. We offer merit scholarships, need-based aid, flexible EMIs, and early admission benefits\u2014all guided by a dedicated counselor.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg" variant="accent">
              <a href="#apply">Check Your Eligibility</a>
            </Button>
            <Button asChild size="lg" variant="secondary">
              <a href="#apply">Talk to Finance Counselor</a>
            </Button>
          </div>
        </Reveal>
        <div className="grid gap-4">
          {scholarshipOptions.map((option, index) => (
            <ScholarshipCard
              key={option.title}
              icon={option.icon}
              title={option.title}
              description={option.description}
              benefits={option.benefits}
              index={index}
              highlight={option.highlight}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
