"use client";

import { SectionHeading } from "@/components/ui/section-heading";
import { AlumniCard } from "@/components/ui/alumni-card";
import { alumniStories } from "@/constants/site";


export function AlumniSection() {
  return (
    <section id="alumni" className="section-padding bg-white">
      <div className="container-premium">
        <SectionHeading
          eyebrow="Alumni success"
          title="Where our graduates go, what they build, and how they grow."
          description="These are not just placement numbers. These are real careers launched from this campus."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {alumniStories.map((story, index) => (
            <AlumniCard
              key={story.name}
              name={story.name}
              role={story.role}
              company={story.company}
              program={story.program}
              summary={story.summary}
              milestone={story.milestone}
              initials={story.initials}
              year={story.year}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
