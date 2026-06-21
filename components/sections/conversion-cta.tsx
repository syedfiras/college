"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, MessageCircle, CalendarCheck, PhoneCall, CheckCircle2, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { CallbackDrawer } from "@/components/ui/callback-drawer";

const trustSignals = [
  "No spam. No pressure. Just clear guidance.",
  "A counselor calls within 24 hours.",
  "Your data stays confidential.",
];

export function ConversionCta() {
  const [callbackOpen, setCallbackOpen] = useState(false);

  const handleOpenCallback = useCallback(() => setCallbackOpen(true), []);
  const handleCloseCallback = useCallback(() => setCallbackOpen(false), []);

  useEffect(() => {
    const handler = () => setCallbackOpen(true);
    document.addEventListener("open-callback", handler);
    return () => document.removeEventListener("open-callback", handler);
  }, []);

  return (
    <>
      <CallbackDrawer open={callbackOpen} onClose={handleCloseCallback} />
      <section id="conversion" className="section-padding relative overflow-hidden bg-[#eef4fa]">
        <div className="absolute inset-0 premium-grid opacity-50" aria-hidden />
        <div className="container-premium relative">
          <Reveal>
            <div className="mx-auto max-w-3xl text-center">
              <p className="eyebrow">Take the next step</p>
              <h2 className="type-h1 mt-4 text-balance text-primary">
                Your future deserves a conversation
              </h2>
              <p className="type-body-lg mx-auto mt-5 max-w-2xl text-muted-foreground">
                You have seen the programs, placements, and campus. Now talk to someone who can help you make the right decision for your career.
              </p>
            </div>
          </Reveal>
          <Reveal>
            <div className="mx-auto mt-10 max-w-[680px] rounded-[2rem] border border-border bg-white p-6 shadow-soft sm:p-8 lg:p-10">
              <div className="flex flex-col gap-2 sm:flex-row sm:gap-4">
                <Button asChild size="xl" variant="accent" className="w-full sm:flex-1">
                  <a href="#apply">
                    Apply Now <ArrowRight aria-hidden />
                  </a>
                </Button>
                <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-1 sm:gap-4">
                  <Button
                    size="xl"
                    variant="secondary"
                    onClick={handleOpenCallback}
                  >
                    <PhoneCall className="size-4 max-sm:size-3.5" aria-hidden /> <span className="max-sm:text-sm">Counselor</span>
                  </Button>
                  <Button asChild size="xl" variant="quiet">
                    <a href="#visit">
                      <CalendarCheck className="size-4 max-sm:size-3.5" aria-hidden /> <span className="max-sm:text-sm">Visit</span>
                    </a>
                  </Button>
                </div>
              </div>
              <div className="mt-6 flex flex-col items-center gap-2 sm:flex-row sm:justify-center sm:gap-6">
                {trustSignals.map((signal) => (
                  <div key={signal} className="flex items-center gap-1.5 text-xs font-bold text-muted-foreground">
                    <CheckCircle2 className="size-3.5 text-[#138462]" aria-hidden />
                    {signal}
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
          <Reveal>
            <div className="mx-auto mt-8 flex max-w-2xl items-center justify-center gap-6 text-center text-sm text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <MessageCircle className="size-4 text-[#25D366]" aria-hidden />
                <a href="https://wa.me/919000000000" className="font-bold text-primary underline-offset-2 hover:underline">WhatsApp us</a>
              </span>
              <span className="flex items-center gap-1.5">
                <Sparkles className="size-4 text-accent" aria-hidden />
                <span>Or chat with <strong className="text-primary">Astra</strong>, our AI assistant</span>
              </span>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
