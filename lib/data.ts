/* =========================================================================
   AXION SYSTEMS — central content / mock data layer
   Single source of truth for all pages. Simulates a backend.
   ========================================================================= */

export const company = {
  name: "Axion Systems",
  short: "Axion",
  founded: 2014,
  years: new Date().getFullYear() - 2014,
  tagline: "Enterprise infrastructure, engineered for trust.",
  description:
    "Axion Systems designs, deploys, and operates mission-critical hardware, software, and infrastructure for the world's most demanding enterprises.",
  hq: "Austin, TX · London · Singapore",
  email: "enterprise@axionsystems.com",
  phone: "+1 (512) 555-0142",
};

export type NavLink = { label: string; href: string };

export const navLinks: NavLink[] = [
  { label: "About", href: "/about" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Insights", href: "/insights" },
  { label: "Compliance", href: "/compliance" },
  { label: "Careers", href: "/careers" },
];

export type MegaItem = {
  label: string;
  href: string;
  desc: string;
  icon: string; // lucide icon name
};

export const megaMenu: { heading: string; items: MegaItem[] }[] = [
  {
    heading: "Capabilities",
    items: [
      {
        label: "Enterprise Hardware",
        href: "/hardware",
        desc: "Servers, networking fabric & engineered workstations.",
        icon: "Server",
      },
      {
        label: "Software & Managed Services",
        href: "/services",
        desc: "Custom builds, cloud migration & 24/7 operations.",
        icon: "CloudCog",
      },
      {
        label: "Critical Infrastructure",
        href: "/infrastructure",
        desc: "Data centers, DR, security & high availability.",
        icon: "ShieldCheck",
      },
    ],
  },
  {
    heading: "Proof",
    items: [
      {
        label: "Case Studies",
        href: "/case-studies",
        desc: "Quantified outcomes for Fortune 500 clients.",
        icon: "BarChart3",
      },
      {
        label: "Compliance & Security",
        href: "/compliance",
        desc: "SOC 2 Type II, ISO 27001, GDPR & SLAs.",
        icon: "FileCheck2",
      },
      {
        label: "Resources & Insights",
        href: "/insights",
        desc: "Whitepapers, reference architectures & research.",
        icon: "BookOpen",
      },
    ],
  },
];

export const metrics = [
  { value: "99.99%", label: "Contractual uptime", sub: "Across managed estates" },
  { value: "120+", label: "Enterprise clients", sub: "In 14 countries" },
  { value: "8.4PB", label: "Data under management", sub: "Encrypted at rest" },
  { value: "<7min", label: "Mean time to detect", sub: "SOC threat response" },
];

export const partners = [
  "MERIDIAN BANK",
  "VOLTA HEALTH",
  "NORTHWIND LOGISTICS",
  "ATLAS AEROSPACE",
  "CIRRUS TELECOM",
  "HELIX PHARMA",
  "QUANTUM RETAIL",
  "ORION ENERGY",
  "VERTEX CAPITAL",
  "STRATA INSURANCE",
];

export type Pillar = {
  slug: string;
  icon: string;
  title: string;
  summary: string;
  href: string;
  points: string[];
};

export const pillars: Pillar[] = [
  {
    slug: "hardware",
    icon: "Server",
    title: "Enterprise Hardware",
    summary:
      "Purpose-built compute, storage, and networking — specified, integrated, and lifecycle-managed for production workloads.",
    href: "/hardware",
    points: [
      "Tier-1 rack & blade servers",
      "Deterministic networking fabric",
      "Engineered workstations & edge nodes",
    ],
  },
  {
    slug: "services",
    icon: "CloudCog",
    title: "Software & Managed Services",
    summary:
      "From custom platform engineering to full cloud migration and round-the-clock managed operations.",
    href: "/services",
    points: [
      "Custom software & platform builds",
      "Cloud migration & FinOps",
      "24/7 managed IT operations",
    ],
  },
  {
    slug: "infrastructure",
    icon: "ShieldCheck",
    title: "Critical Infrastructure",
    summary:
      "Data center design, disaster recovery, and defense-grade security for systems that cannot fail.",
    href: "/infrastructure",
    points: [
      "Data center build & colocation",
      "Disaster recovery & continuity",
      "Zero-trust security frameworks",
    ],
  },
];

/* ---------------------------- Hardware catalog ---------------------------- */

export type Product = {
  id: string;
  name: string;
  category: "Servers" | "Networking" | "Storage" | "Workstations";
  tagline: string;
  highlight: string;
  specs: { label: string; value: string }[];
  badges: string[];
};

export const products: Product[] = [
  {
    id: "ax-r9",
    name: "Axion R9 Rack Server",
    category: "Servers",
    tagline: "Dual-socket compute for dense virtualization.",
    highlight: "Up to 128 cores · 8TB DDR5",
    specs: [
      { label: "Sockets", value: "2× 64-core" },
      { label: "Memory", value: "8TB DDR5 ECC" },
      { label: "Form factor", value: "2U" },
      { label: "Power", value: "Dual 2400W Ti" },
    ],
    badges: ["NEBS-3", "Redundant PSU"],
  },
  {
    id: "ax-bl4",
    name: "Axion BL4 Blade",
    category: "Servers",
    tagline: "High-density blade for hyperscale racks.",
    highlight: "16 blades per 7U chassis",
    specs: [
      { label: "Density", value: "16 nodes / 7U" },
      { label: "Fabric", value: "400GbE" },
      { label: "Cooling", value: "Direct liquid" },
      { label: "Mgmt", value: "Out-of-band BMC" },
    ],
    badges: ["Liquid-ready", "OCP"],
  },
  {
    id: "ax-gx",
    name: "Axion GX GPU Node",
    category: "Servers",
    tagline: "Accelerated compute for AI & simulation.",
    highlight: "8× accelerators · NVLink mesh",
    specs: [
      { label: "Accelerators", value: "8× SXM" },
      { label: "Interconnect", value: "900GB/s mesh" },
      { label: "Memory", value: "640GB HBM3" },
      { label: "TDP", value: "10.2kW" },
    ],
    badges: ["AI-optimized", "Liquid-ready"],
  },
  {
    id: "ax-sw48",
    name: "Axion FabricSwitch 48",
    category: "Networking",
    tagline: "Line-rate top-of-rack switching.",
    highlight: "48× 100GbE · 12.8Tbps",
    specs: [
      { label: "Ports", value: "48× 100GbE" },
      { label: "Throughput", value: "12.8 Tbps" },
      { label: "Latency", value: "<450ns" },
      { label: "OS", value: "Open NOS" },
    ],
    badges: ["Cut-through", "EVPN-VXLAN"],
  },
  {
    id: "ax-edge",
    name: "Axion EdgeGate",
    category: "Networking",
    tagline: "Secure SD-WAN edge appliance.",
    highlight: "Hardware crypto offload",
    specs: [
      { label: "WAN", value: "Dual 25GbE" },
      { label: "Crypto", value: "AES-256 offload" },
      { label: "Tunnels", value: "20k IPsec" },
      { label: "Mgmt", value: "Zero-touch" },
    ],
    badges: ["FIPS 140-3", "SD-WAN"],
  },
  {
    id: "ax-vault",
    name: "Axion Vault Array",
    category: "Storage",
    tagline: "All-flash array with inline encryption.",
    highlight: "1.2PB usable · 6-nines durability",
    specs: [
      { label: "Capacity", value: "1.2PB usable" },
      { label: "Media", value: "NVMe TLC" },
      { label: "Durability", value: "99.9999%" },
      { label: "Encryption", value: "Inline AES" },
    ],
    badges: ["Immutable snaps", "Air-gap ready"],
  },
  {
    id: "ax-archive",
    name: "Axion ColdArchive",
    category: "Storage",
    tagline: "Compliance-grade long-term retention.",
    highlight: "WORM · 30-year retention",
    specs: [
      { label: "Model", value: "Object + tape" },
      { label: "Retention", value: "WORM 30yr" },
      { label: "Cost", value: "$0.9/TB/mo" },
      { label: "Audit", value: "Chain-of-custody" },
    ],
    badges: ["WORM", "SEC 17a-4"],
  },
  {
    id: "ax-ws",
    name: "Axion Forge Workstation",
    category: "Workstations",
    tagline: "Engineered desktop for technical teams.",
    highlight: "Validated for CAD/CAE & quant",
    specs: [
      { label: "CPU", value: "32-core" },
      { label: "GPU", value: "Dual pro-grade" },
      { label: "Memory", value: "512GB ECC" },
      { label: "Warranty", value: "5yr on-site" },
    ],
    badges: ["ISV-certified", "vPro"],
  },
];

export const productCategories = [
  "All",
  "Servers",
  "Networking",
  "Storage",
  "Workstations",
] as const;

/* ----------------------------- Services ---------------------------------- */

export type Service = {
  icon: string;
  title: string;
  desc: string;
  bullets: string[];
};

export const services: Service[] = [
  {
    icon: "Code2",
    title: "Custom Software Engineering",
    desc: "Platform, data, and application engineering delivered by senior, embedded teams.",
    bullets: [
      "Domain-driven platform architecture",
      "Event-driven & microservice systems",
      "Secure SDLC with paved-road CI/CD",
    ],
  },
  {
    icon: "Cloud",
    title: "Cloud Migration & Modernization",
    desc: "Assessment-led migrations across AWS, Azure, and GCP with measurable cost control.",
    bullets: [
      "6R migration assessment & wave plan",
      "Landing zones & infrastructure-as-code",
      "FinOps governance & rate optimization",
    ],
  },
  {
    icon: "Compass",
    title: "Technology Consulting",
    desc: "Strategic advisory on architecture, resilience, and enterprise technology roadmaps.",
    bullets: [
      "Enterprise architecture reviews",
      "Resilience & capacity strategy",
      "Build-vs-buy & vendor selection",
    ],
  },
  {
    icon: "Headset",
    title: "24/7 Managed IT Operations",
    desc: "A follow-the-sun NOC and service desk operating your estate against strict SLAs.",
    bullets: [
      "L1–L3 monitoring & incident response",
      "Patch, backup & change management",
      "Quarterly service reviews & reporting",
    ],
  },
];

export const serviceStats = [
  { label: "Avg. migration cost reduction", value: 38, suffix: "%" },
  { label: "Incidents auto-remediated", value: 71, suffix: "%" },
  { label: "First-response SLA met", value: 99, suffix: ".6%" },
];

/* --------------------------- Infrastructure ------------------------------- */

export type InfraCapability = {
  icon: string;
  title: string;
  desc: string;
  spec: string;
};

export const infraCapabilities: InfraCapability[] = [
  {
    icon: "Building2",
    title: "Data Center Build & Colocation",
    desc: "Tier III & IV facility design, deployment, and managed colocation with concurrent maintainability.",
    spec: "Tier III/IV · N+1 to 2N",
  },
  {
    icon: "LifeBuoy",
    title: "Disaster Recovery & Continuity",
    desc: "Multi-region recovery topologies with tested runbooks and contractual recovery objectives.",
    spec: "RPO <5min · RTO <15min",
  },
  {
    icon: "ShieldCheck",
    title: "Cybersecurity Frameworks",
    desc: "Zero-trust architecture, managed detection & response, and continuous control validation.",
    spec: "Zero-trust · 24/7 MDR",
  },
  {
    icon: "Network",
    title: "High-Availability Architecture",
    desc: "Active-active topologies engineered to eliminate single points of failure at every layer.",
    spec: "99.99% availability",
  },
];

export const uptimeData = [
  { month: "Jan", uptime: 99.992, target: 99.99 },
  { month: "Feb", uptime: 99.997, target: 99.99 },
  { month: "Mar", uptime: 99.995, target: 99.99 },
  { month: "Apr", uptime: 99.999, target: 99.99 },
  { month: "May", uptime: 99.994, target: 99.99 },
  { month: "Jun", uptime: 99.998, target: 99.99 },
  { month: "Jul", uptime: 99.996, target: 99.99 },
  { month: "Aug", uptime: 99.999, target: 99.99 },
  { month: "Sep", uptime: 99.997, target: 99.99 },
];

export const incidentData = [
  { quarter: "Q1", detected: 42, contained: 42, breaches: 0 },
  { quarter: "Q2", detected: 38, contained: 38, breaches: 0 },
  { quarter: "Q3", detected: 51, contained: 51, breaches: 0 },
  { quarter: "Q4", detected: 33, contained: 33, breaches: 0 },
];

/* ----------------------------- Case studies ------------------------------ */

export type CaseStudy = {
  id: string;
  client: string;
  sector: "Finance" | "Healthcare" | "Logistics" | "Telecom" | "Energy";
  pillar: "Hardware" | "Services" | "Infrastructure";
  title: string;
  challenge: string;
  solution: string;
  impact: { value: string; label: string }[];
};

export const caseStudies: CaseStudy[] = [
  {
    id: "meridian-core",
    client: "Meridian Bank",
    sector: "Finance",
    pillar: "Infrastructure",
    title: "Active-active core banking across two regions",
    challenge:
      "A tier-1 retail bank faced regulatory pressure to eliminate single-region risk for its core ledger while sustaining sub-second transaction latency for 14M customers.",
    solution:
      "Axion engineered an active-active topology spanning two Tier IV data centers, with synchronous replication, automated failover runbooks, and quarterly chaos testing of the full recovery path.",
    impact: [
      { value: "0", label: "Unplanned outages in 24 months" },
      { value: "11min", label: "Verified recovery time objective" },
      { value: "14M", label: "Customers served on the platform" },
    ],
  },
  {
    id: "volta-cloud",
    client: "Volta Health",
    sector: "Healthcare",
    pillar: "Services",
    title: "HIPAA-aligned cloud migration of 240 applications",
    challenge:
      "A national health network needed to exit two aging data centers and modernize a 240-application estate without disrupting clinical operations or breaching patient-data controls.",
    solution:
      "We ran a 6R assessment, built compliant landing zones with infrastructure-as-code, and executed an 11-wave migration with zero-downtime cutovers and embedded FinOps governance.",
    impact: [
      { value: "240", label: "Applications migrated" },
      { value: "41%", label: "Reduction in run-rate cost" },
      { value: "0", label: "Compliance findings post-audit" },
    ],
  },
  {
    id: "northwind-fabric",
    client: "Northwind Logistics",
    sector: "Logistics",
    pillar: "Hardware",
    title: "Deterministic network fabric for 90 distribution hubs",
    challenge:
      "Peak-season scanning workloads were saturating legacy switching, causing intermittent packet loss that stalled conveyor automation across 90 hubs.",
    solution:
      "Axion specified and deployed a line-rate 100GbE leaf-spine fabric with EVPN-VXLAN, hardware telemetry, and a centralized config-as-code control plane.",
    impact: [
      { value: "12.8Tbps", label: "Per-rack throughput delivered" },
      { value: "99.99%", label: "Fabric availability sustained" },
      { value: "63%", label: "Drop in scan-line stalls" },
    ],
  },
  {
    id: "cirrus-soc",
    client: "Cirrus Telecom",
    sector: "Telecom",
    pillar: "Infrastructure",
    title: "Zero-trust overhaul and managed detection & response",
    challenge:
      "A regional carrier carried flat network trust and lacked 24/7 detection coverage, leaving lateral-movement risk across subscriber and billing systems.",
    solution:
      "We implemented identity-based microsegmentation, deployed an MDR pipeline with automated containment, and stood up a follow-the-sun SOC with strict response SLAs.",
    impact: [
      { value: "<7min", label: "Mean time to detect" },
      { value: "71%", label: "Incidents auto-contained" },
      { value: "0", label: "Material breaches since go-live" },
    ],
  },
  {
    id: "helix-hpc",
    client: "Helix Pharma",
    sector: "Healthcare",
    pillar: "Hardware",
    title: "Accelerated compute cluster for molecular simulation",
    challenge:
      "Drug-discovery teams were queueing days for simulation capacity, slowing the research pipeline and inflating cloud-burst spend.",
    solution:
      "Axion delivered a liquid-cooled GPU cluster with a high-bandwidth interconnect, validated scheduling, and a hybrid burst policy to public cloud for overflow.",
    impact: [
      { value: "9.4×", label: "Simulation throughput gain" },
      { value: "57%", label: "Lower cost per simulation" },
      { value: "640GB", label: "HBM per accelerated node" },
    ],
  },
  {
    id: "orion-dr",
    client: "Orion Energy",
    sector: "Energy",
    pillar: "Infrastructure",
    title: "Continuity program for grid-control systems",
    challenge:
      "An energy operator needed audited continuity for SCADA and grid-control workloads under tightening critical-infrastructure regulation.",
    solution:
      "We built isolated recovery environments, codified and tested runbooks quarterly, and instrumented continuous control validation mapped to regulatory frameworks.",
    impact: [
      { value: "4hr", label: "Full failover exercise time" },
      { value: "100%", label: "Audit controls passed" },
      { value: "2N", label: "Redundancy at every tier" },
    ],
  },
];

export const caseFilters = [
  "All",
  "Hardware",
  "Services",
  "Infrastructure",
] as const;

/* ------------------------------- Insights -------------------------------- */

export type Insight = {
  id: string;
  type: "Whitepaper" | "Article" | "Reference Architecture" | "Research";
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  author: string;
};

export const insights: Insight[] = [
  {
    id: "zero-trust-blueprint",
    type: "Whitepaper",
    title: "A pragmatic zero-trust blueprint for regulated enterprises",
    excerpt:
      "A phased model for moving from perimeter trust to identity-based segmentation without halting the business — with control mappings to SOC 2 and ISO 27001.",
    date: "May 2026",
    readTime: "18 min",
    author: "Dr. Lena Okafor",
  },
  {
    id: "active-active-patterns",
    type: "Reference Architecture",
    title: "Active-active patterns for sub-second financial workloads",
    excerpt:
      "Topologies, replication trade-offs, and failover automation for institutions that cannot tolerate a single-region failure mode.",
    date: "Apr 2026",
    readTime: "22 min",
    author: "Marcus Bauer",
  },
  {
    id: "finops-cloud-spend",
    type: "Article",
    title: "Why most cloud migrations overspend — and how to fix it",
    excerpt:
      "The governance gaps that quietly inflate cloud bills, and a FinOps operating model that has cut client run-rate by an average of 38%.",
    date: "Apr 2026",
    readTime: "9 min",
    author: "Priya Nair",
  },
  {
    id: "liquid-cooling-roi",
    type: "Research",
    title: "The economics of direct liquid cooling at rack density",
    excerpt:
      "Measured PUE, thermal headroom, and total-cost outcomes from production liquid-cooled GPU deployments across three facilities.",
    date: "Mar 2026",
    readTime: "14 min",
    author: "Sofia Rossi",
  },
  {
    id: "dr-testing-discipline",
    type: "Article",
    title: "Your DR plan is a hypothesis until you test it",
    excerpt:
      "A discipline for turning disaster-recovery documents into verified, audited capability through scheduled chaos exercises.",
    date: "Feb 2026",
    readTime: "7 min",
    author: "James Whitfield",
  },
  {
    id: "supply-chain-security",
    type: "Whitepaper",
    title: "Hardware supply-chain integrity for critical systems",
    excerpt:
      "Provenance, attestation, and tamper-evidence practices for organizations that must trust every component in the rack.",
    date: "Jan 2026",
    readTime: "16 min",
    author: "Dr. Lena Okafor",
  },
];

export const insightTypes = [
  "All",
  "Whitepaper",
  "Article",
  "Reference Architecture",
  "Research",
] as const;

/* -------------------------------- Careers -------------------------------- */

export type Job = {
  id: string;
  title: string;
  team: "Engineering" | "Infrastructure" | "Security" | "Operations" | "Client";
  location: string;
  type: "Full-time" | "Contract";
  level: "Senior" | "Lead" | "Principal" | "Mid";
};

export const jobs: Job[] = [
  {
    id: "sre-lead",
    title: "Site Reliability Engineering Lead",
    team: "Infrastructure",
    location: "Austin, TX · Hybrid",
    type: "Full-time",
    level: "Lead",
  },
  {
    id: "platform-eng",
    title: "Senior Platform Engineer",
    team: "Engineering",
    location: "Remote (US)",
    type: "Full-time",
    level: "Senior",
  },
  {
    id: "security-arch",
    title: "Principal Security Architect",
    team: "Security",
    location: "London, UK · Hybrid",
    type: "Full-time",
    level: "Principal",
  },
  {
    id: "soc-analyst",
    title: "SOC Analyst (Tier 2)",
    team: "Security",
    location: "Singapore",
    type: "Full-time",
    level: "Mid",
  },
  {
    id: "cloud-consultant",
    title: "Senior Cloud Migration Consultant",
    team: "Engineering",
    location: "Remote (EU)",
    type: "Full-time",
    level: "Senior",
  },
  {
    id: "noc-engineer",
    title: "NOC Engineer (Follow-the-sun)",
    team: "Operations",
    location: "Austin, TX",
    type: "Full-time",
    level: "Mid",
  },
  {
    id: "client-director",
    title: "Enterprise Client Director",
    team: "Client",
    location: "New York, NY · Hybrid",
    type: "Full-time",
    level: "Lead",
  },
  {
    id: "dc-tech",
    title: "Data Center Field Technician",
    team: "Infrastructure",
    location: "Dallas, TX",
    type: "Contract",
    level: "Mid",
  },
];

export const jobTeams = [
  "All",
  "Engineering",
  "Infrastructure",
  "Security",
  "Operations",
  "Client",
] as const;

export const benefits = [
  {
    icon: "HeartPulse",
    title: "Premium health & family",
    desc: "Fully covered medical, dental, and vision for you and dependents, plus generous parental leave.",
  },
  {
    icon: "GraduationCap",
    title: "Continuous learning",
    desc: "A $5,000 annual development budget, certifications, and dedicated time for deep work.",
  },
  {
    icon: "Globe2",
    title: "Flexible & global",
    desc: "Hybrid and remote roles across three continents with a follow-the-sun culture.",
  },
  {
    icon: "PiggyBank",
    title: "Equity & retirement",
    desc: "Meaningful equity, 6% retirement match, and transparent, banded compensation.",
  },
  {
    icon: "Plane",
    title: "Real rest",
    desc: "Minimum 25 days PTO, a company-wide winter recharge week, and sabbaticals at five years.",
  },
  {
    icon: "Users",
    title: "Engineering culture",
    desc: "Blameless postmortems, paved-road tooling, and a genuine commitment to craft.",
  },
];

/* ----------------------------- Leadership -------------------------------- */

export type Leader = {
  name: string;
  role: string;
  bio: string;
  initials: string;
};

export const leadership: Leader[] = [
  {
    name: "Helena Vasquez",
    role: "Chief Executive Officer",
    bio: "Founded Axion in 2014 after leading infrastructure for a global payments network. Three-time enterprise operator.",
    initials: "HV",
  },
  {
    name: "Marcus Bauer",
    role: "Chief Technology Officer",
    bio: "Distributed-systems architect focused on resilience. Holds nine patents in high-availability replication.",
    initials: "MB",
  },
  {
    name: "Dr. Lena Okafor",
    role: "Chief Information Security Officer",
    bio: "Former national-grid security lead. Drives Axion's zero-trust and supply-chain integrity practice.",
    initials: "LO",
  },
  {
    name: "James Whitfield",
    role: "VP, Managed Operations",
    bio: "Runs the global NOC and follow-the-sun service org against contractual SLAs for 120+ enterprises.",
    initials: "JW",
  },
];

export const values = [
  {
    icon: "ShieldCheck",
    title: "Trust is the product",
    desc: "Every decision is measured against whether it earns and protects the trust of the enterprises that depend on us.",
  },
  {
    icon: "Gauge",
    title: "Engineer for failure",
    desc: "We assume things break. Resilience, testing, and honest postmortems are built into how we operate.",
  },
  {
    icon: "LineChart",
    title: "Quantify everything",
    desc: "We commit to measurable outcomes and report against them — no vanity metrics, no hand-waving.",
  },
  {
    icon: "Handshake",
    title: "Decade-long partnerships",
    desc: "We optimize for the relationship over a decade, not the deal this quarter. Most clients have stayed since year one.",
  },
];

export const timeline = [
  {
    year: "2014",
    title: "Founded in Austin",
    desc: "Axion starts as a four-person infrastructure engineering team serving regional financial institutions.",
  },
  {
    year: "2017",
    title: "First Tier IV data center",
    desc: "Commissioned our first owned Tier IV facility and crossed 25 enterprise clients.",
  },
  {
    year: "2019",
    title: "SOC 2 Type II & ISO 27001",
    desc: "Achieved our first independent attestations, formalizing the compliance practice.",
  },
  {
    year: "2021",
    title: "Global operations",
    desc: "Opened London and Singapore hubs, enabling a true follow-the-sun managed-operations model.",
  },
  {
    year: "2023",
    title: "Accelerated compute practice",
    desc: "Launched liquid-cooled GPU infrastructure for AI and simulation workloads.",
  },
  {
    year: "2026",
    title: "120+ enterprises, 8.4PB managed",
    desc: "A decade in, operating mission-critical estates across 14 countries with zero material breaches.",
  },
];

/* ---------------------------- Compliance --------------------------------- */

export type Certification = {
  code: string;
  name: string;
  desc: string;
  status: "Certified" | "Attested" | "Aligned";
};

export const certifications: Certification[] = [
  {
    code: "SOC 2",
    name: "SOC 2 Type II",
    desc: "Independently audited controls for security, availability, and confidentiality — renewed annually.",
    status: "Attested",
  },
  {
    code: "ISO 27001",
    name: "ISO/IEC 27001:2022",
    desc: "Certified information security management system covering all Axion operations and facilities.",
    status: "Certified",
  },
  {
    code: "ISO 22301",
    name: "ISO 22301",
    desc: "Certified business continuity management aligned to our disaster-recovery commitments.",
    status: "Certified",
  },
  {
    code: "GDPR",
    name: "GDPR & UK GDPR",
    desc: "Data-processing practices aligned to EU and UK data-protection regulation, with DPAs available.",
    status: "Aligned",
  },
  {
    code: "PCI DSS",
    name: "PCI DSS Level 1",
    desc: "Validated for handling cardholder-data environments for our financial-services clients.",
    status: "Certified",
  },
  {
    code: "HIPAA",
    name: "HIPAA / HITECH",
    desc: "Administrative, physical, and technical safeguards aligned for protected health information.",
    status: "Aligned",
  },
];

export const slaTiers = [
  {
    name: "Standard",
    availability: "99.9%",
    response: "1 hour",
    support: "Business hours",
    recovery: "RTO 4h",
  },
  {
    name: "Enterprise",
    availability: "99.99%",
    response: "15 min",
    support: "24/7 follow-the-sun",
    recovery: "RTO 15m",
    featured: true,
  },
  {
    name: "Mission-Critical",
    availability: "99.999%",
    response: "5 min",
    support: "24/7 dedicated pod",
    recovery: "RTO <5m",
  },
];

export const securityPractices = [
  "Identity-based zero-trust segmentation",
  "Encryption in transit and at rest (AES-256)",
  "24/7 managed detection & response",
  "Quarterly third-party penetration testing",
  "Immutable, air-gapped backups",
  "Hardware supply-chain attestation",
  "Continuous control validation",
  "Annual disaster-recovery exercises",
];

/* --------------------------- Testimonials -------------------------------- */

export const testimonials = [
  {
    quote:
      "Axion has run our core platform for eight years without a single material incident. They behave like an extension of our own engineering org.",
    name: "CTO",
    company: "Tier-1 Retail Bank",
  },
  {
    quote:
      "The migration came in under budget and ahead of schedule, with zero compliance findings. That simply does not happen at our scale.",
    name: "VP Infrastructure",
    company: "National Health Network",
  },
];

/* ------------------------------- RFP form -------------------------------- */

export const rfpServices = [
  "Enterprise Hardware",
  "Custom Software Engineering",
  "Cloud Migration",
  "Managed IT Operations",
  "Data Center / Colocation",
  "Disaster Recovery",
  "Cybersecurity / Zero-Trust",
  "Technology Consulting",
];

export const rfpBudgets = [
  "Under $250K",
  "$250K – $1M",
  "$1M – $5M",
  "$5M+",
  "To be scoped",
];

export const rfpTimelines = [
  "Immediate (<1 month)",
  "This quarter",
  "Next 2 quarters",
  "Strategic / exploratory",
];
