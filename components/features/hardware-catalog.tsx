"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { products, productCategories } from "@/lib/data";
import { Badge } from "@/components/ui/primitives";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/utils";

const catIcon: Record<string, string> = {
  Servers: "Server",
  Networking: "Network",
  Storage: "Database",
  Workstations: "Cpu",
};

export function HardwareCatalog() {
  const [active, setActive] = useState<string>("All");
  const filtered =
    active === "All"
      ? products
      : products.filter((p) => p.category === active);

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {productCategories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActive(cat)}
            className={cn(
              "rounded-full border px-4 py-2 font-mono text-[12px] uppercase tracking-wider transition-all",
              active === cat
                ? "border-accent-500 bg-accent-500/15 text-accent-200"
                : "border-white/10 text-slate-400 hover:border-white/25 hover:text-slate-200"
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      <motion.div layout className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {filtered.map((p) => (
            <motion.div
              layout
              key={p.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3 }}
              className="group flex flex-col rounded-2xl border border-white/10 bg-ink-850/60 p-6 transition-colors hover:border-accent-500/40"
            >
              <div className="flex items-start justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-500/10 text-accent-300 ring-1 ring-accent-500/20">
                  <Icon name={catIcon[p.category]} className="h-5 w-5" />
                </span>
                <Badge tone="outline">{p.category}</Badge>
              </div>
              <h3 className="mt-5 text-lg font-semibold text-white">{p.name}</h3>
              <p className="mt-1.5 text-sm text-slate-400">{p.tagline}</p>
              <p className="mt-3 font-mono text-[13px] font-medium text-signal-400">
                {p.highlight}
              </p>

              <dl className="mt-5 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-white/10 bg-white/5">
                {p.specs.map((s) => (
                  <div key={s.label} className="bg-ink-900/80 p-3">
                    <dt className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                      {s.label}
                    </dt>
                    <dd className="mt-1 text-sm font-medium text-slate-200">
                      {s.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-5 flex flex-wrap gap-2">
                {p.badges.map((b) => (
                  <Badge key={b} tone="signal">
                    {b}
                  </Badge>
                ))}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
