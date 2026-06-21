import * as React from "react";
import { cn } from "@/lib/utils";

export type InputState = "default" | "error" | "success";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  state?: InputState;
}

const stateStyles: Record<InputState, string> = {
  default: "border-input focus-visible:border-ring focus-visible:ring-ring/18",
  error: "border-destructive focus-visible:border-destructive focus-visible:ring-destructive/15",
  success: "border-success focus-visible:border-success focus-visible:ring-success/15"
};

const Input = React.forwardRef<HTMLInputElement, InputProps>(({ className, state = "default", type = "text", ...props }, ref) => (
  <input
    type={type}
    ref={ref}
    className={cn(
      "h-12 w-full rounded-[var(--radius-lg)] border bg-white px-4 text-sm font-semibold text-primary shadow-[var(--shadow-quiet)] transition duration-200 placeholder:text-muted-foreground/72 focus-visible:outline-none focus-visible:ring-4 disabled:cursor-not-allowed disabled:bg-muted disabled:text-muted-foreground",
      stateStyles[state],
      className
    )}
    aria-invalid={state === "error" ? true : undefined}
    {...props}
  />
));
Input.displayName = "Input";

export { Input };
