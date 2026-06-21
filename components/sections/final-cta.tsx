"use client";

import { ArrowRight, CalendarCheck, Download, ShieldCheck, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { InquiryForm } from "@/components/forms/inquiry-form";

export function FinalCta() {
  return (
    <section id="apply" className="section-padding relative overflow-hidden bg-[#eef4fa]">
      <div className="absolute inset-0 premium-grid opacity-30" aria-hidden />
      <div className="container-premium relative">
        <Reveal>
          <div className="grid gap-8 overflow-hidden rounded-[2rem] bg-primary p-7 text-white shadow-lift lg:grid-cols-[1fr_0.82fr] lg:p-10">
            <div>
              <p className="eyebrow text-[#25d6b6]">Admissions close</p>
              <h2 className="type-display-lg mt-3 text-balance">Your next five years can start with one clear conversation.</h2>
              <p className="type-body-lg mt-5 max-w-2xl text-white/72">
                Tell us what you are considering. We will help you understand eligibility, scholarships, campus visits, and the best-fit program.
              </p>
              <div className="mt-6 flex flex-col gap-2 sm:mt-8 sm:flex-row sm:gap-3">
                <Button asChild size="lg" variant="accent" className="w-full sm:w-auto">
                  <a href="#apply-form">Apply Now <ArrowRight aria-hidden /></a>
                </Button>
                <div className="grid grid-cols-2 gap-2 sm:flex sm:gap-3">
                  <Button asChild size="lg" variant="secondary">
                    <a href="#visit"><CalendarCheck className="max-sm:size-3.5" aria-hidden /> <span className="max-sm:text-sm">Book Visit</span></a>
                  </Button>
                  <Button
                    size="lg"
                    variant="ghost"
                    className="text-white hover:bg-white/10"
                    onClick={() => document.dispatchEvent(new CustomEvent("open-brochure"))}
                  >
                    <Download className="max-sm:size-3.5" aria-hidden /> <span className="max-sm:text-sm">Brochure</span>
                  </Button>
                </div>
              </div>
              <div className="mt-6 flex flex-wrap gap-4 text-xs text-white/50">
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="size-3.5 shrink-0 text-[#25d6b6]" aria-hidden />
                  No spam. Guaranteed.
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock className="size-3.5 shrink-0 text-[#25d6b6]" aria-hidden />
                  Counselor calls within 24 hrs
                </span>
              </div>
            </div>
            <div className="rounded-[1.5rem] bg-white p-5 text-primary">
              <InquiryForm
                title="Get admissions guidance"
                description="Only essential details. A counselor will call back within 24 hours."
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
