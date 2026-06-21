import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({ eyebrow, title, description, align = "center", className }: SectionHeadingProps) {
  return (
    <div className={cn("mx-auto max-w-3xl", align === "center" ? "text-center" : "mx-0 text-left", className)}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="type-h2 mt-3 text-primary">
        {title}
      </h2>
      {description ? <p className="type-body-lg mt-5 text-muted-foreground">{description}</p> : null}
    </div>
  );
}
