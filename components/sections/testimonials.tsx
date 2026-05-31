import { testimonials } from "@/lib/data";
import { Container, SectionHeading } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/reveal";
import { Icon } from "@/components/ui/icon";

export function Testimonials() {
  return (
    <section className="py-24">
      <Container>
        <SectionHeading
          eyebrow="In their words"
          title="Trusted across a decade of partnership"
        />
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {testimonials.map((t, i) => (
            <Reveal key={t.company} delay={i * 0.08}>
              <figure className="card-grad flex h-full flex-col rounded-2xl border border-white/10 p-8">
                <Icon name="Quote" className="h-8 w-8 text-accent-500/40" />
                <blockquote className="mt-5 flex-1 text-lg leading-relaxed text-slate-200">
                  {t.quote}
                </blockquote>
                <figcaption className="mt-6 border-t border-white/10 pt-5">
                  <p className="text-sm font-semibold text-white">{t.name}</p>
                  <p className="text-sm text-slate-500">{t.company}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
