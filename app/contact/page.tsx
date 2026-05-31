import type { Metadata } from "next";
import { PageHero } from "@/components/sections/page-hero";
import { RFPForm } from "@/components/features/rfp-form";
import { Section, Container } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/reveal";
import { Icon } from "@/components/ui/icon";
import { company } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact & Request a Proposal",
  description:
    "Start a tailored scoping conversation with Axion Systems. Submit an RFP, select required services, and receive a proposal with a named engineering lead — typically within two business days.",
};

const contactCards = [
  {
    icon: "Mail",
    label: "Enterprise enquiries",
    value: company.email,
    href: `mailto:${company.email}`,
  },
  {
    icon: "Phone",
    label: "Direct line",
    value: company.phone,
    href: `tel:${company.phone.replace(/[^+\d]/g, "")}`,
  },
  {
    icon: "MapPin",
    label: "Global presence",
    value: company.hq,
  },
];

const expectations = [
  "A response from a named engineering lead, not a generic inbox",
  "A no-obligation scoping call to pressure-test the requirement",
  "A tailored proposal with indicative timeline and commercials",
  "An NDA in place before any sensitive detail is exchanged",
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Request a Proposal"
        title="Tell us what cannot fail. We will engineer around it."
        description="Share your environment, constraints, and objectives. The more detail you provide, the sharper our initial proposal — and you will always speak to engineers, never a call center."
      />

      <Section>
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
            {/* Left: contact details + expectations */}
            <div>
              <Reveal>
                <h2 className="text-xl font-semibold text-white">
                  Reach the enterprise team directly
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-400">
                  Prefer to talk first? Use any channel below — or complete the
                  request form and we will come to you.
                </p>
              </Reveal>

              <div className="mt-8 space-y-3">
                {contactCards.map((c, i) => {
                  const inner = (
                    <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-ink-850/50 p-4 transition-colors hover:border-accent-500/30">
                      <span className="flex h-11 w-11 flex-none items-center justify-center rounded-xl bg-accent-500/10 text-accent-300 ring-1 ring-accent-500/20">
                        <Icon name={c.icon} className="h-5 w-5" />
                      </span>
                      <div>
                        <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
                          {c.label}
                        </p>
                        <p className="mt-0.5 text-sm font-medium text-white">
                          {c.value}
                        </p>
                      </div>
                    </div>
                  );
                  return (
                    <Reveal key={c.label} delay={i * 0.06}>
                      {c.href ? (
                        <a href={c.href} className="block">
                          {inner}
                        </a>
                      ) : (
                        inner
                      )}
                    </Reveal>
                  );
                })}
              </div>

              <Reveal delay={0.1}>
                <div className="mt-8 rounded-2xl border border-white/10 bg-gradient-to-br from-ink-800 to-ink-900 p-6">
                  <h3 className="text-sm font-semibold text-white">
                    What to expect
                  </h3>
                  <ul className="mt-4 space-y-3">
                    {expectations.map((e) => (
                      <li
                        key={e}
                        className="flex items-start gap-3 text-sm text-slate-300"
                      >
                        <Icon
                          name="CheckCircle2"
                          className="mt-0.5 h-4 w-4 flex-none text-signal-400"
                        />
                        <span>{e}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>

            {/* Right: multi-step RFP form */}
            <Reveal delay={0.08}>
              <RFPForm />
            </Reveal>
          </div>
        </Container>
      </Section>
    </>
  );
}
