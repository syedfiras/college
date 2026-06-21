"use client";

import { useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, PhoneCall, ShieldCheck } from "lucide-react";
import { InquiryForm } from "@/components/forms/inquiry-form";

type CallbackDrawerProps = {
  open: boolean;
  onClose: () => void;
};

const overlayVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.3 } },
};

const drawerVariants = {
  hidden: { x: "100%" },
  visible: {
    x: 0,
    transition: { type: "spring" as const, damping: 28, stiffness: 300, mass: 0.8 },
  },
  exit: {
    x: "100%",
    transition: { type: "spring" as const, damping: 30, stiffness: 350, mass: 0.8 },
  },
};

export function CallbackDrawer({ open, onClose }: CallbackDrawerProps) {
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    },
    [onClose],
  );

  useEffect(() => {
    if (open) {
      document.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [open, handleKeyDown]);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[80]" role="dialog" aria-modal="true" aria-label="Request a callback">
          <motion.div
            variants={overlayVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            className="absolute inset-0 bg-[rgb(6_26_51_/_0.5)] backdrop-blur-sm"
            onClick={onClose}
            aria-hidden
          />
          <motion.div
            variants={drawerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="absolute right-0 top-0 flex h-full w-full max-w-[440px] flex-col bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-border px-6 py-5">
              <div className="flex items-center gap-3">
                <div className="flex size-10 items-center justify-center rounded-full bg-accent/10">
                  <PhoneCall className="size-5 text-accent" aria-hidden />
                </div>
                <div>
                  <h2 className="font-display text-lg font-extrabold text-primary">Request a Callback</h2>
                  <p className="text-xs text-muted-foreground">A counselor calls within 24 hours</p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="focus-ring flex size-8 items-center justify-center rounded-full text-muted-foreground transition hover:bg-secondary hover:text-primary"
                aria-label="Close drawer"
              >
                <X className="size-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-6 py-6">
              <InquiryForm
                title={undefined}
                description="Fill in your details and a dedicated admissions counselor will reach out at your preferred time."
                onSuccess={onClose}
                showCallbackTime
              />
            </div>
            <div className="border-t border-border px-6 py-4">
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <ShieldCheck className="size-4 text-[#138462]" aria-hidden />
                <span>Your data is kept confidential and used only for admissions follow-up.</span>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
