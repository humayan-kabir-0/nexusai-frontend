/**
 * UI Primitive Barrel — src/components/ui/index.jsx
 *
 * FIXES APPLIED:
 * - Removed self-referential imports (Container and GlowCard were
 *   imported from "@/components/ui" within this same file — circular).
 * - cn imported from @/lib/cn (not defined locally anymore).
 * - All components are defined here and exported once.
 * - motion.a in Button uses rel="noopener noreferrer" for external links.
 */

import { motion } from "framer-motion";
import { cn } from "@/lib/cn";

// ── Button ────────────────────────────────────────────────────
export function Button({
  children,
  variant = "primary",
  size = "md",
  className = "",
  href,
  onClick,
  type = "button",
  disabled = false,
  external = false,
  ...props
}) {
  const base =
    "inline-flex items-center justify-center gap-2 font-heading font-medium rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-ink disabled:opacity-50 disabled:pointer-events-none select-none";

  const variants = {
    primary:
      "bg-accent text-white hover:bg-accent-2 hover:shadow-lg hover:shadow-accent/20 active:scale-95",
    ghost:
      "border border-border-2 text-white hover:border-border-accent hover:bg-accent/5 active:scale-95",
    glass:
      "glass text-white hover:bg-white/5 active:scale-95 border border-border",
    accent:
      "bg-gradient-to-r from-accent to-teal-glow/80 text-ink font-semibold hover:opacity-90 active:scale-95",
  };

  const sizes = {
    sm: "h-9 px-5 text-sm",
    md: "h-11 px-7 text-sm",
    lg: "h-13 px-8 text-base",
    xl: "h-14 px-10 text-base",
  };

  const classes = cn(base, variants[variant], sizes[size], className);

  if (href) {
    return (
      <motion.a
        href={href}
        className={classes}
        whileTap={{ scale: 0.97 }}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...props}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      className={classes}
      onClick={onClick}
      disabled={disabled}
      whileTap={{ scale: 0.97 }}
      {...props}
    >
      {children}
    </motion.button>
  );
}

// ── Container ─────────────────────────────────────────────────
export function Container({ children, className = "", size = "default" }) {
  const sizes = {
    sm: "max-w-3xl",
    default: "max-w-6xl",
    lg: "max-w-7xl",
    full: "max-w-full",
  };

  return (
    <div
      className={cn("mx-auto px-5 md:px-8 lg:px-12", sizes[size], className)}
    >
      {children}
    </div>
  );
}

// ── SectionHeading ────────────────────────────────────────────
export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  className = "",
}) {
  const alignMap = {
    center: "text-center items-center",
    left: "text-left items-start",
  };

  return (
    <div className={cn("flex flex-col gap-4", alignMap[align], className)}>
      {eyebrow && (
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="section-tag"
        >
          {eyebrow}
        </motion.span>
      )}

      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        className="font-display text-3xl md:text-4xl lg:text-5xl font-medium text-gradient leading-[1.1]"
      >
        {title}
      </motion.h2>

      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-base md:text-lg text-white/50 leading-relaxed max-w-2xl"
          style={align === "center" ? { margin: "0 auto" } : undefined}
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}

// ── GlowCard ──────────────────────────────────────────────────
export function GlowCard({ children, className = "", hover = true }) {
  return (
    <motion.div
      className={cn(
        "glass rounded-2xl border border-border",
        "transition-all duration-500",
        hover && "glow-card-hover cursor-default",
        className,
      )}
      whileHover={hover ? { y: -4, scale: 1.01 } : undefined}
      transition={{ duration: 0.3, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

// ── GradientBackground ────────────────────────────────────────
export function GradientBackground({ children, className = "" }) {
  return (
    <div className={cn("relative overflow-hidden", className)}>
      <div
        className="pointer-events-none absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full opacity-20 blur-5xl"
        style={{
          background: "radial-gradient(circle, #6366f1, transparent 70%)",
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-20 -right-20 w-[500px] h-[500px] rounded-full opacity-15 blur-5xl"
        style={{
          background: "radial-gradient(circle, #0fffc0, transparent 70%)",
        }}
        aria-hidden="true"
      />
      {children}
    </div>
  );
}

// ── Badge ─────────────────────────────────────────────────────
export function Badge({ children, className = "" }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 px-3 py-1 rounded-full",
        "text-xs font-mono font-medium",
        "bg-white/5 border border-border-2 text-white/60",
        className,
      )}
    >
      {children}
    </span>
  );
}

// ── Divider ───────────────────────────────────────────────────
export function Divider({ className = "" }) {
  return (
    <div
      className={cn("h-px w-full", className)}
      style={{
        background:
          "linear-gradient(90deg, transparent, rgba(255,255,255,0.1) 40%, rgba(255,255,255,0.1) 60%, transparent)",
      }}
      aria-hidden="true"
    />
  );
}

// ── SkeletonBlock ──────────────────────────────────────────────
// Ref: Engineering Reference — 1.1 Feedback & States → Skeleton Loading UI
export function SkeletonBlock({ className = "" }) {
  return (
    <div
      className={cn("rounded-lg bg-white/5 animate-pulse", className)}
      aria-hidden="true"
    />
  );
}
