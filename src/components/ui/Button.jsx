import { motion } from "framer-motion";
import { cn } from "@/lib/cn";

export default function Button({
  children,
  variant = "primary",
  size = "md",
  className = "",
  href,
  onClick,
  type = "button",
  disabled = false,
}) {
  const base =
    "inline-flex items-center justify-center gap-2 font-heading font-medium rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent disabled:opacity-50 disabled:pointer-events-none";

  const variants = {
    primary:
      "bg-accent text-white hover:bg-accent-2 hover:shadow-lg hover:shadow-accent/20 active:scale-95",
    ghost:
      "border border-[rgba(255,255,255,0.12)] text-white hover:border-[rgba(99,102,241,0.3)] hover:bg-accent/5 active:scale-95",
    glass:
      "backdrop-blur-xl bg-white/5 border border-white/10 text-white hover:bg-white/8 active:scale-95",
  };

  const sizes = {
    sm: "h-9 px-5 text-sm",
    md: "h-11 px-7 text-sm",
    lg: "h-12 px-8 text-base",
    xl: "h-14 px-10 text-base",
  };

  const classes = cn(base, variants[variant], sizes[size], className);

  if (href)
    return (
      <motion.a href={href} className={classes} whileTap={{ scale: 0.97 }}>
        {children}
      </motion.a>
    );

  return (
    <motion.button
      type={type}
      className={classes}
      onClick={onClick}
      disabled={disabled}
      whileTap={{ scale: 0.97 }}
    >
      {children}
    </motion.button>
  );
}
