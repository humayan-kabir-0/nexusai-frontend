import { motion } from "framer-motion";
import { cn } from "@/lib/cn";

export default function GlowCard({ children, className = "", hover = true }) {
  return (
    <motion.div
      className={cn(
        "backdrop-blur-xl bg-white/[0.03] border border-[rgba(255,255,255,0.07)] rounded-2xl transition-all duration-500",
        hover && "hover:border-[rgba(255,255,255,0.12)] cursor-default",
        className,
      )}
      whileHover={hover ? { y: -4, scale: 1.01 } : undefined}
      transition={{ duration: 0.3, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}
