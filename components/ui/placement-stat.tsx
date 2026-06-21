import { AnimatedCounter } from "@/components/ui/animated-counter";
import { Card, CardContent } from "@/components/ui/card";
import type { PlacementMetric } from "@/types/content";

type PlacementStatProps = {
  metric: PlacementMetric;
};

export function PlacementStat({ metric }: PlacementStatProps) {
  return (
    <Card variant="quiet" interactive className="bg-white/90">
      <CardContent className="p-6">
        <p className="font-display text-4xl font-extrabold text-primary">
          <AnimatedCounter value={metric.value} prefix={metric.prefix} suffix={metric.suffix} decimals={metric.decimals} />
        </p>
        <p className="mt-2 text-sm font-extrabold text-primary">{metric.label}</p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">{metric.detail}</p>
      </CardContent>
    </Card>
  );
}
