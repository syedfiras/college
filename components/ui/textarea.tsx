import * as React from "react";
import { cn } from "@/lib/utils";
import type { InputState } from "@/components/ui/input";

const stateStyles: Record<InputState, string> = {
  default: "border-input focus-visible:border-ring focus-visible:ring-ring/18",
  error: "border-destructive focus-visible:border-destructive focus-visible:ring-destructive/15",
  success: "border-success focus-visible:border-success focus-visible:ring-success/15"
};

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  state?: InputState;
}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(({ className, state = "default", ...props }, ref) => (
  <textarea
    ref={ref}
    className={cn(
      "min-h-28 w-full resize-y rounded-[var(--radius-lg)] border bg-white px-4 py-3 text-sm font-semibold leading-6 text-primary shadow-[var(--shadow-quiet)] transition duration-200 placeholder:text-muted-foreground/72 focus-visible:outline-none focus-visible:ring-4 disabled:cursor-not-allowed disabled:bg-muted disabled:text-muted-foreground",
      stateStyles[state],
      className
    )}
    aria-invalid={state === "error" ? true : undefined}
    {...props}
  />
));
Textarea.displayName = "Textarea";

export { Textarea };
