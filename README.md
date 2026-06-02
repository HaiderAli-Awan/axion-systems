# Axion Systems — Enterprise Website
live demo : [axion-systems-fawn.vercel.app/](https://axion-systems-fawn.vercel.app/)
A premium, production-ready **10-page B2B enterprise website** for a fictional
technology company delivering hardware, software services, and critical
infrastructure to major corporations. Built to deploy to **Vercel** with zero
configuration.

> **Axion Systems** — *Enterprise infrastructure, engineered for trust.*

---

## Tech stack

| Layer        | Choice                                              |
| ------------ | --------------------------------------------------- |
| Framework    | **Next.js 14** (App Router) + TypeScript            |
| Styling      | **Tailwind CSS** v3.4 (custom dark enterprise theme)|
| Icons        | **lucide-react**                                    |
| Animation    | **Framer Motion** (scroll reveals, layout, drawer)  |
| Charts       | **Recharts** (uptime, incidents, ROI)               |
| Fonts        | Sora · IBM Plex Sans · IBM Plex Mono                |

The data layer in `lib/data.ts` is a single typed mock "backend" that every
page reads from — simulating dynamic content (catalog, case studies, jobs,
insights, SLAs, etc.) without an external database.

---

## The 10 pages

| Route             | Page                          | Highlights                                            |
| ----------------- | ----------------------------- | ----------------------------------------------------- |
| `/`               | Home                          | Hero, live telemetry panel, metrics, pillars, charts  |
| `/about`          | About / Our Legacy            | Story, values, 10-year timeline, leadership, certs    |
| `/hardware`       | Enterprise Hardware           | **Filterable catalog** with spec sheets               |
| `/services`       | Software & Managed Services   | Capabilities, animated stats, **ROI chart**, process  |
| `/infrastructure` | Critical Infrastructure       | Capabilities, **uptime + incident charts**            |
| `/case-studies`   | Case Studies / Portfolio      | **Filterable grid**, Challenge → Solution → Impact    |
| `/insights`       | Resources & Insights          | **Filterable** whitepapers, articles, research        |
| `/careers`        | Careers / Culture             | Culture, benefits, **filterable job board**           |
| `/compliance`     | Compliance & Security         | Certifications, **SLA tier table**, security practices|
| `/contact`        | Contact & RFP                 | **Multi-step RFP form** with validation + file upload |

Global: multi-tier navbar with a hover **mega-menu**, mobile drawer, and a
comprehensive corporate footer with legal links.

---

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
```

Build for production:

```bash
npm run build
npm start
```

---

## Deploy to Vercel

1. Push this folder to a Git repository.
2. Import it in Vercel — the framework preset (**Next.js**) is detected
   automatically.
3. Click **Deploy**. No environment variables are required.

All routes are statically prerendered, so the site is fast and cheap to host.

---

## Project structure

```
axion/
├── app/                      # App Router pages + root layout
│   ├── layout.tsx            # Navbar + Footer + fonts + metadata
│   ├── globals.css           # Design tokens & base styles
│   ├── page.tsx              # Home
│   ├── about/ … contact/     # The other 9 routes
├── components/
│   ├── ui/                   # Primitives, Icon map, Reveal, CountUp
│   ├── layout/               # Navbar (mega-menu), Footer
│   ├── sections/             # Reusable page sections (hero, CTA, etc.)
│   └── features/             # Interactive: catalog, grid, charts, RFP form, job board
├── lib/
│   ├── data.ts               # Single source of truth (mock backend)
│   └── utils.ts              # cn() class helper
└── tailwind.config.ts        # Custom theme (ink / accent / signal palettes)
```

---

## Notes

- **Forms & filters** are powered by React state — submissions are simulated
  client-side (the RFP form returns a generated reference code) so the site is
  fully interactive with no backend to provision.
- **Fonts** load via `<link>` tags so the project builds in any environment;
  on Vercel, Next.js additionally inlines them at build time.
- All content is **bespoke** — no lorem ipsum.
- Everything is fictional and for demonstration purposes.
