"use client";

import { SectionHeading } from "@/components/ui/section-heading";
import { StudentLifeCard } from "@/components/ui/student-life-card";
import { studentLifeItems } from "@/constants/site";

export function StudentLifeSection() {
  return (
    <section id="student-life" className="section-padding bg-[#f7fafc]">
      <div className="container-premium">
        <SectionHeading
          eyebrow="Life beyond academics"
          title="Build skills, friendships, and memories that last a lifetime."
          description="Clubs, hackathons, festivals, sports, and leadership opportunities\u2014find your tribe and your passion."
        />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {studentLifeItems.map((item, index) => (
            <StudentLifeCard
              key={item.title}
              icon={item.icon}
              title={item.title}
              description={item.description}
              tags={item.tags}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
