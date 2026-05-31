import Link from "next/link";
import { company, certifications } from "@/lib/data";
import { Icon } from "@/components/ui/icon";

const footerCols = [
  {
    heading: "Capabilities",
    links: [
      { label: "Enterprise Hardware", href: "/hardware" },
      { label: "Software & Managed Services", href: "/services" },
      { label: "Critical Infrastructure", href: "/infrastructure" },
      { label: "Compliance & Security", href: "/compliance" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About / Our Legacy", href: "/about" },
      { label: "Case Studies", href: "/case-studies" },
      { label: "Resources & Insights", href: "/insights" },
      { label: "Careers", href: "/careers" },
    ],
  },
  {
    heading: "Get in touch",
    links: [
      { label: "Request a Proposal", href: "/contact" },
      { label: "Talk to sales", href: "/contact" },
      { label: company.email, href: `mailto:${company.email}` },
      { label: company.phone, href: `tel:${company.phone}` },
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-ink-900">
      <div className="container py-16">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-accent-400 to-accent-600">
                <Icon name="Layers" className="h-5 w-5 text-white" />
              </span>
              <span className="font-display text-lg font-semibold text-white">
                {company.short}
                <span className="text-accent-400">.</span>
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-400">
              {company.tagline} Delivering mission-critical systems to global
              enterprises since {company.founded}.
            </p>
            <div className="mt-5 flex items-center gap-2 text-xs text-slate-500">
              <Icon name="MapPin" className="h-3.5 w-3.5" />
              {company.hq}
            </div>
          </div>

          {footerCols.map((col) => (
            <div key={col.heading}>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">
                {col.heading}
              </p>
              <ul className="mt-4 space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-slate-400 transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Certifications strip */}
        <div className="mt-12 flex flex-wrap items-center gap-3 border-t border-white/10 pt-8">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">
            Independently attested
          </span>
          {certifications.slice(0, 5).map((c) => (
            <span
              key={c.code}
              className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-slate-300"
            >
              {c.code}
            </span>
          ))}
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-500 md:flex-row md:items-center">
          <p>
            © {new Date().getFullYear()} {company.name}, Inc. All rights
            reserved.
          </p>
          <div className="flex flex-wrap gap-5">
            <Link href="/compliance" className="hover:text-slate-300">
              Privacy
            </Link>
            <Link href="/compliance" className="hover:text-slate-300">
              Terms
            </Link>
            <Link href="/compliance" className="hover:text-slate-300">
              Data Processing
            </Link>
            <Link href="/compliance" className="hover:text-slate-300">
              SLA
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
