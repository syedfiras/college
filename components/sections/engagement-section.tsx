"use client";

import { Bot, CalendarDays, Cpu, Send, WandSparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

export function EngagementSection() {
  return (
    <section className="section-padding bg-[#f7fafc]">
      <div className="container-premium">
        <SectionHeading
          eyebrow="Interactive student engagement"
          title="Make the next step feel personal, not confusing."
          description="High-intent students can explore program fit, talk to an AI counselor, and see the kind of projects they could build."
        />
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          <Reveal>
            <Card className="h-full bg-white">
              <CardContent className="p-7">
                <WandSparkles className="size-9 text-accent" aria-hidden />
                <h3 className="mt-5 font-display text-2xl font-extrabold text-primary">Program fit quiz</h3>
                <p className="mt-3 leading-7 text-muted-foreground">A short guided flow that recommends programs based on interests, strengths, and career goals.</p>
                <p className="mt-6 text-sm font-semibold text-muted-foreground">Coming soon — our admissions team can help you find your best-fit program today.</p>
                <Button variant="secondary" className="mt-3" onClick={() => document.dispatchEvent(new CustomEvent("open-callback"))}>Talk to a Counselor</Button>
              </CardContent>
            </Card>
          </Reveal>
          <Reveal transition={{ delay: 0.08 }}>
            <Card className="h-full bg-primary text-white">
              <CardContent className="p-7">
                <Bot className="size-9 text-[#25d6b6]" aria-hidden />
                <h3 className="mt-5 font-display text-2xl font-extrabold">AI counselor</h3>
                <p className="mt-3 leading-7 text-white/72">A placeholder for admissions answers, eligibility checks, scholarship guidance, and campus visit planning.</p>
                <p className="mt-6 text-sm font-semibold text-white/60">Chat with Astra — our AI assistant is ready to help.</p>
              </CardContent>
            </Card>
          </Reveal>
          <Reveal transition={{ delay: 0.16 }}>
            <Card className="h-full bg-white">
              <CardContent className="p-7">
                <Cpu className="size-9 text-accent" aria-hidden />
                <h3 className="mt-5 font-display text-2xl font-extrabold text-primary">Project showcase</h3>
                <p className="mt-3 leading-7 text-muted-foreground">Feature future student projects, hackathon prototypes, community solutions, and demo day highlights.</p>
                <p className="mt-6 flex items-center gap-2 text-sm font-extrabold text-primary/75"><CalendarDays className="size-4" aria-hidden /> Next open day: June 14</p>
              </CardContent>
            </Card>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
