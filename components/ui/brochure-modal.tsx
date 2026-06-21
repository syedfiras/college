"use client";

import { useState, useEffect, useCallback, type FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Download, BookOpen, CheckCircle2, Loader2, FileText } from "lucide-react";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { brochureFeatures } from "@/constants/conversion";

type BrochureModalProps = {
  open: boolean;
  onClose: () => void;
};

const overlayVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.3 } },
};

const modalVariants = {
  hidden: { opacity: 0, scale: 0.95, y: 20 },
  visible: {
    opacity: 1, scale: 1, y: 0,
    transition: { type: "spring" as const, damping: 25, stiffness: 300, mass: 0.9 },
  },
  exit: {
    opacity: 0, scale: 0.95, y: 20,
    transition: { duration: 0.2, ease: "easeIn" as const },
  },
};

export function BrochureModal({ open, onClose }: BrochureModalProps) {
  const [step, setStep] = useState<"form" | "success">("form");
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", phone: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (open) setStep("form");
  }, [open]);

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

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = "Enter a valid email";
    if (!formData.phone.trim()) newErrors.phone = "Phone is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStep("success");
    }, 1000);
  };

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label="Download brochure">
          <motion.div
            variants={overlayVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            className="absolute inset-0 bg-[rgb(6_26_51_/_0.55)] backdrop-blur-sm"
            onClick={onClose}
            aria-hidden
          />
          <motion.div
            variants={modalVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="relative w-full max-w-[500px] overflow-hidden rounded-[1.75rem] bg-white shadow-2xl"
          >
            <button
              onClick={onClose}
              className="focus-ring absolute right-4 top-4 z-10 flex size-8 items-center justify-center rounded-full bg-secondary text-muted-foreground transition hover:bg-border hover:text-primary"
              aria-label="Close modal"
            >
              <X className="size-4" />
            </button>
            <AnimatePresence mode="wait">
              {step === "form" ? (
                <motion.div
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="p-7 pb-8"
                >
                  <div className="flex size-14 items-center justify-center rounded-full bg-accent/10">
                    <BookOpen className="size-7 text-accent" />
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-extrabold text-primary">Download Brochure</h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    Get the complete program guide with curriculum details, fee structure, placement records, and more.
                  </p>
                  <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-1.5">
                    {brochureFeatures.map((f) => (
                      <div key={f} className="flex items-center gap-2 text-xs font-semibold text-muted-foreground">
                        <CheckCircle2 className="size-3.5 shrink-0 text-[#138462]" aria-hidden />
                        {f}
                      </div>
                    ))}
                  </div>
                  <form onSubmit={handleSubmit} className="mt-6 grid gap-4">
                    <Field label="Full name" htmlFor="brochure-name" error={errors.name} required>
                      <Input
                        id="brochure-name"
                        placeholder="Enter full name"
                        value={formData.name}
                        onChange={(e) => setFormData((p) => ({ ...p, name: e.target.value }))}
                        state={errors.name ? "error" : "default"}
                      />
                    </Field>
                    <Field label="Email address" htmlFor="brochure-email" error={errors.email} required>
                      <Input
                        id="brochure-email"
                        type="email"
                        placeholder="you@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData((p) => ({ ...p, email: e.target.value }))}
                        state={errors.email ? "error" : "default"}
                      />
                    </Field>
                    <Field label="Phone number" htmlFor="brochure-phone" error={errors.phone} required>
                      <Input
                        id="brochure-phone"
                        type="tel"
                        placeholder="+91 90000 00000"
                        value={formData.phone}
                        onChange={(e) => setFormData((p) => ({ ...p, phone: e.target.value }))}
                        state={errors.phone ? "error" : "default"}
                      />
                    </Field>
                    <Button type="submit" variant="accent" size="lg" loading={loading} className="mt-2 w-full">
                      {loading ? "Preparing..." : "Download Brochure"}
                    </Button>
                  </form>
                </motion.div>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center px-7 pb-8 pt-12 text-center"
                >
                  <div className="flex size-16 items-center justify-center rounded-full bg-[rgb(19_132_98_/_0.12)]">
                    <FileText className="size-8 text-[#138462]" aria-hidden />
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-extrabold text-primary">Your brochure is ready!</h3>
                  <p className="mt-2 max-w-sm text-sm leading-6 text-muted-foreground">
                    We have sent the download link to your email. A counselor will also follow up to answer any questions.
                  </p>
                  <div className="mt-6 flex gap-3">
                    <Button variant="accent" size="lg" asChild>
                      <a href="#" onClick={(e) => { e.preventDefault(); onClose(); }}>
                        <Download className="size-4" aria-hidden />
                        Download Now
                      </a>
                    </Button>
                    <Button variant="secondary" size="lg" onClick={onClose}>
                      Close
                    </Button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
