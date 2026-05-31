import { partners } from "@/lib/data";

export function LogoMarquee() {
  const row = [...partners, ...partners];
  return (
    <div className="relative overflow-hidden py-10">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-ink-950 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-ink-950 to-transparent" />
      <div className="flex w-max animate-marquee items-center gap-12">
        {row.map((name, i) => (
          <span
            key={`${name}-${i}`}
            className="whitespace-nowrap font-mono text-sm font-medium uppercase tracking-[0.15em] text-slate-500 transition-colors hover:text-slate-300"
          >
            {name}
          </span>
        ))}
      </div>
    </div>
  );
}
