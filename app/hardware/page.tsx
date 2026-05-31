import type { Metadata } from "next";
import { PageHero } from "@/components/sections/page-hero";
import { HardwareCatalog } from "@/components/features/hardware-catalog";
import { CTASection } from "@/components/sections/cta";
import { Section, Container, Badge } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/reveal";
import { Icon } from "@/components/ui/icon";

export const metadata: Metadata = {
  title: "Enterprise Hardware Solutions",
  description:
    "Purpose-built servers, networking fabric, storage, and engineered workstations — specified, integrated, and lifecycle-managed for production workloads.",
};

const assurances = [
  {
    icon: "FileCheck2",
    title: "Specified, not shipped",
    desc: "Every configuration is sized to your workload, validated in our integration lab, and burned-in before it reaches your floor.",
  },
  {
    icon: "LifeBuoy",
    title: "Lifecycle managed",
    desc: "Spares pools, firmware governance, and predictive replacement keep the fleet healthy for its full service life.",
  },
  {
    icon: "ShieldCheck",
    title: "Supply-chain attested",
    desc: "Component provenance and tamper-evidence for organizations that must trust every part in the rack.",
  },
];

export default function HardwarePage() {
  return (
    <>
      <PageHero
        eyebrow="Enterprise Hardware"
        title="Compute, storage, and networking engineered for production"
        description="From dense virtualization hosts to accelerated AI clusters and deterministic switching fabric — hardware specified for your workload and managed across its full lifecycle."
      >
        <div className="mt-8 flex flex-wrap gap-2">
          <Badge tone="accent">NEBS-3 options</Badge>
          <Badge tone="signal">Liquid-ready</Badge>
          <Badge tone="outline">FIPS 140-3</Badge>
          <Badge tone="outline">ISV-certified</Badge>
        </div>
      </PageHero>

      <Section>
        <Container>
          <div className="grid gap-6 md:grid-cols-3">
            {assurances.map((a, i) => (
              <Reveal key={a.title} delay={i * 0.06}>
                <div className="flex h-full flex-col rounded-2xl border border-white/10 bg-ink-850/50 p-6">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-500/10 text-accent-300 ring-1 ring-accent-500/20">
                    <Icon name={a.icon} className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 text-base font-semibold text-white">
                    {a.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {a.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <HardwareCatalog />
      <CTASection />
    </>
  );
}
