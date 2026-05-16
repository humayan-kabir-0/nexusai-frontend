import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/**
 * ScrollToTop — scrolls window to top on every route change.
 * Renders nothing. Must be placed inside <BrowserRouter>.
 */
export default function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    // Instant on SPA nav (smooth would fight AnimatePresence exit)
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);

  return null;
}
