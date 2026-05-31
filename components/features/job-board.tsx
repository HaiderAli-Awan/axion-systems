"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { jobs, jobTeams } from "@/lib/data";
import { Badge, Button } from "@/components/ui/primitives";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/utils";

export function JobBoard() {
  const [active, setActive] = useState<string>("All");
  const filtered =
    active === "All" ? jobs : jobs.filter((j) => j.team === active);

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {jobTeams.map((t) => (
          <button
            key={t}
            onClick={() => setActive(t)}
            className={cn(
              "rounded-full border px-4 py-2 font-mono text-[12px] uppercase tracking-wider transition-all",
              active === t
                ? "border-accent-500 bg-accent-500/15 text-accent-200"
                : "border-white/10 text-slate-400 hover:border-white/25 hover:text-slate-200"
            )}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="mt-8 overflow-hidden rounded-2xl border border-white/10">
        <AnimatePresence initial={false}>
          {filtered.map((job, i) => (
            <motion.div
              layout
              key={job.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className={cn(
                "group flex flex-col gap-4 bg-ink-850/40 p-6 transition-colors hover:bg-ink-800/60 md:flex-row md:items-center md:justify-between",
                i !== 0 && "border-t border-white/10"
              )}
            >
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <Badge tone="accent">{job.team}</Badge>
                  <Badge tone="outline">{job.level}</Badge>
                </div>
                <h3 className="mt-3 text-lg font-semibold text-white">
                  {job.title}
                </h3>
                <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm text-slate-400">
                  <span className="flex items-center gap-1.5">
                    <Icon name="MapPin" className="h-3.5 w-3.5" />
                    {job.location}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Icon name="Clock" className="h-3.5 w-3.5" />
                    {job.type}
                  </span>
                </div>
              </div>
              <Button href="/contact" variant="secondary" icon="ArrowRight">
                Apply
              </Button>
            </motion.div>
          ))}
        </AnimatePresence>
        {filtered.length === 0 && (
          <p className="p-8 text-center text-sm text-slate-500">
            No open roles in this team right now — check back soon.
          </p>
        )}
      </div>
    </div>
  );
}
