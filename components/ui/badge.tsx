import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva("inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-extrabold", {
  variants: {
    variant: {
      default: "bg-primary text-primary-foreground",
      soft: "bg-secondary text-primary",
      accent: "bg-[rgb(13_127_232_/_0.12)] text-[#075eb3]",
      success: "bg-[rgb(20_185_159_/_0.15)] text-[#047a69]",
      warning: "bg-[rgb(233_169_58_/_0.18)] text-[#80520b]",
      gold: "bg-[rgb(233_169_58_/_0.18)] text-[#80520b]",
      outline: "border border-border bg-white text-primary"
    }
  },
  defaultVariants: { variant: "default" }
});

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge };
