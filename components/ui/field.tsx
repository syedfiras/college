import * as React from "react";
import { CheckCircle2, CircleAlert } from "lucide-react";
import { cn } from "@/lib/utils";

type FieldProps = {
  label: string;
  htmlFor?: string;
  hint?: string;
  error?: string;
  success?: string;
  required?: boolean;
  children: React.ReactNode;
  className?: string;
};

export function Field({ label, htmlFor, hint, error, success, required, children, className }: FieldProps) {
  const message = error ?? success ?? hint;
  const messageId = htmlFor && message ? `${htmlFor}-message` : undefined;

  const child = React.isValidElement<{ "aria-describedby"?: string }>(children)
    ? React.cloneElement(children, messageId ? { "aria-describedby": messageId } : {})
    : children;

  return (
    <div className={cn("grid gap-2", className)}>
      <label htmlFor={htmlFor} className="text-sm font-extrabold text-primary">
        {label}
        {required ? <span className="ml-1 text-destructive">*</span> : null}
      </label>
      {child}
      {message ? (
        <p
          id={messageId}
          className={cn(
            "flex items-center gap-1.5 text-xs font-bold",
            error ? "text-destructive" : success ? "text-success" : "text-muted-foreground"
          )}
        >
          {error ? <CircleAlert className="size-3.5" aria-hidden /> : null}
          {success ? <CheckCircle2 className="size-3.5" aria-hidden /> : null}
          {message}
        </p>
      ) : null}
    </div>
  );
}
