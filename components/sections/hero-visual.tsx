"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { Award, BriefcaseBusiness, GraduationCap, ShieldCheck, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { StatCard } from "@/components/ui/stat-card";
import { recruiters } from "@/constants/site";

const floatSlow = "animate-float-slow";
const floatSlower = "animate-float-slower";

export function HeroVisual() {
  const { scrollY } = useScroll();
  const lift = useTransform(scrollY, [0, 500], [0, -28]);
  const drift = useTransform(scrollY, [0, 500], [0, 22]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 28, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
      className="relative mx-auto w-full max-w-[590px] lg:ml-auto"
    >
      <motion.div
        style={{ y: lift }}
        className="glass-panel relative overflow-hidden rounded-[2rem] p-3 shadow-[var(--shadow-lift)]"
      >
        <div className="relative aspect-[0.92] min-h-[380px] overflow-hidden rounded-[1.55rem] bg-primary sm:min-h-[460px] lg:min-h-[520px]">
          <Image
            src="/hero-campus.svg"
            alt="Astra Institute students in a modern campus learning environment"
            fill
            priority
            sizes="(min-width: 1024px) 560px, 92vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(6_26_51_/_0.05),rgb(6_26_51_/_0.42)_72%),radial-gradient(circle_at_18%_14%,rgb(13_127_232_/_0.28),transparent_18rem)]" />

          <div className="absolute left-4 top-4 sm:left-7 sm:top-7">
            <Badge className="bg-white/14 text-white backdrop-blur-md">
              <Sparkles className="size-3.5" aria-hidden /> Admissions 2026
            </Badge>
          </div>

          <div className={`absolute right-3 top-16 w-[148px] sm:right-7 sm:top-20 sm:w-[168px] ${floatSlow}`} style={{ willChange: "transform" }}>
            <StatCard value="200+" label="Recruiters" detail="Hiring and internship network" tone="dark" />
          </div>

          <div className={`absolute bottom-44 left-3 w-[148px] sm:bottom-40 sm:left-7 sm:w-[172px] ${floatSlower}`} style={{ willChange: "transform" }}>
            <StatCard value="95%" label="Placement support" detail="Career readiness pathway" tone="dark" />
          </div>

          <div className="absolute bottom-3 left-3 right-3 rounded-[1.25rem] border border-white/14 bg-white/92 p-3 shadow-[var(--shadow-soft)] backdrop-blur-xl sm:bottom-7 sm:left-7 sm:right-7 sm:p-4">
            <div className="flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="text-[0.6rem] font-extrabold uppercase tracking-[0.12em] text-accent sm:text-xs">Career momentum</p>
                <p className="mt-0.5 font-display text-base font-extrabold text-primary sm:text-2xl">Future-ready from year one</p>
              </div>
              <span className="grid size-10 shrink-0 place-items-center rounded-[1rem] bg-primary text-white sm:size-12 sm:rounded-2xl">
                <BriefcaseBusiness className="size-4 sm:size-5" aria-hidden />
              </span>
            </div>
            <div className="mt-3 grid grid-cols-4 gap-1.5 sm:mt-4 sm:gap-2">
              {recruiters.slice(0, 4).map((logo) => (
                <div key={logo} className="grid h-9 place-items-center rounded-lg bg-secondary text-[0.6rem] font-extrabold text-primary/72 sm:h-11 sm:rounded-xl sm:text-[0.68rem]">
                  {logo}
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      <motion.div
        style={{ y: drift }}
        className="glass-panel absolute -bottom-5 right-2 hidden w-[230px] rounded-[1.35rem] p-4 lg:block"
      >
        <div className="flex items-center gap-3">
          <span className="grid size-11 place-items-center rounded-2xl bg-[rgb(20_185_159_/_0.14)] text-[#04927d]">
            <ShieldCheck className="size-5" aria-hidden />
          </span>
          <div>
            <p className="text-sm font-extrabold text-primary">Parent confidence</p>
            <p className="text-xs leading-5 text-muted-foreground">Transparent fees, safety, and counseling.</p>
          </div>
        </div>
      </motion.div>

      <div className={`glass-panel absolute -left-4 top-36 hidden w-[210px] rounded-[1.35rem] p-4 lg:block ${floatSlower}`} style={{ willChange: "transform" }}>
        <div className="flex items-center gap-3">
          <span className="grid size-11 place-items-center rounded-2xl bg-[rgb(233_169_58_/_0.18)] text-[#80520b]">
            <Award className="size-5" aria-hidden />
          </span>
          <div>
            <p className="text-sm font-extrabold text-primary">NAAC A+</p>
            <p className="text-xs leading-5 text-muted-foreground">Accredited academic quality.</p>
          </div>
        </div>
      </div>

      <div className="absolute -right-3 top-1/2 hidden size-16 place-items-center rounded-full border border-white/80 bg-white text-accent shadow-[var(--shadow-soft)] lg:grid">
        <GraduationCap className="size-7" aria-hidden />
      </div>
    </motion.div>
  );
}
