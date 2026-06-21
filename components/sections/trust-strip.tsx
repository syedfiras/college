import { trustItems } from "@/constants/site";

export function TrustStrip() {
  return (
    <section aria-label="Institute trust signals" className="border-y border-border bg-white/82 py-6 backdrop-blur-xl">
      <div className="container-premium grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {trustItems.map((item) => (
          <div key={item.label} className="rounded-2xl px-2 py-3">
            <p className="font-display text-lg font-extrabold text-primary">{item.label}</p>
            <p className="mt-1 text-sm font-semibold text-muted-foreground">{item.detail}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
