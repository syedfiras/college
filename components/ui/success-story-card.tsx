import { Quote } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import type { SuccessStory } from "@/types/content";

type SuccessStoryCardProps = {
  story: SuccessStory;
};

export function SuccessStoryCard({ story }: SuccessStoryCardProps) {
  return (
    <Card variant="default" interactive className="h-full bg-white">
      <CardContent className="p-6">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="grid size-13 place-items-center rounded-[1.15rem] bg-primary font-display text-base font-extrabold text-white">
              {story.initials}
            </div>
            <div>
              <p className="font-display text-lg font-extrabold text-primary">{story.name}</p>
              <p className="text-sm font-bold text-muted-foreground">{story.program}</p>
            </div>
          </div>
          <Quote className="size-6 text-accent/35" aria-hidden />
        </div>
        <div className="mt-5 rounded-[var(--radius-lg)] bg-[#f7fbff] p-4">
          <p className="text-sm font-extrabold text-primary">{story.role}</p>
          <p className="mt-1 text-sm font-bold text-accent">{story.company}</p>
        </div>
        <p className="mt-5 text-sm leading-7 text-primary/76">"{story.quote}"</p>
      </CardContent>
    </Card>
  );
}
