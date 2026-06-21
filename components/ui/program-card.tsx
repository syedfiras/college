import { ArrowUpRight, CheckCircle2, Layers3, Target } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { SystemIcon } from "@/components/ui/system-icon";
import type { Program } from "@/types/content";
import { cn } from "@/lib/utils";

type ProgramCardProps = {
  program: Program;
  featured?: boolean;
};

const accentMap = {
  blue: "from-[rgb(13_127_232_/_0.16)] to-transparent",
  teal: "from-[rgb(20_185_159_/_0.16)] to-transparent",
  gold: "from-[rgb(233_169_58_/_0.18)] to-transparent"
};

export function ProgramCard({ program, featured = false }: ProgramCardProps) {
  return (
    <Card
      variant="quiet"
      interactive
      className={cn(
        "group relative h-full overflow-hidden bg-white",
        featured && "lg:col-span-2"
      )}
    >
      <div className={cn("absolute inset-x-0 top-0 h-40 bg-gradient-to-b", accentMap[program.accent])} aria-hidden />
      <CardContent className="relative flex h-full flex-col p-6 sm:p-7">
        <div className="flex items-start justify-between gap-4">
          <div>
            <Badge variant="outline">{program.eyebrow}</Badge>
            <h3 className="type-h3 mt-5 max-w-xl text-primary">{program.title}</h3>
          </div>
          <SystemIcon icon={program.icon} tone={program.accent} size="lg" />
        </div>

        <p className="mt-5 max-w-2xl text-base font-semibold leading-7 text-primary/78">{program.outcome}</p>

        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          {program.roles.map((role) => (
            <div key={role} className="rounded-2xl border border-border bg-white/82 px-3 py-3 shadow-[var(--shadow-quiet)]">
              <p className="text-xs font-extrabold uppercase tracking-[0.12em] text-muted-foreground">Role path</p>
              <p className="mt-1 text-sm font-extrabold text-primary">{role}</p>
            </div>
          ))}
        </div>

        <div className={cn("mt-6 grid gap-5", featured ? "lg:grid-cols-[0.95fr_1.05fr]" : "")}>
          <div>
            <p className="flex items-center gap-2 text-sm font-extrabold text-primary">
              <Target className="size-4 text-accent" aria-hidden /> Skills gained
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {program.skills.map((skill) => (
                <span key={skill} className="rounded-full bg-secondary px-3 py-1.5 text-xs font-extrabold text-primary/78">
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div>
            <p className="flex items-center gap-2 text-sm font-extrabold text-primary">
              <Layers3 className="size-4 text-accent" aria-hidden /> Real project proof
            </p>
            <div className="mt-3 grid gap-2">
              {program.projects.map((project) => (
                <p key={project} className="flex items-center gap-2 text-sm font-semibold text-muted-foreground">
                  <CheckCircle2 className="size-4 shrink-0 text-[#04927d]" aria-hidden /> {project}
                </p>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6 rounded-[var(--radius-lg)] bg-[#f7fbff] p-4">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.12em] text-muted-foreground">Placement readiness</p>
              <p className="mt-1 text-sm font-bold leading-6 text-primary/74">{program.internship}</p>
            </div>
            <p className="font-display text-3xl font-extrabold text-primary">{program.readiness}%</p>
          </div>
          <div className="mt-3 h-2 rounded-full bg-secondary">
            <div className="h-2 rounded-full bg-accent transition-all duration-700 group-hover:bg-[#04927d]" style={{ width: `${program.readiness}%` }} />
          </div>
        </div>

        <div className="mt-auto flex flex-col gap-3 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm font-extrabold text-primary">{program.proof}</p>
          <div className="flex flex-wrap gap-3">
            <Button asChild variant="secondary" size="sm">
              <a href="#apply">View Curriculum</a>
            </Button>
            <Button asChild variant="link" size="sm">
              <a href="#apply">
                Apply Now <ArrowUpRight aria-hidden />
              </a>
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
