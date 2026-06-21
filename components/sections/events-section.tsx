"use client";

import { SectionHeading } from "@/components/ui/section-heading";
import { EventCard } from "@/components/ui/event-card";
import { eventItems } from "@/constants/site";

export function EventsSection() {
  return (
    <section id="events" className="section-padding bg-white">
      <div className="container-premium">
        <SectionHeading
          eyebrow="Upcoming events"
          title="Happening on campus and beyond."
          description="Workshops, hackathons, cultural festivals, and guest sessions\u2014every week brings something new to explore."
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {eventItems.map((event, index) => (
            <EventCard
              key={event.title}
              icon={event.icon}
              title={event.title}
              description={event.description}
              date={event.date}
              category={event.category}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
