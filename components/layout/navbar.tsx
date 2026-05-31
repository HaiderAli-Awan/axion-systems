"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { navLinks, megaMenu, company } from "@/lib/data";
import { Icon } from "@/components/ui/icon";
import { Button } from "@/components/ui/primitives";
import { cn } from "@/lib/utils";

function Logo() {
  return (
    <Link href="/" className="group flex items-center gap-2.5">
      <span className="relative flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-accent-400 to-accent-600 shadow-[0_4px_20px_-4px_rgba(47,107,240,0.7)]">
        <span className="absolute inset-0 rounded-lg bg-grid-faint bg-[size:8px_8px] opacity-40" />
        <Icon name="Layers" className="relative h-5 w-5 text-white" />
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-display text-[15px] font-semibold tracking-tight text-white">
          {company.short}
          <span className="text-accent-400">.</span>
        </span>
        <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-slate-500">
          Systems
        </span>
      </span>
    </Link>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setMegaOpen(false);
  }, [pathname]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-white/10 bg-ink-950/80 backdrop-blur-xl"
          : "border-b border-transparent"
      )}
    >
      <div className="container flex h-16 items-center justify-between">
        <Logo />

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 lg:flex">
          <div
            className="relative"
            onMouseEnter={() => setMegaOpen(true)}
            onMouseLeave={() => setMegaOpen(false)}
          >
            <button
              className={cn(
                "flex items-center gap-1 rounded-full px-3.5 py-2 text-sm font-medium text-slate-300 transition-colors hover:text-white",
                megaOpen && "text-white"
              )}
            >
              Capabilities
              <Icon
                name="ChevronDown"
                className={cn(
                  "h-3.5 w-3.5 transition-transform",
                  megaOpen && "rotate-180"
                )}
              />
            </button>

            <AnimatePresence>
              {megaOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ duration: 0.18 }}
                  className="absolute left-1/2 top-full w-[680px] -translate-x-1/2 pt-3"
                >
                  <div className="grid grid-cols-2 gap-2 rounded-2xl border border-white/10 bg-ink-850/95 p-3 shadow-glow backdrop-blur-xl">
                    {megaMenu.map((group) => (
                      <div key={group.heading} className="p-2">
                        <p className="mb-2 px-2 font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">
                          {group.heading}
                        </p>
                        <div className="space-y-1">
                          {group.items.map((item) => (
                            <Link
                              key={item.href}
                              href={item.href}
                              className="group flex gap-3 rounded-xl p-2.5 transition-colors hover:bg-white/5"
                            >
                              <span className="mt-0.5 flex h-9 w-9 flex-none items-center justify-center rounded-lg bg-accent-500/10 text-accent-300 ring-1 ring-accent-500/20">
                                <Icon name={item.icon} className="h-4 w-4" />
                              </span>
                              <span>
                                <span className="block text-sm font-medium text-white">
                                  {item.label}
                                </span>
                                <span className="block text-xs leading-snug text-slate-400">
                                  {item.desc}
                                </span>
                              </span>
                            </Link>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "rounded-full px-3.5 py-2 text-sm font-medium transition-colors hover:text-white",
                pathname === link.href ? "text-white" : "text-slate-300"
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Button href="/contact" variant="ghost" size="md">
            Talk to sales
          </Button>
          <Button href="/contact" size="md" icon="ArrowRight">
            Request a Proposal
          </Button>
        </div>

        {/* Mobile toggle */}
        <button
          className="flex h-10 w-10 items-center justify-center rounded-lg text-white lg:hidden"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          <Icon name={mobileOpen ? "X" : "Menu"} className="h-5 w-5" />
        </button>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-white/10 bg-ink-950/95 backdrop-blur-xl lg:hidden"
          >
            <div className="container space-y-1 py-4">
              <p className="px-2 pb-1 pt-2 font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">
                Capabilities
              </p>
              {megaMenu.flatMap((g) => g.items).map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex items-center gap-3 rounded-xl p-2.5 hover:bg-white/5"
                >
                  <span className="flex h-9 w-9 flex-none items-center justify-center rounded-lg bg-accent-500/10 text-accent-300">
                    <Icon name={item.icon} className="h-4 w-4" />
                  </span>
                  <span className="text-sm font-medium text-white">
                    {item.label}
                  </span>
                </Link>
              ))}
              <div className="my-2 h-px bg-white/10" />
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="block rounded-xl px-2.5 py-2.5 text-sm font-medium text-slate-200 hover:bg-white/5"
                >
                  {link.label}
                </Link>
              ))}
              <div className="pt-3">
                <Button href="/contact" size="lg" icon="ArrowRight" className="w-full">
                  Request a Proposal
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
