"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BookOpen, ChevronDown, Download, GraduationCap, Menu, Sparkles, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CtaButton } from "@/components/ui/cta-button";
import { navItems, programMenuItems } from "@/constants/site";
import { cn } from "@/lib/utils";

const menuVariants = {
  hidden: { opacity: 0, y: 10, scale: 0.98 },
  visible: { opacity: 1, y: 0, scale: 1 },
  exit: { opacity: 0, y: 8, scale: 0.98 }
};

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [programsOpen, setProgramsOpen] = useState(false);
  const programsTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const scrolledNow = window.scrollY > 18;
      if (scrolledNow !== scrolled) {
        setScrolled(scrolledNow);
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [scrolled]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  const handleProgramsEnter = useCallback(() => {
    if (programsTimeout.current) clearTimeout(programsTimeout.current);
    setProgramsOpen(true);
  }, []);

  const handleProgramsLeave = useCallback(() => {
    programsTimeout.current = setTimeout(() => setProgramsOpen(false), 150);
  }, []);

  useEffect(() => {
    return () => {
      if (programsTimeout.current) clearTimeout(programsTimeout.current);
    };
  }, []);

  return (
    <header
      ref={navRef}
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-[var(--ease-premium)]",
        scrolled
          ? "border-b border-border/80 bg-white/88 shadow-[0_18px_60px_-42px_rgb(6_26_51_/_0.72)] backdrop-blur-xl"
          : "bg-transparent"
      )}
    >
      <nav className="container-premium flex h-16 items-center justify-between gap-4 sm:h-20 sm:gap-5" aria-label="Primary navigation">
        <a href="/" className="focus-ring group flex shrink-0 items-center gap-2 rounded-full sm:gap-3" aria-label="Astra Institute home">
          <span className="relative grid size-9 place-items-center overflow-hidden rounded-[1rem] bg-primary text-white shadow-[var(--shadow-soft)] sm:size-11 sm:rounded-2xl">
            <span className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgb(13_127_232_/_0.55),transparent_55%)]" aria-hidden />
            <GraduationCap className="relative size-4 transition duration-300 group-hover:scale-105 sm:size-5" aria-hidden />
          </span>
          <span className="leading-none">
            <span className="block font-display text-sm font-extrabold tracking-normal text-primary sm:text-base">Astra Institute</span>
            <span className="mt-0.5 block text-[0.6rem] font-extrabold uppercase tracking-[0.12em] text-muted-foreground sm:mt-1 sm:text-[0.68rem]">
              Admissions 2026
            </span>
          </span>
        </a>

        <div className="hidden flex-1 items-center justify-center lg:flex">
          <div className="flex items-center gap-1 rounded-full border border-border/70 bg-white/56 p-1 shadow-[var(--shadow-quiet)] backdrop-blur-xl">
            {navItems.map((item) => {
              if (item.label === "Programs") {
                return (
                  <div
                    key={item.href}
                    className="relative"
                    onMouseEnter={handleProgramsEnter}
                    onMouseLeave={handleProgramsLeave}
                  >
                    <button
                      className="focus-ring flex items-center gap-1 rounded-full px-3 py-2 text-sm font-extrabold text-primary/78 transition hover:bg-secondary hover:text-primary"
                      aria-expanded={programsOpen}
                      aria-haspopup="menu"
                      onFocus={handleProgramsEnter}
                      onBlur={(e) => {
                        if (!e.currentTarget.contains(e.relatedTarget)) {
                          handleProgramsLeave();
                        }
                      }}
                    >
                      Programs <ChevronDown className={cn("size-4 transition", programsOpen && "rotate-180")} aria-hidden />
                    </button>
                    <AnimatePresence>
                      {programsOpen ? (
                        <motion.div
                          variants={menuVariants}
                          initial="hidden"
                          animate="visible"
                          exit="exit"
                          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                          className="absolute left-1/2 top-12 w-[520px] -translate-x-1/2 rounded-[1.5rem] border border-border bg-white p-3 shadow-[var(--shadow-lift)]"
                          role="menu"
                        >
                          <div className="rounded-[1.1rem] bg-primary p-4 text-white">
                            <p className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.12em] text-white/72">
                              <Sparkles className="size-3.5" aria-hidden /> Outcome-led programs
                            </p>
                            <p className="mt-2 font-display text-xl font-extrabold">Explore by career direction, not just degree name.</p>
                          </div>
                          <div className="mt-2 grid gap-1">
                            {programMenuItems.map((program) => (
                              <a
                                key={program.title}
                                href={program.href}
                                role="menuitem"
                                className="focus-ring flex gap-3 rounded-[1rem] p-3 transition hover:bg-secondary"
                              >
                                <span className="grid size-10 shrink-0 place-items-center rounded-2xl bg-[rgb(13_127_232_/_0.12)] text-accent">
                                  <BookOpen className="size-4" aria-hidden />
                                </span>
                                <span>
                                  <span className="block text-sm font-extrabold text-primary">{program.title}</span>
                                  <span className="mt-1 block text-xs font-semibold leading-5 text-muted-foreground">{program.description}</span>
                                </span>
                              </a>
                            ))}
                          </div>
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
                  </div>
                );
              }

              return (
                <a
                  key={item.href}
                  href={item.href}
                  className="focus-ring rounded-full px-3 py-2 text-sm font-extrabold text-primary/78 transition hover:bg-secondary hover:text-primary"
                >
                  {item.label}
                </a>
              );
            })}
          </div>
        </div>

        <div className="hidden shrink-0 items-center gap-3 md:flex">
          <Button asChild variant="secondary" size="sm">
            <a href="#apply" onClick={() => document.dispatchEvent(new CustomEvent("open-brochure"))}>
              <Download aria-hidden /> Brochure
            </a>
          </Button>
          <CtaButton asChild variant="accent" size="sm" showArrow={false}>
            <a href="#apply">Apply Now</a>
          </CtaButton>
        </div>

        <button
          className="focus-ring grid size-9 place-items-center rounded-full border border-border bg-white text-primary shadow-[var(--shadow-quiet)] sm:size-11 sm:shadow-[var(--shadow-soft)] lg:hidden"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMobileOpen((value) => !value)}
        >
          {mobileOpen ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
        </button>
      </nav>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 top-16 z-40 bg-primary/18 px-3 pb-3 backdrop-blur-md sm:top-20 lg:hidden"
            aria-label="Mobile navigation menu"
          >
            <motion.div
              initial={{ y: -14, opacity: 0, scale: 0.98 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: -10, opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto flex max-h-[calc(100svh-6rem)] max-w-xl flex-col overflow-auto rounded-[1.5rem] border border-border bg-white p-3 shadow-[var(--shadow-lift)]"
            >
              <div className="rounded-[1.15rem] bg-primary p-5 text-white">
                <p className="text-xs font-extrabold uppercase tracking-[0.12em] text-white/62">Admissions desk</p>
                <p className="mt-2 font-display text-2xl font-extrabold">Find your best-fit program with clear guidance.</p>
              </div>

              <div className="mt-3 grid gap-1">
                {navItems.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="focus-ring flex min-h-12 items-center justify-between rounded-[1rem] px-4 py-3 text-base font-extrabold text-primary transition hover:bg-secondary"
                  >
                    {item.label}
                    {item.label === "Programs" ? <ChevronDown className="size-4 -rotate-90 text-accent" aria-hidden /> : null}
                  </a>
                ))}
              </div>

              <div className="mt-4 grid gap-2 sm:grid-cols-2">
                <Button asChild variant="secondary" size="lg">
                  <a href="#apply" onClick={() => { setMobileOpen(false); document.dispatchEvent(new CustomEvent("open-brochure")); }}>
                    <Download aria-hidden /> Brochure
                  </a>
                </Button>
                <CtaButton asChild variant="accent" size="lg" showArrow={false}>
                  <a href="#apply" onClick={() => setMobileOpen(false)}>Apply Now</a>
                </CtaButton>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
