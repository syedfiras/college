import { cn } from "@/lib/utils";

type StatCardProps = {
  value: string;
  label: string;
  detail?: string;
  tone?: "light" | "dark";
  className?: string;
};

export function StatCard({ value, label, detail, tone = "light", className }: StatCardProps) {
  return (
    <div
      className={cn(
        "rounded-[var(--radius-lg)] border p-4 shadow-[var(--shadow-soft)]",
        tone === "dark"
          ? "border-white/10 bg-white/10 text-white backdrop-blur-md"
          : "border-border bg-white text-primary",
        className
      )}
    >
      <p className="font-display text-2xl font-extrabold leading-none">{value}</p>
      <p className={cn("mt-2 text-xs font-extrabold uppercase tracking-[0.12em]", tone === "dark" ? "text-white/68" : "text-muted-foreground")}>
        {label}
      </p>
      {detail ? <p className={cn("mt-2 text-xs leading-5", tone === "dark" ? "text-white/70" : "text-muted-foreground")}>{detail}</p> : null}
    </div>
  );
}
