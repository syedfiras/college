"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, CalendarCheck, ChevronRight, Building2, Users, ShieldCheck, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { visitSlots } from "@/constants/conversion";

const perks = [
  { icon: Building2, text: "Lab walkthroughs & smart classrooms" },
  { icon: Users, text: "Meet faculty & current students" },
  { icon: ShieldCheck, text: "Hostel & safety briefing" },
  { icon: Clock, text: "Finance & scholarship counseling" },
];

export function VisitCta() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <section id="visit" className="section-padding bg-white">
      <div className="container-premium">
        <Reveal>
          <SectionHeading
            eyebrow="Campus Visit"
            title="Come see the campus. Bring your questions."
            description="A guided visit gives your family confidence. You will walk through labs, hostels, classrooms, and get every question answered."
          />
        </Reveal>
        <div className="mx-auto mt-12 grid max-w-5xl gap-8 lg:grid-cols-2">
          <Reveal>
            <div className="rounded-[1.75rem] border border-border bg-white p-7 shadow-soft lg:p-9">
              <h3 className="font-display text-xl font-extrabold text-primary">What you will experience</h3>
              <div className="mt-6 grid gap-4">
                {perks.map((perk) => {
                  const Icon = perk.icon;
                  return (
                    <div key={perk.text} className="flex items-center gap-3">
                      <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-accent/8">
                        <Icon className="size-5 text-accent" aria-hidden />
                      </div>
                      <span className="text-sm font-semibold text-primary">{perk.text}</span>
                    </div>
                  );
                })}
              </div>
              <div className="mt-8 rounded-xl bg-secondary p-5">
                <div className="flex items-center gap-2 text-sm font-extrabold text-primary">
                  <Clock className="size-4 text-accent" aria-hidden />
                  Visit Hours
                </div>
                <div className="mt-3 space-y-1.5">
                  {visitSlots.map((slot) => (
                    <div key={slot.day} className="flex justify-between text-sm text-muted-foreground">
                      <span className="font-semibold">{slot.day}</span>
                      <span>{slot.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
          <Reveal>
            <div className="rounded-[1.75rem] border border-border bg-white p-7 shadow-soft lg:p-9">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex flex-col items-center py-6 text-center"
                >
                  <div className="flex size-16 items-center justify-center rounded-full bg-[rgb(19_132_98_/_0.12)]">
                    <CalendarCheck className="size-8 text-[#138462]" aria-hidden />
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-extrabold text-primary">Visit request sent!</h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    Our campus relations team will confirm your slot within 24 hours with a detailed visit plan.
                  </p>
                  <Button variant="ghost" className="mt-6 text-accent" onClick={() => setSubmitted(false)}>
                    Book another visit
                  </Button>
                </motion.div>
              ) : (
                <>
                  <h3 className="font-display text-xl font-extrabold text-primary">Book your visit</h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    Pick a date. We will confirm and prepare a personalized tour for your family.
                  </p>
                  <form
                    className="mt-6 grid gap-4"
                    onSubmit={(e) => {
                      e.preventDefault();
                      setSubmitted(true);
                    }}
                    aria-label="Campus visit booking form"
                  >
                    <div className="grid gap-2">
                      <label htmlFor="visit-name" className="text-sm font-extrabold text-primary">
                        Full name <span className="text-destructive">*</span>
                      </label>
                      <input
                        id="visit-name"
                        required
                        placeholder="Enter full name"
                        className="h-12 w-full rounded-[var(--radius-lg)] border border-input bg-white px-4 text-sm font-semibold text-primary shadow-[var(--shadow-quiet)] transition duration-200 placeholder:text-muted-foreground/72 focus-visible:outline-none focus-visible:ring-4 focus-visible:border-ring focus-visible:ring-ring/18"
                      />
                    </div>
                    <div className="grid gap-2">
                      <label htmlFor="visit-phone" className="text-sm font-extrabold text-primary">
                        Phone number <span className="text-destructive">*</span>
                      </label>
                      <input
                        id="visit-phone"
                        type="tel"
                        required
                        placeholder="+91 90000 00000"
                        className="h-12 w-full rounded-[var(--radius-lg)] border border-input bg-white px-4 text-sm font-semibold text-primary shadow-[var(--shadow-quiet)] transition duration-200 placeholder:text-muted-foreground/72 focus-visible:outline-none focus-visible:ring-4 focus-visible:border-ring focus-visible:ring-ring/18"
                      />
                    </div>
                    <div className="grid gap-2">
                      <label htmlFor="visit-email" className="text-sm font-extrabold text-primary">
                        Email address
                      </label>
                      <input
                        id="visit-email"
                        type="email"
                        placeholder="you@example.com"
                        className="h-12 w-full rounded-[var(--radius-lg)] border border-input bg-white px-4 text-sm font-semibold text-primary shadow-[var(--shadow-quiet)] transition duration-200 placeholder:text-muted-foreground/72 focus-visible:outline-none focus-visible:ring-4 focus-visible:border-ring focus-visible:ring-ring/18"
                      />
                    </div>
                    <div className="grid gap-2">
                      <label htmlFor="visit-guests" className="text-sm font-extrabold text-primary">
                        Number of guests
                      </label>
                      <select
                        id="visit-guests"
                        className="h-12 w-full appearance-none rounded-[var(--radius-lg)] border border-input bg-white px-4 pr-11 text-sm font-semibold text-primary shadow-[var(--shadow-quiet)] transition duration-200 focus-visible:outline-none focus-visible:ring-4 focus-visible:border-ring focus-visible:ring-ring/18"
                      >
                        <option>1 guest (just me)</option>
                        <option>2 guests</option>
                        <option>3 guests</option>
                        <option>4+ guests</option>
                      </select>
                    </div>
                    <Button type="submit" variant="accent" size="lg" className="mt-2 w-full">
                      <CalendarCheck className="size-4" aria-hidden />
                      Book Campus Visit
                    </Button>
                  </form>
                  <p className="mt-4 text-center text-xs text-muted-foreground">
                    <MapPin className="mr-1 inline size-3.5" aria-hidden />
                    We are located in the heart of the city with easy access by metro and road.
                  </p>
                </>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
