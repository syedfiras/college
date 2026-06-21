import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { Loader2 } from "lucide-react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "focus-ring type-button inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border border-transparent transition-all duration-300 ease-[var(--ease-premium)] active:translate-y-0 disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground shadow-[var(--shadow-soft)] hover:-translate-y-0.5 hover:bg-[#092344] hover:shadow-[var(--shadow-lift)]",
        accent: "bg-accent text-accent-foreground shadow-[0_16px_38px_-20px_rgb(13_127_232_/_0.9)] hover:-translate-y-0.5 hover:bg-[#076fca] hover:shadow-[0_22px_52px_-25px_rgb(13_127_232_/_1)]",
        secondary: "border-border bg-white text-primary shadow-[var(--shadow-quiet)] hover:-translate-y-0.5 hover:bg-secondary hover:shadow-[var(--shadow-soft)]",
        ghost: "text-primary hover:bg-secondary",
        quiet: "bg-secondary text-primary hover:-translate-y-0.5 hover:bg-[#dfe8f3]",
        link: "h-auto rounded-none border-0 p-0 text-primary underline-offset-4 hover:underline"
      },
      size: {
        default: "h-11 px-5 text-sm",
        sm: "h-9 px-4 text-xs",
        lg: "h-13 px-7 text-base",
        xl: "h-14 px-8 text-base",
        icon: "size-11"
      }
    },
    defaultVariants: {
      variant: "default",
      size: "default"
    }
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  loading?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, loading = false, children, disabled, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    if (asChild) {
      return (
        <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props}>
          {children}
        </Comp>
      );
    }

    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        disabled={disabled || loading}
        aria-busy={loading || undefined}
        {...props}
      >
        {loading ? <Loader2 className="animate-spin" aria-hidden /> : null}
        {children}
      </Comp>
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
