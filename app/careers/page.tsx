import type { Metadata } from "next";
import { PageHero } from "@/components/sections/page-hero";
import { JobBoard } from "@/components/features/job-board";
import { CTASection } from "@/components/sections/cta";
import {
  Section,
  Container,
  SectionHeading,
  Badge,
} from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/reveal";
import { Icon } from "@/components/ui/icon";
import { benefits } from "@/lib/data";

export const metadata: Metadata = {
  title: "Careers & Culture",
  description:
    "Join the engineers, architects, and operators who run mission-critical infrastructure for 120+ enterprises. Open roles, benefits, and an engineering culture built on craft.",
};

const culture = [
  {
    icon: "Gauge",
    title: "Blameless by default",
    desc: "Postmortems examine systems, not people. We learn loudly and fix the conditions that let failure happen.",
  },
  {
    icon: "Code2",
    title: "Paved roads, not gates",
    desc: "Tooling, templates, and golden paths make the secure, reliable choice the easy one — so teams move fast safely.",
  },
  {
    icon: "Users",
    title: "Senior, embedded, trusted",
    desc: "Small teams of senior people with real ownership. No layers of approval between you and the work that matters.",
  },
];

export default function CareersPage() {
  return (
    <>
      <PageHero
        eyebrow="Careers & Culture"
        title="Do the most consequential work of your career"
        description="The systems we run cannot fail — which means the people we hire are exceptional, trusted, and given real ownership. If you take pride in craft and accountability, you will feel at home here."
      >
        <div className="mt-8 flex flex-wrap gap-2">
          <Badge tone="accent">Remote & hybrid</Badge>
          <Badge tone="signal">3 continents</Badge>
          <Badge tone="outline">Follow-the-sun</Badge>
        </div>
      </PageHero>

      {/* Culture */}
      <Section>
        <Container>
          <SectionHeading
            eyebrow="How we work"
            title="An engineering culture built on craft and trust"
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {culture.map((c, i) => (
              <Reveal key={c.title} delay={i * 0.06}>
                <div className="flex h-full flex-col rounded-2xl border border-white/10 bg-ink-850/50 p-7">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-500/10 text-accent-300 ring-1 ring-accent-500/20">
                    <Icon name={c.icon} className="h-6 w-6" />
                  </span>
                  <h3 className="mt-5 text-lg font-semibold text-white">
                    {c.title}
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

      {/* Benefits */}
      <Section className="border-t border-white/10 !pt-20">
        <Container>
          <SectionHeading
            eyebrow="Benefits"
            title="Looked after, so you can do your best work"
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map((b, i) => (
              <Reveal key={b.title} delay={(i % 3) * 0.06}>
                <div className="flex h-full items-start gap-4 rounded-2xl border border-white/10 bg-ink-850/50 p-6">
                  <span className="flex h-11 w-11 flex-none items-center justify-center rounded-xl bg-signal-500/10 text-signal-400 ring-1 ring-signal-500/20">
                    <Icon name={b.icon} className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="text-base font-semibold text-white">
                      {b.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                      {b.desc}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* Open roles */}
      <Section className="border-t border-white/10 !pt-20">
        <Container>
          <SectionHeading
            eyebrow="Open roles"
            title="Where you could make an impact"
            description="Filter by team to find your fit. Don't see the exact role? We always want to hear from exceptional people."
          />
          <div className="mt-10">
            <JobBoard />
          </div>
        </Container>
      </Section>

      <CTASection />
    </>
  );
}
