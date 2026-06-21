import { pipelineSteps } from "@/constants/site";

export function PipelineVisual() {
  return (
    <div className="rounded-[1.5rem] border border-border bg-white p-5 shadow-[var(--shadow-soft)]">
      <p className="eyebrow">Internship pipeline</p>
      <h3 className="type-h3 mt-2 text-primary">Learning becomes visible career proof.</h3>
      <div className="mt-7 grid gap-4 lg:grid-cols-5">
        {pipelineSteps.map((step, index) => {
          const Icon = step.icon;
          return (
            <div key={step.label} className="relative">
              {index < pipelineSteps.length - 1 ? (
                <div className="absolute left-6 top-12 hidden h-px w-[calc(100%+1rem)] bg-border lg:block" aria-hidden />
              ) : null}
              <div className="relative rounded-[var(--radius-lg)] border border-border bg-[#f8fbff] p-4">
                <span className="grid size-12 place-items-center rounded-2xl bg-primary text-white">
                  <Icon className="size-5" aria-hidden />
                </span>
                <p className="mt-4 text-sm font-extrabold text-primary">{step.label}</p>
                <p className="mt-2 text-xs leading-5 text-muted-foreground">{step.description}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
