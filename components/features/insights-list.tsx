"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { insights, insightTypes } from "@/lib/data";
import { Badge } from "@/components/ui/primitives";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/utils";

export function InsightsList() {
  const [active, setActive] = useState<string>("All");
  const filtered =
    active === "All" ? insights : insights.filter((p) => p.type === active);
  const [featured, ...rest] = filtered;

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {insightTypes.map((t) => (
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

      <motion.div layout className="mt-8 space-y-8">
        {featured && (
          <motion.article
            layout
            key={featured.id}
            className="group relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-ink-800 to-ink-900 p-8 md:p-10"
          >
            <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-accent-500/10 blur-3xl" />
            <div className="relative max-w-3xl">
              <div className="flex items-center gap-3">
                <Badge tone="accent">{featured.type}</Badge>
                <span className="font-mono text-[11px] text-slate-500">
                  Featured · {featured.date}
                </span>
              </div>
              <h2 className="mt-5 text-2xl font-semibold leading-snug text-white md:text-3xl">
                {featured.title}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-400">
                {featured.excerpt}
              </p>
              <div className="mt-6 flex items-center gap-4 text-sm text-slate-500">
                <span>{featured.author}</span>
                <span className="h-1 w-1 rounded-full bg-slate-600" />
                <span>{featured.readTime} read</span>
              </div>
            </div>
          </motion.article>
        )}

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {rest.map((post) => (
              <motion.article
                layout
                key={post.id}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3 }}
                className="group flex flex-col rounded-2xl border border-white/10 bg-ink-850/60 p-6 transition-colors hover:border-accent-500/40"
              >
                <div className="flex items-center justify-between">
                  <Badge tone="outline">{post.type}</Badge>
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
                <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-xs text-slate-500">
                  <span>{post.author}</span>
                  <Icon
                    name="ArrowUpRight"
                    className="h-4 w-4 text-accent-300 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}
