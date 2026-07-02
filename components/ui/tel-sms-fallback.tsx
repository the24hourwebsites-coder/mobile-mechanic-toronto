"use client";

import { useEffect, useRef, useState } from "react";
import { Phone, MessageSquare, Copy, Check } from "lucide-react";
import { site } from "@/lib/site";

type Mode = "call" | "text";

// Desktop-only safety net: many computers have no handler for tel:/sms: links,
// so clicking one silently does nothing. We watch for ~1.4s; if the window
// never loses focus and the tab never hides (i.e. no FaceTime / Phone Link /
// Skype took over), we surface a dialog with the number + a copy button.
// One global listener — individual buttons are never touched. Never
// preventDefault, so real protocol handlers keep working.
export function TelSmsFallback() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [mode, setMode] = useState<Mode | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    // Phones/tablets handle tel:/sms: natively — leave them alone.
    const isTouchOrMobile =
      window.matchMedia("(pointer: coarse)").matches ||
      /Android|iPhone|iPad|iPod|Mobile|Silk/i.test(navigator.userAgent);
    if (isTouchOrMobile) return;

    const onClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const link = target?.closest?.<HTMLAnchorElement>(
        'a[href^="tel:"], a[href^="sms:"]',
      );
      if (!link) return;

      const href = link.getAttribute("href") || "";
      const kind: Mode = href.startsWith("tel:") ? "call" : "text";

      // If a handler engages, the window blurs or the tab hides — cancel.
      let settled = false;
      const cleanup = () => {
        window.removeEventListener("blur", onLeave);
        document.removeEventListener("visibilitychange", onHide);
        window.clearTimeout(timer);
      };
      const onLeave = () => {
        settled = true;
        cleanup();
      };
      const onHide = () => {
        if (document.hidden) onLeave();
      };
      window.addEventListener("blur", onLeave);
      document.addEventListener("visibilitychange", onHide);
      const timer = window.setTimeout(() => {
        cleanup();
        // No blur and no tab-hide fired in the window → nothing handled it.
        if (!settled) {
          setMode(kind);
        }
      }, 1400);
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  // Open the native modal once mode is set (content depends on mode).
  useEffect(() => {
    const dialog = dialogRef.current;
    if (mode && dialog && !dialog.open) dialog.showModal();
  }, [mode]);

  const close = () => dialogRef.current?.close();

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.phoneDisplay);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard blocked — the number is visible to copy manually */
    }
  };

  const isCall = mode === "call";

  return (
    <dialog
      ref={dialogRef}
      onClose={() => {
        setMode(null);
        setCopied(false);
      }}
      onClick={(e) => {
        // Backdrop click (target is the dialog element itself) closes.
        if (e.target === dialogRef.current) close();
      }}
      className="m-auto w-[calc(100%-2rem)] max-w-md border border-navy/10 bg-white p-0 text-ink shadow-2xl [&::backdrop]:bg-navy/70"
    >
      {mode && (
        <div className="p-6 sm:p-8">
          <div className="flex h-11 w-11 items-center justify-center bg-navy text-amber">
            {isCall ? (
              <Phone className="h-5 w-5" strokeWidth={2.5} aria-hidden />
            ) : (
              <MessageSquare className="h-5 w-5" strokeWidth={2.5} aria-hidden />
            )}
          </div>

          <h2 className="mt-4 font-display text-2xl font-black tracking-tight text-navy">
            {isCall
              ? "Can't place the call on this device"
              : "Can't send the text on this device"}
          </h2>
          <p className="mt-3 text-ink/70">
            {isCall
              ? "This computer isn't set up to make phone calls. Grab your phone and call us at:"
              : "This computer isn't set up to send texts. Grab your phone and text us at:"}
          </p>

          <div className="mt-5 flex items-center justify-between gap-3 border border-gray-200 bg-mist px-4 py-3">
            <span className="font-display text-xl font-black tracking-tight text-navy">
              {site.phoneDisplay}
            </span>
            <button
              type="button"
              onClick={copy}
              className="inline-flex items-center gap-1.5 bg-amber px-3 py-2 text-sm font-bold text-navy transition-colors hover:bg-amber-hover"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4" strokeWidth={2.5} aria-hidden />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" strokeWidth={2.5} aria-hidden />
                  Copy
                </>
              )}
            </button>
          </div>

          <button
            type="button"
            autoFocus
            onClick={close}
            className="mt-6 w-full bg-navy px-6 py-3 text-base font-bold text-white transition-colors hover:bg-navy-hover"
          >
            Got it
          </button>
        </div>
      )}
    </dialog>
  );
}
