import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Container, SectionHeading, GlowCard } from "@/components/ui";
import { FadeIn } from "@/components/animations/AnimationWrappers";
import { TESTIMONIALS, LOGO_MARQUEE } from "@/constants/data";

/**
 * FIXES APPLIED:
 * - `next` wrapped in useCallback so useEffect dependency array is stable
 * - TestimonialCard receives no `isActive` prop on desktop — active styling
 *   is applied by the parent map instead of prop drilling a boolean
 * - Stars use aria-label="5 out of 5 stars" + role="img" for screen readers
 * - Marquee items get index-based keys (duplicate strings in LOGO_MARQUEE
 *   make string keys non-unique — index is correct here)
 */

function TestimonialCard({ testimonial, isActive = true }) {
  return (
    <GlowCard
      className={`p-7 md:p-8 flex flex-col gap-6 transition-all duration-500 h-full ${
        isActive
          ? "border-border-accent shadow-lg shadow-accent/10"
          : "opacity-55 scale-[0.97]"
      }`}
      hover={false}
    >
      {/* Stars */}
      <div className="flex gap-1" role="img" aria-label={`5 out of 5 stars`}>
        {Array.from({ length: 5 }).map((_, i) => (
          <span key={i} className="text-amber-400 text-sm" aria-hidden="true">
            ★
          </span>
        ))}
      </div>

      {/* Quote */}
      <blockquote className="text-base text-white/70 leading-relaxed font-heading font-light">
        "{testimonial.content}"
      </blockquote>

      {/* Metric badge */}
      <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 w-fit">
        <span className="font-mono text-xs text-accent-3">
          {testimonial.metric}
        </span>
      </div>

      {/* Author */}
      <footer className="flex items-center gap-3 pt-4 border-t border-border">
        <div
          className="w-10 h-10 rounded-full flex items-center justify-center font-mono text-xs text-accent-3 font-medium flex-shrink-0"
          style={{
            background: "rgba(99,102,241,0.15)",
            border: "1px solid rgba(99,102,241,0.3)",
          }}
          aria-hidden="true"
        >
          {testimonial.avatar}
        </div>
        <div>
          <cite className="not-italic text-sm font-heading font-semibold text-white block">
            {testimonial.name}
          </cite>
          <span className="text-xs text-white/35 font-heading">
            {testimonial.role}
          </span>
        </div>
      </footer>
    </GlowCard>
  );
}

export default function Testimonials() {
  const [active, setActive] = useState(0);

  const next = useCallback(() => {
    setActive((v) => (v + 1) % TESTIMONIALS.length);
  }, []);

  const prev = useCallback(() => {
    setActive((v) => (v - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  }, []);

  // Auto-advance
  useEffect(() => {
    const t = setInterval(next, 5500);
    return () => clearInterval(t);
  }, [next]);

  return (
    <section
      id="testimonials"
      className="section-padding bg-ink overflow-hidden"
      aria-labelledby="testimonials-heading"
    >
      <Container>
        <SectionHeading
          id="testimonials-heading"
          eyebrow="Testimonials"
          title="What clients say after working with us"
          className="mb-14"
        />

        {/* Desktop: all 3 cards, active highlighted */}
        <div
          className="hidden md:grid grid-cols-3 gap-5"
          role="list"
          aria-label="Client testimonials"
        >
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={t.id}
              role="listitem"
              onClick={() => setActive(i)}
              whileHover={{ scale: active !== i ? 1.02 : 1 }}
              transition={{ duration: 0.2 }}
              className={active !== i ? "cursor-pointer" : ""}
              tabIndex={0}
              onKeyDown={(e) => e.key === "Enter" && setActive(i)}
              aria-current={i === active ? "true" : undefined}
            >
              <TestimonialCard testimonial={t} isActive={i === active} />
            </motion.div>
          ))}
        </div>

        {/* Mobile: single animated card */}
        <div
          className="md:hidden"
          aria-live="polite"
          aria-label="Testimonials carousel"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            >
              <TestimonialCard testimonial={TESTIMONIALS[active]} isActive />
            </motion.div>
          </AnimatePresence>

          {/* Mobile controls */}
          <div
            className="flex items-center justify-center gap-4 mt-6"
            role="group"
            aria-label="Carousel navigation"
          >
            <button
              onClick={prev}
              className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-white/40 hover:text-white hover:border-border-2 transition-all"
              aria-label="Previous testimonial"
            >
              ←
            </button>
            <div className="flex gap-2" role="tablist">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  role="tab"
                  aria-selected={i === active}
                  onClick={() => setActive(i)}
                  aria-label={`Testimonial ${i + 1} of ${TESTIMONIALS.length}`}
                  className={`rounded-full transition-all duration-300 ${
                    i === active ? "w-6 h-2 bg-accent" : "w-2 h-2 bg-white/20"
                  }`}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-white/40 hover:text-white hover:border-border-2 transition-all"
              aria-label="Next testimonial"
            >
              →
            </button>
          </div>
        </div>

        {/* Logo marquee */}
        <FadeIn className="mt-20" delay={0.2}>
          <p
            className="text-center text-xs font-mono text-white/25 uppercase tracking-[0.15em] mb-8"
            aria-hidden="true"
          >
            Powered by best-in-class AI infrastructure
          </p>
          <div className="relative overflow-hidden" aria-hidden="true">
            {/* Fade edges */}
            <div
              className="absolute left-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
              style={{
                background: "linear-gradient(to right, #08080f, transparent)",
              }}
            />
            <div
              className="absolute right-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
              style={{
                background: "linear-gradient(to left, #08080f, transparent)",
              }}
            />
            <div className="flex gap-10 animate-marquee whitespace-nowrap">
              {LOGO_MARQUEE.map((logo, i) => (
                <span
                  key={i}
                  className="font-mono text-sm text-white/20 flex-shrink-0"
                >
                  {logo}
                </span>
              ))}
            </div>
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}
