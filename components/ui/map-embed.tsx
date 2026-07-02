"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

// The OpenStreetMap iframe traps one-finger scrolling on touch devices. This
// overlay lets a single finger scroll the page straight past the map, and only
// hands the map its touches on a two-finger gesture. Desktop is untouched — the
// overlay stays click-through (pointer-events: none) so the mouse works normally.
export function MapEmbed() {
  const overlayRef = useRef<HTMLDivElement>(null);
  const [hint, setHint] = useState(false);

  useEffect(() => {
    if (!window.matchMedia("(pointer: coarse)").matches) return; // touch only
    const overlay = overlayRef.current;
    if (!overlay) return;

    overlay.style.pointerEvents = "auto"; // arm the guard on touch devices
    let hideTimer = 0;

    const onStart = (e: TouchEvent) => {
      if (e.touches.length >= 2) {
        overlay.style.pointerEvents = "none"; // let the map handle two fingers
        setHint(false);
      } else {
        window.clearTimeout(hideTimer);
        setHint(true); // one finger → page scrolls, show the hint
      }
    };
    const onEnd = (e: TouchEvent) => {
      if (e.touches.length === 0) {
        overlay.style.pointerEvents = "auto"; // re-arm once fingers lift
        hideTimer = window.setTimeout(() => setHint(false), 1000);
      }
    };

    overlay.addEventListener("touchstart", onStart, { passive: true });
    overlay.addEventListener("touchend", onEnd, { passive: true });
    return () => {
      overlay.removeEventListener("touchstart", onStart);
      overlay.removeEventListener("touchend", onEnd);
      window.clearTimeout(hideTimer);
    };
  }, []);

  return (
    <div className="relative h-[320px] overflow-hidden border border-gray-200 md:h-[400px]">
      {/* iframe grown taller so OpenStreetMap's attribution bar is clipped. */}
      <iframe
        title="Map of Toronto, Mobile Mechanic Toronto service area"
        src="https://www.openstreetmap.org/export/embed.html?bbox=-79.64%2C43.58%2C-79.12%2C43.86&layer=mapnik&marker=43.6532%2C-79.3832"
        className="absolute inset-x-0 top-0 h-[calc(100%+68px)] w-full border-0"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
      {/* Guard overlay. Click-through by default (desktop); JS arms it on touch. */}
      <div ref={overlayRef} aria-hidden className="absolute inset-0 z-10 [pointer-events:none]">
        <div
          className={cn(
            "flex h-full w-full items-center justify-center bg-navy/40 transition-opacity duration-200",
            hint ? "opacity-100" : "opacity-0",
          )}
        >
          <span className="bg-navy/85 px-4 py-2 text-sm font-semibold text-white">
            Use two fingers to move the map
          </span>
        </div>
      </div>
    </div>
  );
}
