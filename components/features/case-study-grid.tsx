"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { caseStudies, caseFilters } from "@/lib/data";
import { Badge } from "@/components/ui/primitives";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/utils";

export function CaseStudyGrid() {
  const [active, setActive] = useState<string>("All");
  const [open, setOpen] = useState<string | null>(null);
  const filtered =
    active === "All"
      ? caseStudies
      : caseStudies.filter((c) => c.pillar === active);

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {caseFilters.map((f) => (
          <button
            key={f}
            onClick={() => setActive(f)}
            className={cn(
              "rounded-full border px-4 py-2 font-mono text-[12px] uppercase tracking-wider transition-all",
              active === f
                ? "border-accent-500 bg-accent-500/15 text-accent-200"
                : "border-white/10 text-slate-400 hover:border-white/25 hover:text-slate-200"
            )}
          >
            {f}
          </button>
        ))}
      </div>

      <motion.div layout className="mt-8 grid gap-5 lg:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {filtered.map((c) => {
            const isOpen = open === c.id;
            return (
              <motion.article
                layout
                key={c.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.3 }}
                className="flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-ink-850/60"
              >
                <div className="p-7">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <Badge tone="accent">{c.pillar}</Badge>
                      <Badge tone="outline">{c.sector}</Badge>
                    </div>
                    <span className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
                      {c.client}
                    </span>
                  </div>
                  <h3 className="mt-5 text-xl font-semibold leading-snug text-white">
                    {c.title}
                  </h3>

                  <div className="mt-6 grid grid-cols-3 gap-3">
                    {c.impact.map((m) => (
                      <div
                        key={m.label}
                        className="rounded-xl border border-white/10 bg-white/[0.02] p-3 text-center"
                      >
                        <p className="font-mono text-2xl font-medium text-signal-400">
                          {m.value}
                        </p>
                        <p className="mt-1 text-[11px] leading-tight text-slate-500">
                          {m.label}
                        </p>
                      </div>
                    ))}
                  </div>

                  <button
                    onClick={() => setOpen(isOpen ? null : c.id)}
                    className="mt-6 inline-flex items-center gap-1.5 font-mono text-[12px] uppercase tracking-wider text-accent-300 hover:text-accent-200"
                  >
                    {isOpen ? "Hide details" : "Read the full story"}
                    <Icon
                      name="ChevronDown"
                      className={cn(
                        "h-4 w-4 transition-transform",
                        isOpen && "rotate-180"
                      )}
                    />
                  </button>
                </div>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden border-t border-white/10 bg-ink-900/50"
                    >
                      <div className="space-y-5 p-7">
                        {[
                          { k: "Challenge", v: c.challenge, icon: "Zap" },
                          { k: "Solution", v: c.solution, icon: "Layers" },
                        ].map((b) => (
                          <div key={b.k}>
                            <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-accent-300">
                              <Icon name={b.icon} className="h-3.5 w-3.5" />
                              {b.k}
                            </p>
                            <p className="mt-2 text-sm leading-relaxed text-slate-300">
                              {b.v}
                            </p>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.article>
            );
          })}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
