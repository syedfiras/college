import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type TrustBadgeProps = {
  icon: LucideIcon;
  label: string;
  detail?: string;
  className?: string;
};

export function TrustBadge({ icon: Icon, label, detail, className }: TrustBadgeProps) {
  return (
    <div className={cn("glass-panel flex items-start gap-3 rounded-[var(--radius-lg)] p-4", className)}>
      <span className="grid size-10 shrink-0 place-items-center rounded-2xl bg-[rgb(13_127_232_/_0.12)] text-accent">
        <Icon className="size-4.5" strokeWidth={2} aria-hidden />
      </span>
      <span>
        <span className="block text-sm font-extrabold text-primary">{label}</span>
        {detail ? <span className="mt-0.5 block text-xs font-semibold leading-5 text-muted-foreground">{detail}</span> : null}
      </span>
    </div>
  );
}
