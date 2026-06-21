"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, PhoneCall, Send, X } from "lucide-react";
import { cn } from "@/lib/utils";

type CtaAction = {
  label: string;
  icon: typeof Send;
  href?: string;
  onClick?: () => void;
  variant: "accent" | "primary" | "whatsapp";
};

const desktopActions: CtaAction[] = [
  { label: "Apply Now", icon: Send, href: "#apply", variant: "accent" },
  { label: "WhatsApp", icon: MessageCircle, href: "https://wa.me/919000000000", variant: "whatsapp" },
  { label: "Callback", icon: PhoneCall, onClick: () => document.dispatchEvent(new CustomEvent("open-callback")), variant: "primary" },
];

const mobileActions: CtaAction[] = [
  { label: "Apply", icon: Send, href: "#apply", variant: "accent" },
  { label: "WhatsApp", icon: MessageCircle, href: "https://wa.me/919000000000", variant: "whatsapp" },
  { label: "Callback", icon: PhoneCall, onClick: () => document.dispatchEvent(new CustomEvent("open-callback")), variant: "primary" },
];

const variantStyles: Record<string, string> = {
  accent: "bg-accent text-white shadow-[0_16px_38px_-20px_rgb(13_127_232_/_0.9)] hover:bg-[#076fca]",
  primary: "bg-primary text-white hover:bg-navy-900",
  whatsapp: "bg-[#25D366] text-white shadow-[0_16px_38px_-20px_rgb(37_211_102_/_0.6)] hover:bg-[#20bd5a]",
};

function MobileStickyBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-white/20 bg-[rgb(6_26_51_/_0.96)] p-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] shadow-[0_-18px_50px_-35px_rgb(6_26_51_/_0.8)] backdrop-blur-2xl md:hidden">
      <div className="grid grid-cols-3 gap-2">
        {mobileActions.map((action, i) => {
          const Icon = action.icon;
          const Comp = action.href ? "a" : "button";
          const compProps = action.href ? { href: action.href } : { onClick: action.onClick, type: "button" as const };
          return (
            <motion.div
              key={action.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <Comp
                {...compProps}
                className={cn(
                  "group relative flex h-12 items-center justify-center gap-2 overflow-hidden rounded-full text-xs font-extrabold transition-all duration-300 active:scale-95",
                  variantStyles[action.variant],
                  action.variant === "accent" && "shadow-lg",
                )}
              >
                {action.variant === "accent" && (
                  <span
                    className="absolute inset-y-0 -left-1/3 w-1/3 skew-x-[-18deg] bg-white/20 transition-transform duration-700 group-hover:translate-x-[200%]"
                    aria-hidden
                  />
                )}
                <Icon className="size-4" aria-hidden />
                {action.label}
              </Comp>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

function DesktopFloatingCta() {
  const [visible, setVisible] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const scrollThrottle = useRef<number | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (scrollThrottle.current !== null) return;
      scrollThrottle.current = window.requestAnimationFrame(() => {
        const hero = document.getElementById("hero");
        if (hero) {
          setVisible(window.scrollY > hero.offsetHeight * 0.7);
        }
        scrollThrottle.current = null;
      });
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (scrollThrottle.current !== null) window.cancelAnimationFrame(scrollThrottle.current);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 80 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="fixed right-6 top-1/3 z-50 hidden flex-col gap-3 md:flex"
        >
          {expanded ? (
            <div className="flex flex-col gap-2.5">
              {desktopActions.map((action) => {
                const Icon = action.icon;
                const Comp = action.href ? "a" : "button";
                const compProps = action.href ? { href: action.href } : { onClick: action.onClick, type: "button" as const };
                return (
                  <motion.div
                    key={action.label}
                    initial={{ opacity: 0, x: 40 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 40 }}
                    transition={{ ease: [0.22, 1, 0.36, 1] }}
                  >
                    <Comp
                      {...compProps}
                      className={cn(
                        "group relative flex h-[52px] items-center gap-3 overflow-hidden rounded-full pl-4 pr-6 text-sm font-extrabold tracking-tight text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl active:scale-95",
                        variantStyles[action.variant],
                      )}
                    >
                      {action.variant === "accent" && (
                        <span
                          className="absolute inset-y-0 -left-1/3 w-1/3 skew-x-[-18deg] bg-white/20 transition-transform duration-700 group-hover:translate-x-[200%]"
                          aria-hidden
                        />
                      )}
                      <Icon className="size-[18px]" aria-hidden />
                      <span>{action.label}</span>
                    </Comp>
                  </motion.div>
                );
              })}
              <button
                onClick={() => setExpanded(false)}
                className="mx-auto mt-1 flex size-8 items-center justify-center rounded-full bg-white/10 text-white/60 backdrop-blur-sm transition hover:bg-white/20 hover:text-white"
                aria-label="Collapse CTA"
              >
                <X className="size-4" />
              </button>
            </div>
          ) : (
            <button
              onClick={() => setExpanded(true)}
              className="group relative flex size-14 items-center justify-center rounded-full bg-accent text-white shadow-[0_16px_38px_-20px_rgb(13_127_232_/_0.9)] transition-all duration-300 hover:scale-110 hover:shadow-[0_22px_52px_-25px_rgb(13_127_232_/_1)] active:scale-95"
              aria-label="Open admissions quick actions"
            >
              <Send className="size-5" aria-hidden />
            </button>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function StickyCta() {
  return (
    <>
      <DesktopFloatingCta />
      <MobileStickyBar />
    </>
  );
}
