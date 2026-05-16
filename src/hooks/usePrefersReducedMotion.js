import { useEffect, useState } from "react";

/**
 * Detects if the user has requested reduced motion.
 * SSR-safe: defaults to false on server (window not available).
 * Subscribes to changes so it reacts to OS setting changes live.
 */
export function usePrefersReducedMotion() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handler = (e) => setPrefersReducedMotion(e.matches);
    // Use addEventListener for modern browsers; addListener as legacy fallback
    if (mq.addEventListener) {
      mq.addEventListener("change", handler);
      return () => mq.removeEventListener("change", handler);
    } else {
      mq.addListener(handler);
      return () => mq.removeListener(handler);
    }
  }, []);

  return prefersReducedMotion;
}
