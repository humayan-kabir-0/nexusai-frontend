import { motion } from "framer-motion";

/**
 * PageLoader — shown while lazy-loaded route chunks are fetching.
 * Cinematic pulse effect. Fixed overlay, GPU-accelerated.
 */
export default function PageLoader() {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink"
      role="status"
      aria-label="Loading page"
    >
      <div className="flex flex-col items-center gap-5">
        {/* Pulsing rings */}
        <div className="relative w-14 h-14">
          {/* Outer pulse ring */}
          <motion.div
            className="absolute inset-0 rounded-full border border-accent/20"
            animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          />
          {/* Middle pulse ring */}
          <motion.div
            className="absolute inset-1 rounded-full border border-accent/30"
            animate={{ scale: [1, 1.3, 1], opacity: [0.6, 0.1, 0.6] }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.3,
            }}
          />
          {/* Inner dot */}
          <div className="absolute inset-4 rounded-full bg-accent/60" />
        </div>

        {/* Label */}
        <motion.span
          className="font-mono text-[10px] text-white/25 tracking-[0.2em] uppercase"
          animate={{ opacity: [0.4, 0.8, 0.4] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          NexusAI
        </motion.span>
      </div>
    </div>
  );
}
