"use client";

import { BookOpen } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { CampusCard } from "@/components/ui/campus-card";
import { campusStories } from "@/constants/site";

export function CampusExperience() {
  return (
    <section id="campus" className="section-padding bg-white">
      <div className="container-premium">
        <SectionHeading
          eyebrow="Campus experience"
          title="A place where aspiration meets daily life."
          description="Beyond classrooms\u2014every space designed for learning, connection, creativity, and growth."
        />
        <div className="mt-12 grid gap-4 sm:grid-cols-4 auto-rows-[200px]">
          {campusStories.map((item, index) => (
            <CampusCard
              key={item.title}
              icon={item.icon}
              title={item.title}
              description={item.description}
              color={item.color}
              size={item.size}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
