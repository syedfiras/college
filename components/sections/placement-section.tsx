import { Badge } from "@/components/ui/badge";
import { CheckCircle2, LineChart, ShieldCheck } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { DomainTag } from "@/components/ui/domain-tag";
import { HiringMetricCard } from "@/components/ui/hiring-metric-card";
import { PipelineVisual } from "@/components/ui/pipeline-visual";
import { PlacementStat } from "@/components/ui/placement-stat";
import { RecruiterLogoGrid } from "@/components/ui/recruiter-logo-grid";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { SuccessStoryCard } from "@/components/ui/success-story-card";
import { hiringDomains, placementMetrics, recruiters, successStories } from "@/constants/site";

const readinessScores = [
  { label: "Portfolio evidence", value: 92 },
  { label: "Interview readiness", value: 88 },
  { label: "Internship exposure", value: 84 },
] as const;

const hiringMetrics = [
  { icon: "building2" as const, value: 240, suffix: "+", label: "Hiring Partners", detail: "active recruiter relationships across sectors" },
  { icon: "shieldCheck" as const, value: 95, suffix: "%", label: "Placement Support", detail: "students on career readiness track" },
  { icon: "usersRound" as const, value: 5000, suffix: "+", label: "Alumni Network", detail: "graduates placed across top companies" },
  { icon: "scrollText" as const, value: 350, suffix: "+", label: "Internship Pipeline", detail: "annual industry exposure opportunities" },
] as const;

export function PlacementSection() {
  return (
    <section id="placements" className="section-padding relative overflow-hidden bg-[#f2f7fc]">
      <div className="absolute inset-0 premium-grid opacity-35" aria-hidden />
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-white to-transparent" aria-hidden />

      <div className="container-premium relative">
        <div className="grid gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:items-end">
          <SectionHeading
            eyebrow="Placements and career outcomes"
            title="A career engine parents can trust and students can feel."
            description="Placement success is built through early diagnostics, portfolio evidence, internships, mock interviews, recruiter connects, and consistent career coaching."
            align="left"
          />

          <Reveal>
            <Card variant="inverse" className="overflow-hidden">
              <CardContent className="relative p-7">
                <div className="absolute right-0 top-0 size-40 rounded-full bg-accent/20 blur-3xl" aria-hidden />
                <Badge className="bg-white/12 text-white">ROI confidence</Badge>
                <p className="type-h3 mt-4 max-w-xl">From classroom learning to interview-ready proof.</p>
                <p className="mt-4 leading-7 text-white/72">
                  Students do not wait until final year to think about careers. Every semester adds visible evidence recruiters can evaluate.
                </p>
                <div className="mt-6 grid gap-3 sm:grid-cols-3">
                  {["Portfolio reviews", "Aptitude practice", "Mock interviews"].map((item) => (
                    <p key={item} className="flex items-center gap-2 text-sm font-extrabold text-white/84">
                      <CheckCircle2 className="size-4 shrink-0 text-[#25d6b6]" aria-hidden /> {item}
                    </p>
                  ))}
                </div>
              </CardContent>
            </Card>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {placementMetrics.map((metric, index) => (
            <Reveal key={metric.label} transition={{ delay: index * 0.05 }}>
              <PlacementStat metric={metric} />
            </Reveal>
          ))}
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal>
            <Card variant="default" className="h-full overflow-hidden bg-white">
              <CardContent className="p-6 sm:p-7">
                <p className="eyebrow">Hiring ecosystem</p>
                <h3 className="type-h3 mt-2 max-w-2xl text-primary">
                  Trusted by leading hiring partners.
                </h3>
                <p className="mt-3 max-w-xl leading-7 text-muted-foreground">
                  Quality over quantity — every recruiter relationship is built on repeat hires and measurable graduate success.
                </p>

                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  <RecruiterLogoGrid names={recruiters} columns={2} />

                  <div className="grid grid-cols-2 gap-3">
                    {hiringMetrics.map((metric, i) => (
                      <HiringMetricCard key={metric.label} {...metric} index={i} />
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  {hiringDomains.map((domain, i) => (
                    <DomainTag key={domain} label={domain} index={i} />
                  ))}
                </div>
              </CardContent>
            </Card>
          </Reveal>

          <Reveal transition={{ delay: 0.08 }}>
            <Card variant="quiet" className="h-full bg-white">
              <CardContent className="p-6 sm:p-7">
                <div className="flex items-start gap-4">
                  <span className="grid size-13 shrink-0 place-items-center rounded-2xl bg-primary text-white">
                    <LineChart aria-hidden />
                  </span>
                  <div>
                    <p className="eyebrow">Career readiness score</p>
                    <h3 className="type-h3 mt-2 text-primary">Measurable preparation before recruiter season.</h3>
                  </div>
                </div>
                <div className="mt-7 space-y-5">
                  {readinessScores.map(({ label, value }) => (
                    <div key={label}>
                      <div className="flex items-center justify-between text-sm font-extrabold text-primary">
                        <span>{label}</span>
                        <span>{value}%</span>
                      </div>
                      <div
                        className="mt-2 h-2 rounded-full bg-secondary"
                        role="progressbar"
                        aria-valuenow={value}
                        aria-valuemin={0}
                        aria-valuemax={100}
                        aria-label={`${label}: ${value}%`}
                      >
                        <div className="h-2 rounded-full bg-accent transition-all duration-700" style={{ width: `${value}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-7 rounded-[var(--radius-lg)] bg-[#f7fbff] p-4">
                  <p className="flex items-center gap-2 text-sm font-extrabold text-primary">
                    <ShieldCheck className="size-4 shrink-0 text-[#04927d]" aria-hidden /> Parent-facing placement transparency
                  </p>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    Families see the pathway, the preparation model, and the kind of outcomes students are working toward.
                  </p>
                </div>
              </CardContent>
            </Card>
          </Reveal>
        </div>

        <div className="mt-6">
          <Reveal>
            <PipelineVisual />
          </Reveal>
        </div>

        <div className="mt-10">
          <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow">Student outcomes</p>
              <h3 className="type-h3 mt-2 text-primary">Small proof stories that make the numbers believable.</h3>
            </div>
            <p className="max-w-xl text-sm leading-6 text-muted-foreground">
              Authentic placement proof should connect work built on campus to roles earned after graduation.
            </p>
          </div>
          <div className="grid gap-5 lg:grid-cols-3">
            {successStories.map((story, index) => (
              <Reveal key={story.name} transition={{ delay: index * 0.06 }}>
                <SuccessStoryCard story={story} />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
