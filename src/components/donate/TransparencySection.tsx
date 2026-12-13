import { transparencyAllocations } from "@/data/donation";

export default function TransparencySection() {
  return (
    <section className="bg-paper py-12 dark:bg-night md:py-16">
      <div className="site-container mx-auto px-4">
        <div className="mx-auto max-w-5xl rounded-2xl border border-mist bg-white p-6 dark:border-ink-soft dark:bg-ink md:p-8">
          <p className="mb-2 font-semibold uppercase tracking-wide text-amber">Transparency</p>
          <h2 className="mb-6 text-3xl font-bold text-night dark:text-paper">Where funds go</h2>

          <div className="mb-6 h-4 w-full overflow-hidden rounded-full bg-mist dark:bg-ink-soft">
            {transparencyAllocations.map((allocation) => (
              <div key={allocation.label} className={`h-full ${allocation.barClass} inline-block`} style={{ width: `${allocation.percentage}%` }} />
            ))}
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {transparencyAllocations.map((allocation) => (
              <div key={allocation.label} className="rounded-xl border border-mist p-4 dark:border-ink-soft">
                <p className={`text-xl font-bold ${allocation.colorClass}`}>{allocation.percentage}%</p>
                <p className="font-semibold text-night dark:text-paper">{allocation.label}</p>
                <p className="text-sm text-ink/80 dark:text-mist/80">{allocation.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
