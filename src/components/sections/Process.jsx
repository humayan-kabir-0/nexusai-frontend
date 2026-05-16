import { motion } from "framer-motion";
import { Container } from "@/components/ui";
import { PROCESS_STEPS } from "@/constants/data";
import { FadeIn } from "@/components/animations/AnimationWrappers";

/**
 * FIXES APPLIED:
 * - Removed unused SectionHeading import (section uses custom markup)
 * - Container imported from @/components/ui barrel (not individually)
 * - ProcessStep gets a stable `id` key from step.number, not array index
 * - Timeline card items use stable keys
 */

const TIMELINE_ITEMS = [
  { label: "Discovery call", time: "Day 1" },
  { label: "Strategy & scope", time: "Week 1" },
  { label: "Build & integrate", time: "Weeks 2–4" },
  { label: "Launch & optimize", time: "Week 5+" },
];

function ProcessStep({ step, index, isLast }) {
  return (
    <FadeIn delay={index * 0.1} className="relative flex gap-6 md:gap-10">
      {/* Circle + connecting line */}
      <div className="flex flex-col items-center flex-shrink-0">
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{
            delay: index * 0.12 + 0.2,
            duration: 0.5,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="relative w-12 h-12 rounded-full border border-border flex items-center justify-center z-10"
          style={{ background: "#16162a" }}
        >
          <span className="font-mono text-xs text-accent-3 font-medium">
            {step.number}
          </span>
        </motion.div>

        {!isLast && (
          <motion.div
            className="w-px flex-1 mt-3 origin-top"
            style={{
              background:
                "linear-gradient(to bottom, rgba(99,102,241,0.4), rgba(99,102,241,0.04))",
            }}
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.12 + 0.4, duration: 0.6 }}
          />
        )}
      </div>

      {/* Step content */}
      <div className="pb-12 md:pb-16 flex-1">
        <h3 className="font-heading font-semibold text-lg text-white mb-2">
          {step.title}
        </h3>
        <p className="text-sm text-white/45 leading-relaxed font-heading max-w-md">
          {step.description}
        </p>
      </div>
    </FadeIn>
  );
}

export default function Process() {
  return (
    <section
      id="process"
      className="section-padding bg-ink relative overflow-hidden"
      aria-labelledby="process-heading"
    >
      <Container>
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          {/* Left: sticky heading */}
          <div className="lg:sticky lg:top-32">
            <FadeIn>
              <span className="section-tag mb-6 inline-flex">Process</span>
              <h2
                id="process-heading"
                className="font-display text-3xl md:text-4xl lg:text-5xl font-medium text-gradient leading-tight mb-5"
              >
                From first call to live system, we move fast.
              </h2>
              <p className="text-base text-white/45 leading-relaxed font-heading mb-8">
                Our delivery process is built around speed, clarity, and zero
                surprises. You'll know exactly where things stand at every step.
              </p>
            </FadeIn>

            {/* Timeline card */}
            <FadeIn delay={0.2}>
              <div
                className="rounded-2xl p-6 border border-border space-y-4"
                style={{
                  background: "rgba(255,255,255,0.02)",
                  backdropFilter: "blur(20px)",
                }}
              >
                <span className="text-xs font-mono text-white/30 uppercase tracking-[0.12em]">
                  Typical timeline
                </span>
                <hr className="border-border" aria-hidden="true" />
                {TIMELINE_ITEMS.map((item, i) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, x: -12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 + 0.4 }}
                    className="flex items-center justify-between text-sm"
                  >
                    <span className="font-heading text-white/55">
                      {item.label}
                    </span>
                    <span className="font-mono text-xs text-accent-3">
                      {item.time}
                    </span>
                  </motion.div>
                ))}
              </div>
            </FadeIn>
          </div>

          {/* Right: steps */}
          <div className="flex flex-col">
            {PROCESS_STEPS.map((step, i) => (
              <ProcessStep
                key={step.number}
                step={step}
                index={i}
                isLast={i === PROCESS_STEPS.length - 1}
              />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
