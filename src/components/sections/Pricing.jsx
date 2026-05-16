import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Container, SectionHeading, GlowCard, Button } from "@/components/ui";
import { PRICING_PLANS } from "@/constants/data";
import { staggerContainer, fadeUp } from "@/animations/variants";

/**
 * FIXES APPLIED:
 * - GlowCard, SectionHeading, Button imported from barrel @/components/ui
 * - PriceDisplay key now uses price value string (not reference)
 * - Billing toggle uses role="group" + aria-checked on switch correctly
 * - plan.badge position fixed: doesn't break out of rounded-2xl
 */

function PriceDisplay({ plan, annual }) {
  if (!plan.price.monthly) {
    return (
      <div className="font-display text-4xl font-medium text-gradient">
        Custom
      </div>
    );
  }

  const price = annual ? plan.price.annual : plan.price.monthly;
  const savings = plan.price.monthly - plan.price.annual;

  return (
    <div>
      <AnimatePresence mode="wait">
        <motion.div
          key={String(price)}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
          transition={{ duration: 0.2 }}
        >
          <span className="font-mono text-xs text-white/35 align-top mt-2 inline-block">
            $
          </span>
          <span className="font-display text-5xl font-medium text-gradient">
            {price.toLocaleString()}
          </span>
          <span className="font-heading text-sm text-white/35 ml-1">/mo</span>
        </motion.div>
      </AnimatePresence>
      {annual && (
        <div className="text-xs font-mono mt-1 text-teal-glow">
          Save ${savings.toLocaleString()}/mo on annual
        </div>
      )}
    </div>
  );
}

function PricingCard({ plan, annual }) {
  return (
    <motion.div variants={fadeUp} className="relative flex flex-col h-full">
      {/* Highlighted border glow */}
      {plan.highlighted && (
        <div
          className="absolute -inset-px rounded-2xl pointer-events-none z-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(99,102,241,0.35), transparent)",
          }}
          aria-hidden="true"
        />
      )}

      <GlowCard
        className={`flex flex-col gap-7 p-7 md:p-8 h-full relative z-10 ${
          plan.highlighted ? "border-border-accent" : ""
        }`}
        hover
      >
        {/* Popular badge */}
        {plan.badge && (
          <div
            className="absolute -top-3.5 left-1/2 -translate-x-1/2 z-20"
            aria-label={plan.badge}
          >
            <span className="px-4 py-1 rounded-full text-xs font-mono font-medium bg-accent text-white whitespace-nowrap shadow-lg shadow-accent/30">
              {plan.badge}
            </span>
          </div>
        )}

        {/* Plan name + description */}
        <div>
          <h3 className="font-heading font-semibold text-lg text-white mb-1">
            {plan.name}
          </h3>
          <p className="text-xs text-white/40 font-heading leading-relaxed">
            {plan.description}
          </p>
        </div>

        <PriceDisplay plan={plan} annual={annual} />

        <hr className="border-border" aria-hidden="true" />

        {/* Features */}
        <ul className="flex flex-col gap-3 flex-1 list-none" role="list">
          {plan.features.map((feature) => (
            <li
              key={feature}
              className="flex items-start gap-3 text-sm font-heading text-white/55"
            >
              <span
                className="mt-0.5 w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 text-[9px] font-bold"
                style={{
                  background: "rgba(15,255,192,0.12)",
                  color: "#0fffc0",
                }}
                aria-hidden="true"
              >
                ✓
              </span>
              {feature}
            </li>
          ))}
        </ul>

        <Button
          variant={plan.highlighted ? "primary" : "ghost"}
          size="lg"
          className="w-full rounded-xl"
          onClick={() =>
            document
              .querySelector("#contact")
              ?.scrollIntoView({ behavior: "smooth" })
          }
        >
          {plan.cta}
        </Button>
      </GlowCard>
    </motion.div>
  );
}

export default function Pricing() {
  const [annual, setAnnual] = useState(true);

  return (
    <section
      id="pricing"
      className="section-padding relative overflow-hidden"
      style={{ background: "#0f0f1a" }}
      aria-labelledby="pricing-heading"
    >
      {/* Background glow */}
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] rounded-full opacity-10 blur-5xl"
        style={{ background: "radial-gradient(ellipse, #6366f1, transparent)" }}
        aria-hidden="true"
      />

      <Container>
        <SectionHeading
          id="pricing-heading"
          eyebrow="Pricing"
          title="Transparent pricing, no surprises"
          subtitle="Project-based engagement — you own everything we build."
          className="mb-10"
        />

        {/* Billing toggle */}
        <div
          className="flex items-center justify-center gap-4 mb-12"
          role="group"
          aria-label="Billing period selection"
        >
          <button
            onClick={() => setAnnual(false)}
            className={`text-sm font-heading transition-colors ${
              !annual ? "text-white" : "text-white/35"
            }`}
            aria-pressed={!annual}
          >
            Monthly
          </button>

          <button
            role="switch"
            aria-checked={annual}
            aria-label="Toggle between monthly and annual billing"
            onClick={() => setAnnual((v) => !v)}
            className="relative w-12 h-6 rounded-full transition-colors duration-300"
            style={{
              background: annual ? "#6366f1" : "rgba(255,255,255,0.15)",
            }}
          >
            <motion.div
              className="absolute top-1 left-1 w-4 h-4 rounded-full bg-white shadow-sm"
              animate={{ x: annual ? 24 : 0 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            />
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setAnnual(true)}
              className={`text-sm font-heading transition-colors ${
                annual ? "text-white" : "text-white/35"
              }`}
              aria-pressed={annual}
            >
              Annual
            </button>
            <span
              className="text-[10px] font-mono px-2 py-0.5 rounded-full"
              style={{
                color: "#0fffc0",
                background: "rgba(15,255,192,0.1)",
                border: "1px solid rgba(15,255,192,0.2)",
              }}
            >
              Save 20%
            </span>
          </div>
        </div>

        {/* Cards */}
        <motion.div
          variants={staggerContainer(0.12)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch"
        >
          {PRICING_PLANS.map((plan) => (
            <PricingCard key={plan.name} plan={plan} annual={annual} />
          ))}
        </motion.div>

        {/* Trust strip */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="flex flex-wrap items-center justify-center gap-6 mt-10 text-xs font-heading text-white/25"
          aria-label="Guarantees"
        >
          {[
            "✦ No lock-in contracts",
            "✦ You own all IP",
            "✦ 30-day money-back",
            "✦ NDA on request",
          ].map((t) => (
            <span key={t}>{t}</span>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
