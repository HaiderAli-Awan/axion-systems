import Link from "next/link";
import { pillars } from "@/lib/data";
import { Container, SectionHeading } from "@/components/ui/primitives";
import { Icon } from "@/components/ui/icon";
import { Stagger, StaggerItem } from "@/components/ui/reveal";

export function Pillars() {
  return (
    <section className="py-24">
      <Container>
        <SectionHeading
          eyebrow="Three pillars"
          title="One partner for the full enterprise technology stack"
          description="Most providers do one thing. We integrate hardware, software, and infrastructure into a single accountable relationship — so the seams between them never become your problem."
        />
        <Stagger className="mt-14 grid gap-6 lg:grid-cols-3">
          {pillars.map((p) => (
            <StaggerItem key={p.slug}>
              <Link
                href={p.href}
                className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-ink-850/60 p-8 transition-all duration-300 hover:border-accent-500/40 hover:bg-ink-800/70"
              >
                <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-accent-500/0 blur-2xl transition-all duration-500 group-hover:bg-accent-500/15" />
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-500/10 text-accent-300 ring-1 ring-accent-500/20 transition-colors group-hover:bg-accent-500/20">
                  <Icon name={p.icon} className="h-6 w-6" />
                </span>
                <h3 className="mt-6 text-xl font-semibold text-white">
                  {p.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-400">
                  {p.summary}
                </p>
                <ul className="mt-6 space-y-2.5">
                  {p.points.map((pt) => (
                    <li
                      key={pt}
                      className="flex items-center gap-2.5 text-sm text-slate-300"
                    >
                      <Icon
                        name="Check"
                        className="h-4 w-4 flex-none text-signal-400"
                      />
                      {pt}
                    </li>
                  ))}
                </ul>
                <span className="mt-7 inline-flex items-center gap-1.5 font-mono text-[12px] uppercase tracking-wider text-accent-300">
                  Explore
                  <Icon
                    name="ArrowRight"
                    className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                  />
                </span>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}
