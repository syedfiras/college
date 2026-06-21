import * as React from "react";
import { ArrowRight } from "lucide-react";
import { Button, type ButtonProps } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type CtaButtonProps = ButtonProps & {
  showArrow?: boolean;
};

export function CtaButton({ children, className, showArrow = true, variant = "accent", size = "lg", ...props }: CtaButtonProps) {
  if (props.asChild) {
    return (
      <Button variant={variant} size={size} className={cn("group relative overflow-hidden", className)} {...props}>
        {children}
      </Button>
    );
  }

  return (
    <Button
      variant={variant}
      size={size}
      className={cn("group relative overflow-hidden", className)}
      {...props}
    >
      <span className="relative z-10 inline-flex items-center gap-2">
        {children}
        {showArrow ? <ArrowRight className="transition duration-300 group-hover:translate-x-0.5" aria-hidden /> : null}
      </span>
      {variant === "accent" ? (
        <span
          className="absolute inset-y-0 -left-1/3 w-1/3 skew-x-[-18deg] bg-white/20 transition-transform duration-700 group-hover:translate-x-[350%]"
          aria-hidden
        />
      ) : null}
    </Button>
  );
}
