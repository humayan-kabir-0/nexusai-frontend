import { Suspense, lazy, memo } from "react";
import { motion } from "framer-motion";

/**
 * SplineScene — lazy-loads the heavy @splinetool/react-spline runtime
 * only when this component mounts. Never blocks the initial render.
 *
 * Props:
 *   sceneUrl           {string|null} — Spline scene URL. Pass null to show
 *                                     only the fallback visualization.
 *   containerClassName {string}      — wrapper div class names
 *   fallback           {ReactNode}   — custom fallback (optional)
 *
 * Architecture note:
 *   The Spline bundle is split into its own "spline-vendor" chunk (see
 *   vite.config.js) so it never bloats the main bundle.
 */

// Dynamic import — Spline runtime only loads when this renders
const SplineComponent = lazy(() => import("@splinetool/react-spline"));

// ── Default animated fallback ─────────────────────────────────
function DefaultFallback() {
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <div className="relative w-64 h-64">
        {/* Outer orbit */}
        <motion.div
          className="absolute inset-0 rounded-full border border-accent/15"
          animate={{ rotate: 360 }}
          transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
        />
        {/* Middle orbit */}
        <motion.div
          className="absolute inset-8 rounded-full border border-teal-glow/10"
          animate={{ rotate: -360 }}
          transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
        />
        {/* Core glow */}
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            className="w-16 h-16 rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(99,102,241,0.5), transparent 70%)",
            }}
            animate={{ scale: [1, 1.15, 1], opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
        {/* Orbiting dots */}
        {[0, 120, 240].map((deg) => (
          <motion.div
            key={deg}
            className="absolute top-1/2 left-1/2 w-1.5 h-1.5 rounded-full bg-accent/60"
            style={{
              x: Math.cos((deg * Math.PI) / 180) * 100 - 3,
              y: Math.sin((deg * Math.PI) / 180) * 100 - 3,
            }}
            animate={{
              x: [
                Math.cos((deg * Math.PI) / 180) * 100 - 3,
                Math.cos(((deg + 360) * Math.PI) / 180) * 100 - 3,
              ],
              y: [
                Math.sin((deg * Math.PI) / 180) * 100 - 3,
                Math.sin(((deg + 360) * Math.PI) / 180) * 100 - 3,
              ],
            }}
            transition={{
              duration: 12,
              repeat: Infinity,
              ease: "linear",
            }}
            aria-hidden="true"
          />
        ))}
      </div>
    </div>
  );
}

// ── SplineScene ───────────────────────────────────────────────
const SplineScene = memo(function SplineScene({
  sceneUrl,
  containerClassName = "",
  fallback,
}) {
  const fallbackNode = fallback ?? <DefaultFallback />;

  return (
    <div className={`relative ${containerClassName}`} aria-hidden="true">
      {sceneUrl ? (
        <Suspense fallback={fallbackNode}>
          <SplineComponent
            scene={sceneUrl}
            style={{ width: "100%", height: "100%" }}
          />
        </Suspense>
      ) : (
        // No URL provided — render the animated fallback permanently
        fallbackNode
      )}
    </div>
  );
});

export default SplineScene;
