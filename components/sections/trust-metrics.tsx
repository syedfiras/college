"use client";

import { SectionHeading } from "@/components/ui/section-heading";
import { MetricCard } from "@/components/ui/metric-card";
import { trustMetrics } from "@/constants/site";

export function TrustMetrics() {
  return (
    <section aria-label="Institute trust metrics" className="section-padding bg-[#f2f7fc]">
      <div className="container-premium">
        <SectionHeading
          eyebrow="By the numbers"
          title="Proof that builds confidence."
          description="Every metric reflects real outcomes, real partnerships, and real student success."
        />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {trustMetrics.map((metric, index) => (
            <MetricCard
              key={metric.label}
              icon={metric.icon}
              label={metric.label}
              value={metric.value}
              prefix={metric.prefix}
              suffix={metric.suffix}
              decimals={metric.decimals}
              detail={metric.detail}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
