"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Send, Bot, Sparkles } from "lucide-react";
import { chatMessages } from "@/constants/conversion";

const floatingBtnVariants = {
  initial: { scale: 0, opacity: 0 },
  animate: {
    scale: 1, opacity: 1,
    transition: { type: "spring" as const, damping: 15, stiffness: 250 },
  },
  hover: { scale: 1.08, transition: { duration: 0.2 } },
  tap: { scale: 0.92 },
};

const panelVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  visible: {
    opacity: 1, y: 0, scale: 1,
    transition: { type: "spring" as const, damping: 22, stiffness: 280, mass: 0.8 },
  },
  exit: {
    opacity: 0, y: 20, scale: 0.95,
    transition: { duration: 0.18, ease: "easeIn" as const },
  },
};

const messageVariants = {
  hidden: { opacity: 0, y: 12, x: -8 },
  visible: (i: number) => ({
    opacity: 1, y: 0, x: 0,
    transition: { delay: i * 0.12, duration: 0.4, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

export function ChatAssistant() {
  const [open, setOpen] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [open]);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) setOpen(false);
    },
    [open],
  );

  useEffect(() => {
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed bottom-[88px] right-3 z-[70] w-[320px] overflow-hidden rounded-[1.5rem] border border-border/60 bg-white shadow-[0_30px_80px_-30px_rgb(6_26_51_/_0.6)] backdrop-blur-xl sm:bottom-24 sm:right-5 sm:w-[360px] md:bottom-28 md:right-8"
            variants={panelVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            role="dialog"
            aria-label="AI admissions assistant chat"
          >
            <div className="flex items-center justify-between bg-gradient-to-r from-primary to-navy-900 px-5 py-4 text-white">
              <div className="flex items-center gap-3">
                <div className="flex size-9 items-center justify-center rounded-full bg-white/15 backdrop-blur-sm">
                  <Bot className="size-5" aria-hidden />
                </div>
                <div>
                  <h3 className="text-sm font-extrabold">Astra Assistant</h3>
                  <p className="flex items-center gap-1 text-[11px] text-white/60">
                    <span className="inline-block size-1.5 rounded-full bg-[#25D366]" />
                    Online — replies instantly
                  </p>
                </div>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="flex size-8 items-center justify-center rounded-full bg-white/10 text-white/70 transition hover:bg-white/20 hover:text-white"
                aria-label="Close chat"
              >
                <X className="size-4" />
              </button>
            </div>
            <div className="flex h-[340px] flex-col gap-3 overflow-y-auto p-4">
              {chatMessages.map((msg, i) => (
                <motion.div
                  key={i}
                  custom={i}
                  variants={messageVariants}
                  initial="hidden"
                  animate="visible"
                  className={msg.role === "bot" ? "self-start" : "self-end"}
                >
                  <div
                    className={
                      msg.role === "bot"
                        ? "max-w-[260px] rounded-2xl rounded-bl-md bg-secondary px-4 py-3 text-sm leading-6 text-primary"
                        : "max-w-[260px] rounded-2xl rounded-br-md bg-accent px-4 py-3 text-sm leading-6 text-white"
                    }
                  >
                    {msg.text}
                  </div>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="flex items-center gap-2 self-start rounded-2xl rounded-bl-md bg-secondary px-4 py-3 text-sm text-muted-foreground"
              >
                <Sparkles className="size-3.5 text-accent" aria-hidden />
                <span>I can help with programs, scholarships, placements, and more.</span>
              </motion.div>
              <div ref={messagesEndRef} />
            </div>
            <div className="border-t border-border p-3">
              <div className="flex items-center gap-2 rounded-full border border-border bg-secondary/50 px-4 py-2.5 text-sm text-muted-foreground">
                <span className="flex-1">Type your question here...</span>
                <Send className="size-4 text-muted-foreground/50" aria-hidden />
              </div>
              <p className="mt-1.5 text-center text-[10px] text-muted-foreground/60">
                Responses are AI-generated and reviewed by our admissions team.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <motion.button
        variants={floatingBtnVariants}
        initial="initial"
        animate="animate"
        whileHover="hover"
        whileTap="tap"
        onClick={() => setOpen((o) => !o)}
        className={`
          fixed bottom-20 right-4 z-[70] flex size-12 items-center justify-center rounded-full
          shadow-[0_16px_38px_-20px_rgb(13_127_232_/_0.9)] transition-shadow
          sm:bottom-6 sm:right-5 sm:size-14
          md:bottom-8 md:right-8
          ${open ? "bg-muted-foreground" : "bg-accent"}
        `}
        aria-label={open ? "Close chat assistant" : "Open chat assistant"}
      >
        {open ? (
          <X className="size-5 text-white" aria-hidden />
        ) : (
          <>
            <span className="absolute inset-0 animate-ping rounded-full bg-accent/30 duration-[2000ms]" aria-hidden />
            <MessageCircle className="size-6 text-white" aria-hidden />
          </>
        )}
      </motion.button>
    </>
  );
}
