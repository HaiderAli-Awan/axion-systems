import { Container, Button } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/reveal";
import { Icon } from "@/components/ui/icon";

export function CTASection() {
  return (
    <section className="relative py-24">
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-4xl border border-white/10 bg-gradient-to-br from-ink-800 to-ink-900 p-10 md:p-16">
            <div className="absolute inset-0 bg-grid-faint bg-[size:40px_40px] opacity-30" />
            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-accent-500/20 blur-3xl" />
            <div className="absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-signal-500/10 blur-3xl" />
            <div className="relative max-w-2xl">
              <span className="eyebrow"><span className="h-px w-6 bg-accent-400/60" />Start the conversation</span>
              <h2 className="mt-5 text-3xl font-semibold leading-tight md:text-4xl text-balance">
                Ready to engineer infrastructure your business can trust?
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-slate-400">
                Tell us about your environment, constraints, and goals. We will
                respond with a tailored proposal and a named engineering lead —
                typically within two business days.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Button href="/contact" size="lg" icon="ArrowRight">
                  Request a Proposal
                </Button>
                <Button href="/case-studies" size="lg" variant="secondary">
                  See proven outcomes
                </Button>
              </div>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-500">
                <span className="flex items-center gap-2">
                  <Icon name="CheckCircle2" className="h-4 w-4 text-signal-400" />
                  No-obligation scoping
                </span>
                <span className="flex items-center gap-2">
                  <Icon name="CheckCircle2" className="h-4 w-4 text-signal-400" />
                  NDA on request
                </span>
                <span className="flex items-center gap-2">
                  <Icon name="CheckCircle2" className="h-4 w-4 text-signal-400" />
                  Named engineering lead
                </span>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
