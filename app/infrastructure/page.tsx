import type { Metadata } from "next";
import { PageHero } from "@/components/sections/page-hero";
import { CTASection } from "@/components/sections/cta";
import { UptimeChart, IncidentChart } from "@/components/features/charts";
import {
  Section,
  Container,
  SectionHeading,
  Badge,
} from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/reveal";
import { Icon } from "@/components/ui/icon";
import { infraCapabilities } from "@/lib/data";

export const metadata: Metadata = {
  title: "Critical Infrastructure",
  description:
    "Data center build and colocation, disaster recovery, zero-trust cybersecurity, and high-availability architecture engineered for systems that cannot fail.",
};

const layers = [
  "Concurrent-maintainable power & cooling (N+1 to 2N)",
  "Active-active topologies with no single point of failure",
  "Synchronous replication across regions",
  "Tested runbooks with quarterly chaos exercises",
  "Identity-based zero-trust segmentation",
  "Continuous control validation & 24/7 MDR",
];

export default function InfrastructurePage() {
  return (
    <>
      <PageHero
        eyebrow="Critical Infrastructure"
        title="For the systems whose downtime makes headlines"
        description="Data center design, disaster recovery, and defense-grade security engineered to eliminate single points of failure at every layer — and proven through relentless testing."
      >
        <div className="mt-8 flex flex-wrap gap-2">
          <Badge tone="accent">Tier III / IV</Badge>
          <Badge tone="signal">99.99% availability</Badge>
          <Badge tone="outline">RPO &lt;5min · RTO &lt;15min</Badge>
        </div>
      </PageHero>

      {/* Capabilities */}
      <Section>
        <Container>
          <SectionHeading
            eyebrow="Capabilities"
            title="Four pillars of resilience"
            description="Engineered as one coherent program, not four disconnected projects — because resilience is only as strong as the seams between systems."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {infraCapabilities.map((c, i) => (
              <Reveal key={c.title} delay={i * 0.06}>
                <div className="flex h-full items-start gap-5 rounded-2xl border border-white/10 bg-ink-850/50 p-7 transition-colors hover:border-accent-500/30">
                  <span className="flex h-12 w-12 flex-none items-center justify-center rounded-xl bg-accent-500/10 text-accent-300 ring-1 ring-accent-500/20">
                    <Icon name={c.icon} className="h-6 w-6" />
                  </span>
                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <h3 className="text-lg font-semibold text-white">
                        {c.title}
                      </h3>
                      <Badge tone="outline">{c.spec}</Badge>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">
                      {c.desc}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* Telemetry */}
      <Section className="border-t border-white/10">
        <Container>
          <SectionHeading
            eyebrow="Operational telemetry"
            title="Reliability we report, not just promise"
            description="A representative view of the signals we expose to clients in their quarterly service reviews."
            align="center"
            className="mx-auto"
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            <Reveal>
              <div className="rounded-2xl border border-white/10 bg-ink-850/60 p-7">
                <div className="flex items-center justify-between">
                  <div>
                    <Badge tone="signal">Availability</Badge>
                    <h3 className="mt-3 text-lg font-semibold text-white">
                      Managed-estate uptime
                    </h3>
                  </div>
                  <span className="font-mono text-3xl font-medium text-signal-400">
                    99.997%
                  </span>
                </div>
                <div className="mt-6">
                  <UptimeChart />
                </div>
                <p className="mt-4 font-mono text-[11px] text-slate-500">
                  Dashed line = 99.99% contractual floor
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="rounded-2xl border border-white/10 bg-ink-850/60 p-7">
                <div className="flex items-center justify-between">
                  <div>
                    <Badge tone="accent">Security</Badge>
                    <h3 className="mt-3 text-lg font-semibold text-white">
                      Threats detected vs. contained
                    </h3>
                  </div>
                  <span className="font-mono text-3xl font-medium text-accent-300">
                    0
                  </span>
                </div>
                <div className="mt-6">
                  <IncidentChart />
                </div>
                <p className="mt-4 font-mono text-[11px] text-slate-500">
                  Material breaches across the period · every detection contained
                </p>
              </div>
            </Reveal>
          </div>

          {/* Layered assurances */}
          <Reveal>
            <div className="mt-6 rounded-2xl border border-white/10 bg-gradient-to-br from-ink-800 to-ink-900 p-8">
              <h3 className="text-sm font-semibold text-white">
                Resilience engineered at every layer
              </h3>
              <div className="mt-5 grid gap-x-8 gap-y-3 sm:grid-cols-2">
                {layers.map((l) => (
                  <div
                    key={l}
                    className="flex items-start gap-3 text-sm text-slate-300"
                  >
                    <Icon
                      name="CheckCircle2"
                      className="mt-0.5 h-4 w-4 flex-none text-signal-400"
                    />
                    <span>{l}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </Container>
      </Section>

      <CTASection />
    </>
  );
}
