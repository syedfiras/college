import * as React from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import type { InputState } from "@/components/ui/input";

const stateStyles: Record<InputState, string> = {
  default: "border-input focus-visible:border-ring focus-visible:ring-ring/18",
  error: "border-destructive focus-visible:border-destructive focus-visible:ring-destructive/15",
  success: "border-success focus-visible:border-success focus-visible:ring-success/15"
};

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  state?: InputState;
}

const Select = React.forwardRef<HTMLSelectElement, SelectProps>(({ className, state = "default", children, ...props }, ref) => (
  <div className="relative">
    <select
      ref={ref}
      className={cn(
        "h-12 w-full appearance-none rounded-[var(--radius-lg)] border bg-white px-4 pr-11 text-sm font-semibold text-primary shadow-[var(--shadow-quiet)] transition duration-200 focus-visible:outline-none focus-visible:ring-4 disabled:cursor-not-allowed disabled:bg-muted disabled:text-muted-foreground",
        stateStyles[state],
        className
      )}
      aria-invalid={state === "error" ? true : undefined}
      {...props}
    >
      {children}
    </select>
    <ChevronDown className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
  </div>
));
Select.displayName = "Select";

export { Select };
