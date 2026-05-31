import Link from "next/link";
import { insights } from "@/lib/data";
import { Container, SectionHeading, Badge, Button } from "@/components/ui/primitives";
import { Icon } from "@/components/ui/icon";
import { Reveal } from "@/components/ui/reveal";

export function InsightsPreview() {
  const featured = insights.slice(0, 3);
  return (
    <section className="border-t border-white/10 py-24">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Latest insights"
            title="Research and reference architectures from our practice"
          />
          <Button href="/insights" variant="secondary" icon="ArrowRight">
            View all resources
          </Button>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {featured.map((post, i) => (
            <Reveal key={post.id} delay={i * 0.08}>
              <Link
                href="/insights"
                className="group flex h-full flex-col rounded-2xl border border-white/10 bg-ink-850/60 p-6 transition-colors hover:border-accent-500/40"
              >
                <div className="flex items-center justify-between">
                  <Badge tone="accent">{post.type}</Badge>
                  <span className="font-mono text-[11px] text-slate-500">
                    {post.readTime}
                  </span>
                </div>
                <h3 className="mt-5 flex-1 text-lg font-semibold leading-snug text-white">
                  {post.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-400 line-clamp-3">
                  {post.excerpt}
                </p>
                <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                  <span className="text-xs text-slate-500">{post.date}</span>
                  <Icon
                    name="ArrowUpRight"
                    className="h-4 w-4 text-accent-300 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
