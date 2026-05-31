import { HomeHero } from "@/components/sections/home-hero";
import { LogoMarquee } from "@/components/sections/logo-marquee";
import { MetricsBand } from "@/components/sections/metrics-band";
import { Pillars } from "@/components/sections/pillars";
import { Testimonials } from "@/components/sections/testimonials";
import { InsightsPreview } from "@/components/sections/insights-preview";
import { CTASection } from "@/components/sections/cta";
import { UptimeChart } from "@/components/features/charts";
import { Container, SectionHeading, Badge } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/reveal";
import { Icon } from "@/components/ui/icon";

const differentiators = [
  {
    icon: "ShieldCheck",
    title: "Accountable for the whole stack",
    desc: "One contract and one engineering lead across hardware, software, and infrastructure — no vendor finger-pointing.",
  },
  {
    icon: "Activity",
    title: "Outcomes we put in writing",
    desc: "Availability, recovery, and response objectives are contractual SLAs, reported transparently every quarter.",
  },
  {
    icon: "Lock",
    title: "Security as the foundation",
    desc: "Zero-trust, continuous control validation, and independent attestation underpin everything we deliver.",
  },
];

export default function HomePage() {
  return (
    <>
      <HomeHero />

      <section className="border-y border-white/10 bg-ink-900/40">
        <Container>
          <p className="pt-8 text-center font-mono text-[11px] uppercase tracking-[0.2em] text-slate-500">
            Trusted by enterprises in finance, healthcare, logistics & energy
          </p>
          <LogoMarquee />
        </Container>
      </section>

      <MetricsBand />
      <Pillars />

      {/* Why Axion split */}
      <section className="border-t border-white/10 py-24">
        <Container>
          <div className="grid items-center gap-14 lg:grid-cols-2">
            <div>
              <SectionHeading
                eyebrow="Why Axion"
                title="A decade of operating systems that cannot fail"
                description="We were built for the enterprises whose downtime makes headlines. That standard shapes how we engineer, secure, and operate every estate we touch."
              />
              <div className="mt-10 space-y-6">
                {differentiators.map((d) => (
                  <Reveal key={d.title}>
                    <div className="flex gap-4">
                      <span className="flex h-11 w-11 flex-none items-center justify-center rounded-xl bg-accent-500/10 text-accent-300 ring-1 ring-accent-500/20">
                        <Icon name={d.icon} className="h-5 w-5" />
                      </span>
                      <div>
                        <h3 className="text-base font-semibold text-white">
                          {d.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                          {d.desc}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>

            <Reveal delay={0.1}>
              <div className="rounded-2xl border border-white/10 bg-ink-850/60 p-7">
                <div className="flex items-center justify-between">
                  <div>
                    <Badge tone="signal">Live SLA</Badge>
                    <h3 className="mt-3 text-lg font-semibold text-white">
                      Fleet availability vs. 99.99% target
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
                  Rolling 9-month managed-estate availability · dashed line =
                  contractual floor
                </p>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <Testimonials />
      <InsightsPreview />
      <CTASection />
    </>
  );
}
