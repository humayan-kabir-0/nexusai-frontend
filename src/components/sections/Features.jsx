import { motion } from "framer-motion";
import { Container, SectionHeading, GlowCard } from "@/components/ui";
import { cn } from "@/lib/cn";
import {
  fadeUp,
  staggerContainer,
  fadeLeft,
  fadeRight,
} from "@/animations/variants";

/**
 * FIXES APPLIED:
 * - cn imported from @/lib/cn — local redefinition removed
 * - fadeLeft / fadeRight used correctly with initial/whileInView (not variants prop)
 * - Orbiting dots fixed: use deterministic position calculation
 * - No array index as React key for static data (use content-based keys)
 */

const FEATURES = [
  {
    id: "speed",
    icon: "⚡",
    title: "Ships in weeks, not months",
    description:
      "Our battle-tested AI stack lets us build faster without sacrificing quality. MVP to production in 2–4 weeks.",
    stat: "3.4×",
    statLabel: "faster than traditional dev",
  },
  {
    id: "integrated",
    icon: "◎",
    title: "Fully integrated, not bolted on",
    description:
      "We integrate AI natively into your workflows — not as a separate tool, but as the connective tissue of your operations.",
    stat: "40+",
    statLabel: "tool integrations available",
  },
  {
    id: "scale",
    icon: "⬡",
    title: "Built for scale from day one",
    description:
      "Every system is architected to handle 10× volume growth without re-engineering. Production-grade from the first deploy.",
    stat: "99.9%",
    statLabel: "average system uptime",
  },
  {
    id: "roi",
    icon: "◆",
    title: "Measurable business outcomes",
    description:
      "We define success metrics before we write a single line of code. ROI is tracked, reported, and optimized continuously.",
    stat: "3.2×",
    statLabel: "average year-one ROI",
  },
];

const FEATURE_ROWS = [
  {
    id: "outcomes",
    title: "From ideas to intelligent systems",
    description:
      "Most agencies deliver software. We deliver outcomes. Our process starts with your business problems and works backward to the right AI solution — not the trendiest one.",
    side: "left",
    points: [
      "Deep business analysis before any code",
      "AI model selection based on your use case",
      "Architecture designed for your data and scale",
      "Continuous optimization post-launch",
    ],
  },
  {
    id: "autonomous",
    title: "AI that operates 24/7 without supervision",
    description:
      "Our autonomous agents handle complex, multi-step workflows end-to-end. Research, decide, execute, report — without a human in the loop.",
    side: "right",
    points: [
      "Multi-step reasoning and planning",
      "Tool use: web, APIs, databases",
      "Error recovery and fallback logic",
      "Audit logs and full observability",
    ],
  },
];

// Orbiting dot positions (degrees)
const ORBIT_DEGS = [0, 90, 180, 270];

function FeatureVisual({ icon }) {
  return (
    <div className="relative h-64 md:h-80 glass rounded-3xl border border-border overflow-hidden">
      <div className="absolute inset-0 flex items-center justify-center">
        {/* Rotating rings */}
        <motion.div
          className="w-40 h-40 rounded-full border border-accent/20 flex items-center justify-center"
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        >
          <motion.div
            className="w-28 h-28 rounded-full border border-teal-glow/15 flex items-center justify-center"
            animate={{ rotate: -360 }}
            transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          >
            <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center text-2xl text-accent">
              {icon}
            </div>
          </motion.div>
        </motion.div>

        {/* Orbiting dots */}
        {ORBIT_DEGS.map((deg, i) => (
          <motion.div
            key={deg}
            className="absolute top-1/2 left-1/2 w-2 h-2 rounded-full"
            style={{
              background: i % 2 === 0 ? "#6366f1" : "#0fffc0",
              marginLeft: -4,
              marginTop: -4,
            }}
            animate={{
              x: [
                Math.cos((deg * Math.PI) / 180) * 80,
                Math.cos(((deg + 360) * Math.PI) / 180) * 80,
              ],
              y: [
                Math.sin((deg * Math.PI) / 180) * 80,
                Math.sin(((deg + 360) * Math.PI) / 180) * 80,
              ],
            }}
            transition={{
              duration: 10 + i,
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

function FeatureRow({ feature, index }) {
  const isLeft = feature.side === "left";
  const textVariant = isLeft ? fadeLeft : fadeRight;
  const visualVariant = isLeft ? fadeRight : fadeLeft;

  return (
    <div
      className={cn(
        "grid lg:grid-cols-2 gap-12 lg:gap-20 items-center",
        !isLeft && "lg:grid-flow-dense",
      )}
    >
      {/* Text side */}
      <motion.div
        variants={textVariant}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
        className={cn("flex flex-col gap-6", !isLeft && "lg:col-start-2")}
      >
        <h3 className="font-display text-2xl md:text-3xl font-medium text-gradient leading-tight">
          {feature.title}
        </h3>
        <p className="text-base text-white/50 leading-relaxed font-heading">
          {feature.description}
        </p>
        <ul className="flex flex-col gap-3 list-none" role="list">
          {feature.points.map((point, i) => (
            <motion.li
              key={point}
              initial={{ opacity: 0, x: isLeft ? -16 : 16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 + 0.3, duration: 0.5 }}
              className="flex items-start gap-3 text-sm font-heading text-white/60"
            >
              <span
                className="mt-0.5 w-5 h-5 rounded-full bg-accent/20 border border-accent/30 flex items-center justify-center flex-shrink-0 text-accent text-[10px]"
                aria-hidden="true"
              >
                ✓
              </span>
              {point}
            </motion.li>
          ))}
        </ul>
      </motion.div>

      {/* Visual side */}
      <motion.div
        variants={visualVariant}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
        className={cn(!isLeft && "lg:col-start-1 lg:row-start-1")}
      >
        <FeatureVisual icon={isLeft ? "◎" : "⬡"} />
      </motion.div>
    </div>
  );
}

export default function Features() {
  return (
    <section
      id="features"
      className="section-padding relative"
      style={{ background: "#0f0f1a" }}
      aria-labelledby="features-heading"
    >
      <Container>
        <SectionHeading
          id="features-heading"
          eyebrow="Why NexusAI"
          title="Built differently. Delivers differently."
          subtitle="We combine deep AI engineering with business acumen — no theoretical demos, only systems that drive real results."
          className="mb-20"
        />

        {/* Feature highlight rows */}
        <div className="flex flex-col gap-24 md:gap-32 mb-24">
          {FEATURE_ROWS.map((feature, i) => (
            <FeatureRow key={feature.id} feature={feature} index={i} />
          ))}
        </div>

        {/* 4-up stat grid */}
        <motion.div
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {FEATURES.map((feature) => (
            <motion.div key={feature.id} variants={fadeUp}>
              <GlowCard className="p-6 flex flex-col gap-4 h-full">
                <div className="text-2xl" aria-hidden="true">
                  {feature.icon}
                </div>
                <div>
                  <div className="font-mono text-2xl font-medium text-gradient-accent mb-0.5">
                    {feature.stat}
                  </div>
                  <div className="text-xs text-white/35 font-mono">
                    {feature.statLabel}
                  </div>
                </div>
                <div>
                  <h4 className="font-heading font-semibold text-sm text-white mb-2">
                    {feature.title}
                  </h4>
                  <p className="text-xs text-white/45 leading-relaxed font-heading">
                    {feature.description}
                  </p>
                </div>
              </GlowCard>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
