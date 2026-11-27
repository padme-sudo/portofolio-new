"use client";

import { useEffect, useState } from "react";
import Loader from "@/components/ui/loader-11";

const MIN_VISIBLE_MS = 900;
const MAX_VISIBLE_MS = 4000;

export default function LoadingScreen() {
  const [fading, setFading] = useState(false);
  const [removed, setRemoved] = useState(false);

  useEffect(() => {
    const startedAt = performance.now();
    let fadeTimer: number | undefined;

    const startFade = () => {
      const remaining = Math.max(0, MIN_VISIBLE_MS - (performance.now() - startedAt));
      fadeTimer = window.setTimeout(() => setFading(true), remaining);
    };

    if (document.readyState === "complete") {
      startFade();
    } else {
      window.addEventListener("load", startFade, { once: true });
    }

    // Safety net: never trap the visitor behind the overlay.
    const maxTimer = window.setTimeout(() => setFading(true), MAX_VISIBLE_MS);

    return () => {
      window.removeEventListener("load", startFade);
      if (fadeTimer) window.clearTimeout(fadeTimer);
      window.clearTimeout(maxTimer);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = fading ? "" : "hidden";
    const removeTimer = fading ? window.setTimeout(() => setRemoved(true), 600) : undefined;
    return () => {
      document.body.style.overflow = "";
      if (removeTimer) window.clearTimeout(removeTimer);
    };
  }, [fading]);

  if (removed) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading"
      onTransitionEnd={() => setRemoved(true)}
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center gap-10 bg-white transition-opacity duration-500 ${
        fading ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <Loader />
      <span className="font-mono text-xs uppercase tracking-[0.35em] text-[#0b0b0b]">
        Loading<span className="animate-pulse">...</span>
      </span>
    </div>
  );
}
