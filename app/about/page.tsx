import type { Metadata } from "next";
import { PageHero } from "@/components/sections/page-hero";
import { MetricsBand } from "@/components/sections/metrics-band";
import { CTASection } from "@/components/sections/cta";
import {
  Section,
  Container,
  SectionHeading,
  Badge,
} from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/reveal";
import { Icon } from "@/components/ui/icon";
import {
  company,
  values,
  timeline,
  leadership,
  certifications,
} from "@/lib/data";

export const metadata: Metadata = {
  title: "About Us · Our Legacy",
  description:
    "A decade engineering mission-critical hardware, software, and infrastructure for the world's most demanding enterprises — our story, values, leadership, and certifications.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Legacy"
        title={`${company.years} years engineering systems that cannot fail`}
        description="Axion Systems was founded on a simple conviction: the enterprises whose downtime makes headlines deserve a partner who is accountable for the whole stack. A decade later, that conviction still governs every decision we make."
      />

      <MetricsBand />

      {/* Mission / story */}
      <Section className="border-t border-white/10">
        <Container>
          <div className="grid gap-14 lg:grid-cols-2 lg:items-center">
            <Reveal>
              <div>
                <SectionHeading
                  eyebrow="Why we exist"
                  title="Accountable for the whole stack — by design"
                />
                <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-400">
                  <p>
                    When we started in 2014, enterprises were forced to stitch
                    together hardware vendors, software shops, and managed
                    providers — then own the seams between them. When something
                    failed at 3am, the finger-pointing began.
                  </p>
                  <p>
                    Axion was built to remove those seams. We specify and
                    integrate the hardware, engineer and migrate the software,
                    and operate the infrastructure — under one contract, with one
                    accountable engineering lead. No hand-offs, no blame.
                  </p>
                  <p>
                    A decade on, most of our earliest clients are still with us.
                    That continuity is the clearest proof we know that the model
                    works.
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="grid gap-6 sm:grid-cols-2">
                {values.map((v) => (
                  <div
                    key={v.title}
                    className="rounded-2xl border border-white/10 bg-ink-850/50 p-6"
                  >
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-500/10 text-accent-300 ring-1 ring-accent-500/20">
                      <Icon name={v.icon} className="h-5 w-5" />
                    </span>
                    <h3 className="mt-4 text-base font-semibold text-white">
                      {v.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">
                      {v.desc}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* Timeline */}
      <Section className="border-t border-white/10">
        <Container>
          <SectionHeading
            eyebrow="The journey"
            title="A decade, measured in trust earned"
            align="center"
            className="mx-auto"
          />
          <div className="relative mx-auto mt-14 max-w-3xl">
            <div className="absolute left-[15px] top-2 bottom-2 w-px bg-gradient-to-b from-accent-500/40 via-white/10 to-transparent md:left-1/2" />
            <div className="space-y-10">
              {timeline.map((t, i) => (
                <Reveal key={t.year} delay={(i % 2) * 0.05}>
                  <div
                    className={`relative flex gap-6 md:w-1/2 ${
                      i % 2 === 1
                        ? "md:ml-auto md:flex-row md:pl-10"
                        : "md:flex-row-reverse md:pr-10 md:text-right"
                    }`}
                  >
                    <span className="absolute left-0 top-1.5 flex h-8 w-8 flex-none items-center justify-center rounded-full border border-accent-500/40 bg-ink-900 md:left-auto md:right-[-26px] md:translate-x-1/2">
                      <span className="h-2 w-2 rounded-full bg-accent-400" />
                    </span>
                    <div className="ml-12 md:ml-0">
                      <span className="font-mono text-sm font-medium text-accent-300">
                        {t.year}
                      </span>
                      <h3 className="mt-1 text-lg font-semibold text-white">
                        {t.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                        {t.desc}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      {/* Leadership */}
      <Section className="border-t border-white/10">
        <Container>
          <SectionHeading
            eyebrow="Leadership"
            title="Operators who have run systems at scale"
            description="Our leadership team has built and operated mission-critical infrastructure for global banks, health networks, and national-grid operators."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {leadership.map((l, i) => (
              <Reveal key={l.name} delay={(i % 4) * 0.05}>
                <div className="flex h-full flex-col rounded-2xl border border-white/10 bg-ink-850/50 p-6">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-accent-500/30 to-signal-500/20 font-display text-lg font-semibold text-white ring-1 ring-white/10">
                    {l.initials}
                  </span>
                  <h3 className="mt-5 text-base font-semibold text-white">
                    {l.name}
                  </h3>
                  <p className="mt-0.5 font-mono text-[11px] uppercase tracking-wider text-accent-300">
                    {l.role}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-400">
                    {l.bio}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* Certifications */}
      <Section className="border-t border-white/10 !pt-20">
        <Container>
          <SectionHeading
            eyebrow="Independently verified"
            title="Certifications & attestations"
            description="Our commitments are validated by independent auditors — not asserted in a brochure."
          />
          <div className="mt-10 flex flex-wrap gap-3">
            {certifications.map((c, i) => (
              <Reveal key={c.code} delay={(i % 3) * 0.05}>
                <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-ink-850/50 px-4 py-3">
                  <Icon name="FileCheck2" className="h-5 w-5 text-signal-400" />
                  <div>
                    <p className="text-sm font-semibold text-white">{c.name}</p>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                      {c.status}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <p className="mt-6 text-sm text-slate-400">
            Full reports and a detailed control matrix are available under NDA on
            our{" "}
            <a href="/compliance" className="text-accent-300 hover:underline">
              Compliance &amp; Security
            </a>{" "}
            page.
          </p>
        </Container>
      </Section>

      <CTASection />
    </>
  );
}
