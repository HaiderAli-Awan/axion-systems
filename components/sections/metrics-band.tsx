import { metrics } from "@/lib/data";
import { Container } from "@/components/ui/primitives";
import { Stagger, StaggerItem } from "@/components/ui/reveal";

export function MetricsBand() {
  return (
    <section className="relative border-y border-white/10 bg-ink-900/50 py-16">
      <Container>
        <Stagger className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
          {metrics.map((m) => (
            <StaggerItem key={m.label} className="text-center lg:text-left">
              <p className="font-mono text-4xl font-medium tracking-tight text-white md:text-5xl">
                {m.value}
              </p>
              <p className="mt-2 text-sm font-medium text-slate-200">
                {m.label}
              </p>
              <p className="mt-1 text-xs text-slate-500">{m.sub}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}
