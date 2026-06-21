import { ArrowRight, BadgeCheck, CalendarCheck, Download, ShieldCheck, Sparkles, UsersRound } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CtaButton } from "@/components/ui/cta-button";
import { Reveal } from "@/components/ui/reveal";
import { StatCard } from "@/components/ui/stat-card";
import { TrustBadge } from "@/components/ui/trust-badge";
import { HeroVisual } from "@/components/sections/hero-visual";
import { heroStats, recruiters } from "@/constants/site";

const trustBadges = [
  {
    icon: ShieldCheck,
    label: "Safe, guided campus",
    detail: "Parent counseling, hostel guidance, and transparent support."
  },
  {
    icon: BadgeCheck,
    label: "Accredited quality",
    detail: "Curriculum aligned with modern industry expectations."
  },
  {
    icon: UsersRound,
    label: "Mentor-led growth",
    detail: "Projects, readiness checks, and career guidance from year one."
  }
];

export function HeroSection() {
  return (
    <section id="hero" className="relative isolate overflow-hidden pb-16 pt-28 sm:pt-32 lg:min-h-[820px] lg:pb-24">
      <div className="absolute inset-0 -z-20 premium-grid opacity-65" aria-hidden />
      <div
        className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_18%_18%,rgb(13_127_232_/_0.15),transparent_26rem),radial-gradient(circle_at_84%_22%,rgb(20_185_159_/_0.13),transparent_24rem),linear-gradient(180deg,rgb(255_255_255_/_0.68),rgb(246_248_251_/_0.92)_70%,rgb(238_244_250_/_0.96))]"
        aria-hidden
      />

      <div className="container-premium grid items-center gap-12 lg:grid-cols-[1.02fr_0.98fr]">
        <Reveal>
          <Badge variant="outline" className="border-blue-200 bg-white/72 text-[#075eb3] shadow-[var(--shadow-quiet)] backdrop-blur-md">
            <Sparkles className="size-3.5" aria-hidden /> Admissions open for 2026
          </Badge>

          <h1 className="type-display-xl mt-6 max-w-4xl text-primary max-sm:text-[2.4rem] max-sm:leading-[1.08]">
            Turn ambition into a career-ready future.
          </h1>

          <p className="type-body-lg mt-6 max-w-2xl text-muted-foreground max-sm:text-base max-sm:leading-[1.65]">
            Modern degrees shaped around mentorship, live projects, internships, and placement preparation, so students build confidence before the first interview.
          </p>

          <div className="mt-6 flex flex-col gap-2 sm:mt-8 sm:flex-row sm:gap-3">
            <CtaButton asChild size="xl" variant="accent" showArrow={false} className="w-full sm:w-auto">
              <a href="#apply">
                Apply Now <ArrowRight aria-hidden />
              </a>
            </CtaButton>
            <div className="grid grid-cols-2 gap-2 sm:flex sm:gap-3">
              <Button asChild size="xl" variant="secondary" className="max-sm:h-12 max-sm:px-4">
                <a href="#visit">
                  <CalendarCheck className="max-sm:size-3.5" aria-hidden /> <span className="max-sm:text-sm">Book Visit</span>
                </a>
              </Button>
              <Button asChild size="xl" variant="ghost" className="max-sm:h-12 max-sm:px-4">
                <a href="#brochure">
                  <Download className="max-sm:size-3.5" aria-hidden /> <span className="max-sm:text-sm">Brochure</span>
                </a>
              </Button>
            </div>
          </div>

          <div className="mt-9 grid max-w-2xl grid-cols-1 gap-3 sm:grid-cols-3">
            {heroStats.map((stat) => (
              <StatCard key={stat.label} value={stat.value} label={stat.label} detail={stat.detail} />
            ))}
          </div>

          <div className="mt-8">
            <p className="text-xs font-extrabold uppercase tracking-[0.12em] text-muted-foreground">
              Recruiter and internship ecosystem
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {recruiters.slice(0, 6).map((logo) => (
                <div
                  key={logo}
                  className="grid h-10 min-w-[82px] place-items-center rounded-full border border-border bg-white/76 px-4 text-xs font-extrabold text-primary/70 shadow-[var(--shadow-quiet)] backdrop-blur"
                >
                  {logo}
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <HeroVisual />
      </div>

      <div className="container-premium mt-10 grid gap-2.5 sm:grid-cols-3 md:gap-3 lg:mt-0">
        {trustBadges.map((badge, index) => (
          <Reveal key={badge.label} transition={{ delay: 0.16 + index * 0.06 }}>
            <TrustBadge icon={badge.icon} label={badge.label} detail={badge.detail} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
