"use client";

import { SectionHeading } from "@/components/ui/section-heading";
import { FacultyProfileCard } from "@/components/ui/faculty-profile-card";
import { facultyProfiles } from "@/constants/site";

export function FacultySection() {
  return (
    <section id="faculty" className="section-padding bg-[#f2f7fc]">
      <div className="container-premium">
        <SectionHeading
          eyebrow="Faculty excellence"
          title="Learn from professionals who have built what they teach."
          description="Every faculty member brings real industry experience, deep academic knowledge, and a personal commitment to student growth."
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {facultyProfiles.map((person, index) => (
            <FacultyProfileCard
              key={person.name}
              name={person.name}
              title={person.title}
              qualifications={person.qualifications}
              experience={person.experience}
              achievements={person.achievements}
              focus={person.focus}
              initials={person.initials}
              icon={person.icon}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
