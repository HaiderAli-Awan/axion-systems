import type { Metadata } from "next";
import { PageHero } from "@/components/sections/page-hero";
import { CTASection } from "@/components/sections/cta";
import { ROIChart } from "@/components/features/charts";
import {
  Section,
  Container,
  SectionHeading,
  Badge,
} from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/reveal";
import { CountUp } from "@/components/ui/count-up";
import { Icon } from "@/components/ui/icon";
import { services, serviceStats } from "@/lib/data";

export const metadata: Metadata = {
  title: "Software & Managed Services",
  description:
    "Custom software engineering, assessment-led cloud migration, technology consulting, and 24/7 managed IT operations delivered against strict SLAs.",
};

const process = [
  {
    step: "01",
    title: "Assess",
    desc: "We map the current estate, dependencies, and constraints — and agree the outcomes we will be measured against.",
  },
  {
    step: "02",
    title: "Architect",
    desc: "Senior engineers design the target state with security, resilience, and cost engineered in from day one.",
  },
  {
    step: "03",
    title: "Deliver",
    desc: "Embedded teams build and migrate on a paved road of CI/CD, infrastructure-as-code, and zero-downtime cutovers.",
  },
  {
    step: "04",
    title: "Operate",
    desc: "Our follow-the-sun NOC runs the result against contractual SLAs, with transparent quarterly service reviews.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Software & Managed Services"
        title="Senior engineering teams that build it — then run it"
        description="From custom platform engineering to full cloud migration and round-the-clock managed operations, we stay accountable from the first architecture review to the thousandth night on call."
      >
        <div className="mt-8 flex flex-wrap gap-2">
          <Badge tone="accent">AWS · Azure · GCP</Badge>
          <Badge tone="signal">24/7 NOC</Badge>
          <Badge tone="outline">Secure SDLC</Badge>
        </div>
      </PageHero>

      {/* Services grid */}
      <Section>
        <Container>
          <SectionHeading
            eyebrow="Capabilities"
            title="Four disciplines, one accountable partner"
            description="Engage any one of these — or all four as a single integrated program with one engineering lead."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {services.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.06}>
                <div className="flex h-full flex-col rounded-2xl border border-white/10 bg-ink-850/50 p-7 transition-colors hover:border-accent-500/30">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-500/10 text-accent-300 ring-1 ring-accent-500/20">
                    <Icon name={s.icon} className="h-6 w-6" />
                  </span>
                  <h3 className="mt-5 text-lg font-semibold text-white">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {s.desc}
                  </p>
                  <ul className="mt-5 space-y-2.5 border-t border-white/5 pt-5">
                    {s.bullets.map((b) => (
                      <li
                        key={b}
                        className="flex items-start gap-2.5 text-sm text-slate-300"
                      >
                        <Icon
                          name="Check"
                          className="mt-0.5 h-4 w-4 flex-none text-signal-400"
                        />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* ROI + stats */}
      <Section className="border-t border-white/10">
        <Container>
          <div className="grid items-center gap-14 lg:grid-cols-2">
            <div>
              <SectionHeading
                eyebrow="Measurable economics"
                title="Lower run-rate, quarter after quarter"
                description="Indexed total run-rate after engagement versus a legacy do-nothing baseline, averaged across recent managed-services and migration clients."
              />
              <div className="mt-10 grid gap-6 sm:grid-cols-3">
                {serviceStats.map((stat) => (
                  <Reveal key={stat.label}>
                    <div>
                      <CountUp
                        value={stat.value}
                        suffix={stat.suffix}
                        className="font-display text-4xl font-semibold text-signal-400"
                      />
                      <p className="mt-2 text-sm leading-snug text-slate-400">
                        {stat.label}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>

            <Reveal delay={0.1}>
              <div className="rounded-2xl border border-white/10 bg-ink-850/60 p-7">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-white">
                    Run-rate index over 24 months
                  </h3>
                  <Badge tone="signal">Lower is better</Badge>
                </div>
                <div className="mt-6">
                  <ROIChart />
                </div>
                <p className="mt-4 font-mono text-[11px] text-slate-500">
                  Baseline = 100 at month 0 · representative blended client data
                </p>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* Process */}
      <Section className="border-t border-white/10">
        <Container>
          <SectionHeading
            eyebrow="How we engage"
            title="A delivery model built for accountability"
            align="center"
            className="mx-auto"
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {process.map((p, i) => (
              <Reveal key={p.step} delay={i * 0.06}>
                <div className="relative h-full rounded-2xl border border-white/10 bg-ink-850/50 p-6">
                  <span className="font-mono text-sm font-medium text-accent-300">
                    {p.step}
                  </span>
                  <h3 className="mt-3 text-base font-semibold text-white">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {p.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <CTASection />
    </>
  );
}
