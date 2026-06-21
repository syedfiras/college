import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type SystemIconProps = {
  icon: LucideIcon;
  tone?: "blue" | "teal" | "gold" | "navy" | "neutral";
  size?: "sm" | "md" | "lg";
  className?: string;
};

const tones = {
  blue: "bg-[rgb(13_127_232_/_0.12)] text-accent",
  teal: "bg-[rgb(20_185_159_/_0.14)] text-[#04927d]",
  gold: "bg-[rgb(233_169_58_/_0.18)] text-[#80520b]",
  navy: "bg-primary text-white",
  neutral: "bg-secondary text-primary"
};

const sizes = {
  sm: "size-10 rounded-2xl [&_svg]:size-4",
  md: "size-12 rounded-2xl [&_svg]:size-5",
  lg: "size-16 rounded-[1.25rem] [&_svg]:size-7"
};

export function SystemIcon({ icon: Icon, tone = "blue", size = "md", className }: SystemIconProps) {
  return (
    <span className={cn("grid shrink-0 place-items-center", tones[tone], sizes[size], className)}>
      <Icon strokeWidth={2} aria-hidden />
    </span>
  );
}
