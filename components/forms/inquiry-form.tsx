"use client";

import { useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, ArrowRight, Loader2 } from "lucide-react";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { programs } from "@/constants/conversion";

type InquiryFormProps = {
  title?: string;
  description?: string;
  onSuccess?: () => void;
  showCallbackTime?: boolean;
  className?: string;
};

export function InquiryForm({ title = "Get admissions guidance", description = "Only essential details. A counselor will call back within 24 hours.", onSuccess, showCallbackTime = false, className }: InquiryFormProps) {
  const [state, setState] = useState<"idle" | "loading" | "success">("idle");
  const [formData, setFormData] = useState({ name: "", phone: "", email: "", program: "", callbackTime: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.phone.trim()) newErrors.phone = "Phone is required";
    else if (!/^[\d\s+\-()]{10,15}$/.test(formData.phone.trim())) newErrors.phone = "Enter a valid phone number";
    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = "Enter a valid email";
    if (!formData.program) newErrors.program = "Select a program";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setState("loading");
    setTimeout(() => {
      setState("success");
      setFormData({ name: "", phone: "", email: "", program: "", callbackTime: "" });
      onSuccess?.();
    }, 1200);
  };

  const update = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => { const next = { ...prev }; delete next[field]; return next; });
  };

  const successVariants = {
    hidden: { opacity: 0, scale: 0.95, y: 10 },
    visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] as const } },
  } as const;

  return (
    <div className={className}>
      <AnimatePresence mode="wait">
        {state === "success" ? (
          <motion.div
            key="success"
            variants={successVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            className="flex flex-col items-center py-8 text-center"
          >
            <div className="flex size-16 items-center justify-center rounded-full bg-[rgb(19_132_98_/_0.12)]">
              <CheckCircle2 className="size-8 text-[#138462]" aria-hidden />
            </div>
            <h3 className="mt-4 font-display text-2xl font-extrabold text-primary">Request received!</h3>
            <p className="mt-2 max-w-xs text-sm leading-6 text-muted-foreground">
              Your counselor will call within 24 hours. We are here to help with every question.
            </p>
            <Button
              variant="ghost"
              className="mt-6 text-accent"
              onClick={() => setState("idle")}
            >
              Send another inquiry
            </Button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onSubmit={handleSubmit}
            aria-label="Admissions inquiry form"
          >
            {title && <h3 className="font-display text-2xl font-extrabold text-primary">{title}</h3>}
            {description && <p className="mt-2 text-sm leading-6 text-muted-foreground">{description}</p>}
            <div className="mt-5 grid gap-4">
              <Field label="Full name" htmlFor="inquiry-name" error={errors.name} required>
                <Input
                  id="inquiry-name"
                  placeholder="Enter your full name"
                  autoComplete="name"
                  value={formData.name}
                  onChange={(e) => update("name", e.target.value)}
                  state={errors.name ? "error" : "default"}
                />
              </Field>
              <Field label="Phone number" htmlFor="inquiry-phone" hint="We only use this for admissions follow-up." error={errors.phone} required>
                <Input
                  id="inquiry-phone"
                  type="tel"
                  placeholder="+91 90000 00000"
                  autoComplete="tel"
                  value={formData.phone}
                  onChange={(e) => update("phone", e.target.value)}
                  state={errors.phone ? "error" : "default"}
                />
              </Field>
              <Field label="Email address" htmlFor="inquiry-email" error={errors.email}>
                <Input
                  id="inquiry-email"
                  type="email"
                  placeholder="you@example.com"
                  autoComplete="email"
                  value={formData.email}
                  onChange={(e) => update("email", e.target.value)}
                  state={errors.email ? "error" : "default"}
                />
              </Field>
              <Field label="Program interest" htmlFor="inquiry-program" error={errors.program} required>
                <Select
                  id="inquiry-program"
                  value={formData.program}
                  onChange={(e) => update("program", e.target.value)}
                  state={errors.program ? "error" : "default"}
                >
                  <option value="" disabled>Select a program</option>
                  {programs.map((p) => (
                    <option key={p.value} value={p.value}>{p.label}</option>
                  ))}
                </Select>
              </Field>
                  {showCallbackTime && (
                <Field label="Preferred callback time" htmlFor="inquiry-time">
                  <Select
                    id="inquiry-time"
                    value={formData.callbackTime}
                    onChange={(e) => update("callbackTime", e.target.value)}
                  >
                    <option value="" disabled>Select time slot</option>
                    {["morning:9 AM - 12 PM", "afternoon:12 PM - 3 PM", "evening:3 PM - 6 PM", "anytime:Anytime"].map((slot) => {
                      const [val, label] = slot.split(":");
                      return <option key={val} value={val}>{label}</option>;
                    })}
                  </Select>
                </Field>
              )}
              <Button type="submit" variant="accent" size="lg" loading={state === "loading"} className="mt-2 w-full">
                {state === "loading" ? "Sending..." : "Request Callback"}
              </Button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
