import { motion } from "framer-motion";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import {
  staggerContainer,
  fadeUp,
  pageTransition,
} from "@/animations/variants";
//  src/components/animations/ AnimationWrappers.jsx
// ── FadeIn ────────────────────────────────────────────────────
/**
 
 * @param {number}  delay     
 * @param {number}  y         
 * @param {string}  className 
 * @param {string}  as        
 */
export function FadeIn({
  children,
  delay = 0,
  y = 32,
  className = "",
  as = "div",
  ...props
}) {
  const reduced = usePrefersReducedMotion();
  const Component = motion[as] || motion.div;

  return (
    <Component
      initial={reduced ? { opacity: 0 } : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: reduced ? 0.01 : 0.7,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={className}
      {...props}
    >
      {children}
    </Component>
  );
}

// ── StaggerChildren ───────────────────────────────────────────
/**
 * Wraps children in a stagger container.
 * Each direct child should use a variant with "hidden"/"visible" states.
 */
export function StaggerChildren({
  children,
  stagger = 0.1,
  delay = 0,
  className = "",
}) {
  return (
    <motion.div
      variants={staggerContainer(stagger, delay)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-40px" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ── MotionWrapper ─────────────────────────────────────────────
/**
 */
export function MotionWrapper({ children, className = "" }) {
  return (
    <motion.div
      variants={pageTransition}
      initial="hidden"
      animate="visible"
      exit="exit"
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ── AnimateOnScroll ───────────────────────────────────────────
/**
 */
export function AnimateOnScroll({
  children,
  variants = fadeUp,
  className = "",
  margin = "-60px",
  ...props
}) {
  return (
    <motion.div
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}
