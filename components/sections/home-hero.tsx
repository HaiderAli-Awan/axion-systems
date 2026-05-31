"use client";

import { motion } from "framer-motion";
import { Container, Button } from "@/components/ui/primitives";
import { Icon } from "@/components/ui/icon";
import { company } from "@/lib/data";

const statusRows = [
  { label: "us-east-1 · core ledger", status: "operational", val: "99.999%" },
  { label: "eu-west-2 · managed estate", status: "operational", val: "99.997%" },
  { label: "ap-southeast · DR replica", status: "operational", val: "synced" },
  { label: "global SOC · threat feed", status: "operational", val: "<7min MTTD" },
];

export function HomeHero() {
  return (
    <section className="relative overflow-hidden pt-32 pb-20 md:pt-40 md:pb-28">
      <div className="absolute inset-0 -z-10 bg-radial-fade" />
      <div className="absolute inset-0 -z-10 bg-grid-faint bg-[size:54px_54px] opacity-50 [mask-image:radial-gradient(ellipse_70%_55%_at_50%_0%,black,transparent)]" />
      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
          {/* Copy */}
          <div>
            <motion.span
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-slate-300"
            >
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-signal-400 opacity-75" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-signal-400" />
              </span>
              {company.years} years of enterprise trust
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08 }}
              className="mt-6 text-4xl font-semibold leading-[1.04] tracking-tightest md:text-5xl lg:text-[3.6rem] text-balance"
            >
              Mission-critical infrastructure,{" "}
              <span className="bg-gradient-to-r from-accent-300 to-signal-400 bg-clip-text text-transparent">
                engineered for trust.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16 }}
              className="mt-6 max-w-xl text-lg leading-relaxed text-slate-400"
            >
              For over a decade, {company.name} has delivered enterprise
              hardware, software services, and critical infrastructure to the
              corporations that cannot afford to fail.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24 }}
              className="mt-9 flex flex-wrap gap-4"
            >
              <Button href="/contact" size="lg" icon="ArrowRight">
                Request a Proposal
              </Button>
              <Button href="/case-studies" size="lg" variant="secondary">
                Explore case studies
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.36 }}
              className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-slate-500"
            >
              <span className="flex items-center gap-2">
                <Icon name="ShieldCheck" className="h-4 w-4 text-accent-400" />
                SOC 2 Type II · ISO 27001
              </span>
              <span className="flex items-center gap-2">
                <Icon name="Activity" className="h-4 w-4 text-accent-400" />
                99.99% contractual uptime
              </span>
            </motion.div>
          </div>

          {/* Telemetry panel */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="relative"
          >
            <div className="absolute -inset-4 -z-10 rounded-[2rem] bg-accent-500/10 blur-2xl" />
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-ink-850/80 shadow-glow backdrop-blur-xl">
              <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-signal-400/70" />
                </div>
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-slate-500">
                  axion · live estate
                </span>
              </div>
              <div className="divide-y divide-white/5 p-2">
                {statusRows.map((row, i) => (
                  <motion.div
                    key={row.label}
                    initial={{ opacity: 0, x: 12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + i * 0.12, duration: 0.4 }}
                    className="flex items-center justify-between px-3 py-3.5"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-2 w-2 items-center justify-center">
                        <span className="h-2 w-2 animate-pulseline rounded-full bg-signal-400 shadow-[0_0_8px_rgba(52,224,212,0.8)]" />
                      </span>
                      <span className="font-mono text-[13px] text-slate-300">
                        {row.label}
                      </span>
                    </div>
                    <span className="font-mono text-[13px] font-medium text-signal-400">
                      {row.val}
                    </span>
                  </motion.div>
                ))}
              </div>
              <div className="border-t border-white/10 bg-ink-900/50 px-5 py-3">
                <div className="flex items-center justify-between font-mono text-[11px] text-slate-500">
                  <span>all systems operational</span>
                  <span className="flex items-center gap-1.5 text-signal-400">
                    <Icon name="CheckCircle2" className="h-3.5 w-3.5" />
                    verified
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
