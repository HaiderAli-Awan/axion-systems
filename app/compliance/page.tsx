import type { Metadata } from "next";
import { PageHero } from "@/components/sections/page-hero";
import { CTASection } from "@/components/sections/cta";
import {
  Section,
  Container,
  SectionHeading,
  Badge,
  Button,
} from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/reveal";
import { Icon } from "@/components/ui/icon";
import { certifications, slaTiers, securityPractices } from "@/lib/data";

export const metadata: Metadata = {
  title: "Compliance & Security",
  description:
    "SOC 2 Type II, ISO 27001, ISO 22301, GDPR, PCI DSS, and HIPAA alignment — plus contractual SLA tiers and the security practices that protect 8.4PB of enterprise data.",
};

const statusTone: Record<string, "accent" | "signal" | "outline"> = {
  Certified: "signal",
  Attested: "accent",
  Aligned: "outline",
};

export default function CompliancePage() {
  return (
    <>
      <PageHero
        eyebrow="Compliance & Security"
        title="Built to satisfy your auditors, not just reassure your team"
        description="The largest enterprises trust Axion with regulated workloads because our controls are independently verified, our SLAs are contractual, and our security posture is continuously validated — never assumed."
      >
        <div className="mt-8 flex flex-wrap gap-2">
          <Badge tone="signal">SOC 2 Type II</Badge>
          <Badge tone="accent">ISO 27001</Badge>
          <Badge tone="outline">GDPR · HIPAA · PCI DSS</Badge>
        </div>
      </PageHero>

      {/* Certifications */}
      <Section>
        <Container>
          <SectionHeading
            eyebrow="Attestations"
            title="Independently audited, renewed annually"
            description="Each framework below is backed by current documentation, available to qualified prospects under NDA."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {certifications.map((c, i) => (
              <Reveal key={c.code} delay={(i % 3) * 0.06}>
                <div className="flex h-full flex-col rounded-2xl border border-white/10 bg-ink-850/50 p-6">
                  <div className="flex items-center justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-500/10 text-accent-300 ring-1 ring-accent-500/20">
                      <Icon name="ShieldCheck" className="h-6 w-6" />
                    </span>
                    <Badge tone={statusTone[c.status]}>{c.status}</Badge>
                  </div>
                  <h3 className="mt-5 text-base font-semibold text-white">
                    {c.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {c.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* SLA tiers */}
      <Section className="border-t border-white/10">
        <Container>
          <SectionHeading
            eyebrow="Service-level agreements"
            title="Guarantees in the contract, not the brochure"
            description="Every managed engagement is governed by one of three SLA tiers, with availability, response, and recovery objectives written in."
          />

          <Reveal>
            <div className="mt-12 overflow-hidden rounded-2xl border border-white/10">
              {/* header row */}
              <div className="grid grid-cols-2 gap-px bg-white/5 md:grid-cols-5">
                <div className="bg-ink-900 p-4 font-mono text-[11px] uppercase tracking-wider text-slate-500 md:col-span-1">
                  Commitment
                </div>
                {slaTiers.map((t) => (
                  <div
                    key={t.name}
                    className={`bg-ink-900 p-4 text-center ${
                      t.featured ? "relative" : ""
                    }`}
                  >
                    {t.featured ? (
                      <span className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2">
                        <Badge tone="accent">Most popular</Badge>
                      </span>
                    ) : null}
                    <p className="text-sm font-semibold text-white">{t.name}</p>
                  </div>
                ))}
              </div>

              {/* rows */}
              {[
                { label: "Availability", key: "availability" as const },
                { label: "Response time", key: "response" as const },
                { label: "Support coverage", key: "support" as const },
                { label: "Recovery objective", key: "recovery" as const },
              ].map((row, ri) => (
                <div
                  key={row.key}
                  className="grid grid-cols-2 gap-px bg-white/5 md:grid-cols-5"
                >
                  <div className="bg-ink-950/60 p-4 text-sm font-medium text-slate-300">
                    {row.label}
                  </div>
                  {slaTiers.map((t) => (
                    <div
                      key={t.name + row.key}
                      className={`p-4 text-center font-mono text-sm ${
                        t.featured
                          ? "bg-accent-500/[0.07] text-signal-400"
                          : "bg-ink-950/60 text-white"
                      }`}
                    >
                      {t[row.key]}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </Reveal>
        </Container>
      </Section>

      {/* Security practices */}
      <Section className="border-t border-white/10">
        <Container>
          <div className="grid gap-14 lg:grid-cols-2 lg:items-center">
            <Reveal>
              <div>
                <SectionHeading
                  eyebrow="Defense in depth"
                  title="The practices behind the posture"
                  description="Security is engineered into every layer and validated continuously — these are the controls that protect 8.4PB of enterprise data."
                />
                <Button href="/contact" className="mt-8" icon="ArrowRight">
                  Request our control matrix
                </Button>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="grid gap-3 sm:grid-cols-2">
                {securityPractices.map((p) => (
                  <div
                    key={p}
                    className="flex items-start gap-3 rounded-xl border border-white/10 bg-ink-850/50 p-4 text-sm text-slate-300"
                  >
                    <Icon
                      name="Lock"
                      className="mt-0.5 h-4 w-4 flex-none text-signal-400"
                    />
                    <span>{p}</span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          {/* Data handling statement */}
          <Reveal>
            <div className="mt-12 rounded-2xl border border-white/10 bg-gradient-to-br from-ink-800 to-ink-900 p-8">
              <div className="flex flex-wrap items-start justify-between gap-6">
                <div className="max-w-2xl">
                  <h3 className="text-lg font-semibold text-white">
                    Data privacy &amp; residency
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-400">
                    We process personal data in line with GDPR and UK GDPR,
                    offer signed Data Processing Agreements, and support regional
                    data-residency requirements across our Austin, London, and
                    Singapore operations. Sub-processors are disclosed and
                    contractually bound to equivalent controls.
                  </p>
                </div>
                <div className="flex flex-col gap-2">
                  <Badge tone="signal">DPA available</Badge>
                  <Badge tone="outline">Sub-processor list</Badge>
                  <Badge tone="outline">Regional residency</Badge>
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </Section>

      <CTASection />
    </>
  );
}
