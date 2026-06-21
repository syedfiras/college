import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const cardVariants = cva("rounded-[var(--radius-xl)] border text-card-foreground transition-all duration-300 ease-[var(--ease-premium)]", {
  variants: {
    variant: {
      default: "border-border bg-card shadow-[var(--shadow-soft)]",
      quiet: "border-border bg-[#f8fbff] shadow-[var(--shadow-quiet)]",
      elevated: "border-border bg-card shadow-[var(--shadow-lift)]",
      glass: "glass-panel",
      inverse: "border-white/10 bg-primary text-white shadow-[var(--shadow-lift)]",
      outline: "border-border bg-transparent shadow-none"
    },
    interactive: {
      true: "hover:-translate-y-1 hover:shadow-[var(--shadow-lift)]"
    }
  },
  defaultVariants: {
    variant: "default"
  }
});

export interface CardProps extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof cardVariants> {}

const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, variant, interactive, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(cardVariants({ variant, interactive, className }))}
      {...props}
    />
  )
);
Card.displayName = "Card";

const CardHeader = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => <div ref={ref} className={cn("space-y-2 p-6", className)} {...props} />
);
CardHeader.displayName = "CardHeader";

const CardTitle = React.forwardRef<HTMLHeadingElement, React.HTMLAttributes<HTMLHeadingElement>>(
  ({ className, ...props }, ref) => (
    <h3 ref={ref} className={cn("type-h4 text-primary", className)} {...props} />
  )
);
CardTitle.displayName = "CardTitle";

const CardContent = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => <div ref={ref} className={cn("p-6 pt-0", className)} {...props} />
);
CardContent.displayName = "CardContent";

export { Card, CardContent, CardHeader, CardTitle, cardVariants };
