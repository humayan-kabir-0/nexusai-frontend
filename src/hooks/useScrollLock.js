import { useEffect } from "react";

/**
 * Locks body scroll when `locked` is true.
 * Preserves the current scroll position and restores it on unlock.
 * Handles the iOS rubber-band scroll quirk.
 */
export function useScrollLock(locked) {
  useEffect(() => {
    if (!locked) return;

    const scrollY = window.scrollY;
    const originalStyle = document.body.style.cssText;

    document.body.style.position = "fixed";
    document.body.style.top = `-${scrollY}px`;
    document.body.style.width = "100%";
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.cssText = originalStyle;
      window.scrollTo(0, scrollY);
    };
  }, [locked]);
}
