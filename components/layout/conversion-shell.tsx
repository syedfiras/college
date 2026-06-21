"use client";

import { useState, useEffect, useCallback } from "react";
import { StickyCta } from "@/components/layout/sticky-cta";
import { CallbackDrawer } from "@/components/ui/callback-drawer";
import { BrochureModal } from "@/components/ui/brochure-modal";
import { ChatAssistant } from "@/components/ui/chat-assistant";

type ConversionShellProps = {
  children: React.ReactNode;
};

export function ConversionShell({ children }: ConversionShellProps) {
  const [callbackOpen, setCallbackOpen] = useState(false);
  const [brochureOpen, setBrochureOpen] = useState(false);

  const openCallback = useCallback(() => setCallbackOpen(true), []);
  const closeCallback = useCallback(() => setCallbackOpen(false), []);
  const openBrochure = useCallback(() => setBrochureOpen(true), []);
  const closeBrochure = useCallback(() => setBrochureOpen(false), []);

  useEffect(() => {
    const onCallback = () => setCallbackOpen(true);
    const onBrochure = () => setBrochureOpen(true);
    document.addEventListener("open-callback", onCallback);
    document.addEventListener("open-brochure", onBrochure);
    return () => {
      document.removeEventListener("open-callback", onCallback);
      document.removeEventListener("open-brochure", onBrochure);
    };
  }, []);

  return (
    <>
      {children}
      <StickyCta />
      <ChatAssistant />
      <CallbackDrawer open={callbackOpen} onClose={closeCallback} />
      <BrochureModal open={brochureOpen} onClose={closeBrochure} />
    </>
  );
}
