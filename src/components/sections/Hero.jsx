// src/Components/sections/Hero.jsx
import { motion } from "framer-motion";
import { Button, Container, Badge } from "@/components/ui";
import SplineScene from "@/spline/SplineScene";
import { staggerContainer, fadeUp, fadeIn } from "@/animations/variants";
import { STATS } from "@/constants/data";


/**
 * Hero section.
 */

const HERO_WORDS = ["Build", "Ship", "Scale"];

// Spline scene URL — replace with actual scene URL when available
const SPLINE_SCENE_URL = null; // e.g. "https://prod.spline.design/xxx/scene.splinecode"

function scrollTo(selector) {
  document.querySelector(selector)?.scrollIntoView({ behavior: "smooth" });
}

export default function Hero() {
  return (
    <section
      className="relative min-h-screen flex flex-col overflow-hidden"
      aria-label="Hero"
    >
      {/* ── Background ── */}
      <div className="absolute inset-0 bg-ink" aria-hidden="true">
        {/* Subtle grid */}
        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)
            `,
            backgroundSize: "60px 60px",
          }}
        />
        {/* Ambient glow — left */}
        <motion.div
          className="absolute -top-1/4 -left-1/4 w-[800px] h-[800px] rounded-full blur-5xl pointer-events-none"
          style={{
            background:
              "radial-gradient(circle, rgba(99,102,241,0.22), transparent 65%)",
          }}
          animate={{ scale: [1, 1.05, 1], opacity: [0.5, 0.7, 0.5] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        {/* Ambient glow — right */}
        <motion.div
          className="absolute -bottom-1/4 -right-1/4 w-[700px] h-[700px] rounded-full blur-5xl pointer-events-none"
          style={{
            background:
              "radial-gradient(circle, rgba(15,255,192,0.12), transparent 65%)",
          }}
          animate={{ scale: [1, 1.08, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2,
          }}
        />
      </div>

      {/* ── Main content ── */}
      <div className="relative z-10 flex-1 flex items-center pt-24 md:pt-32">
        <Container className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center py-16">
          {/* Left: text */}
          <motion.div
            variants={staggerContainer(0.1, 0.2)}
            initial="hidden"
            animate="visible"
            className="flex flex-col gap-7"
          >
            {/* Badge */}
            <motion.div variants={fadeUp}>
              <Badge className="border-accent/30 bg-accent/10 text-accent-3">
                <span
                  className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-pulse"
                  aria-hidden="true"
                />
                AI Agency — Now accepting Q3 clients
              </Badge>
            </motion.div>

            {/* Headline */}
            <motion.div variants={fadeUp}>
              <h1 className="font-display text-5xl sm:text-6xl md:text-7xl leading-[1.04] font-medium text-gradient">
                {HERO_WORDS.map((word) => (
                  <span key={word}>{word} </span>
                ))}
                <br />
                <em className="font-display not-italic text-gradient-accent">
                  That Works.
                </em>
              </h1>
            </motion.div>

            {/* Sub-headline */}
            <motion.p
              variants={fadeUp}
              className="text-lg md:text-xl text-white/50 leading-relaxed max-w-lg font-heading font-light"
            >
              AI agents, intelligent automation, and custom AI products —
              engineered for businesses that want to move faster without growing
              headcount.
            </motion.p>

            {/* CTAs */}
            <motion.div variants={fadeUp} className="flex flex-wrap gap-4">
              <Button
                variant="primary"
                size="lg"
                onClick={() => scrollTo("#contact")}
              >
                Book a discovery call
                <span aria-hidden="true"> →</span>
              </Button>
              <Button
                variant="ghost"
                size="lg"
                onClick={() => scrollTo("#portfolio")}
              >
                See our work
              </Button>
            </motion.div>

            {/* Stats strip */}
            <motion.dl
              variants={fadeIn}
              className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-border"
            >
              {STATS.map((stat) => (
                <div key={stat.label} className="flex flex-col gap-0.5">
                  <dt className="order-2 text-xs text-white/35 font-heading leading-tight">
                    {stat.label}
                  </dt>
                  <dd className="order-1 font-mono text-xl font-medium text-gradient-accent">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </motion.dl>
          </motion.div>

          {/* Right: 3D scene */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="relative hidden lg:block"
            aria-hidden="true"
          >
            <div className="relative h-[500px]">
              {/* Spline scene (lazy loaded, falls back to animated placeholder) */}
              <SplineScene
                sceneUrl={SPLINE_SCENE_URL}
                containerClassName="absolute inset-0"
              />

              {/* Floating glass card 1 — top-left, leads metric */}
              <motion.div
                className="absolute top-8 -left-6 glass rounded-2xl p-4 w-52 z-10 border border-border"
                animate={{ y: [0, -10, 0] }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-8 h-8 rounded-lg bg-teal-400/20 flex items-center justify-center text-teal-400 text-sm">
                    ⬡
                  </div>
                  <span className="text-xs font-mono text-white/50">
                    AI Agent Active
                  </span>
                </div>
                <div className="text-lg font-mono font-medium text-white">
                  3,247
                </div>
                <div className="text-xs text-white/35">
                  leads processed today
                </div>
                {/* Progress bar */}
                <div className="mt-2 h-1 rounded-full bg-white/5 overflow-hidden">
                  <motion.div
                    className="h-full rounded-full bg-teal-400"
                    initial={{ width: "0%" }}
                    animate={{ width: "78%" }}
                    transition={{ delay: 1.2, duration: 1.5, ease: "easeOut" }}
                  />
                </div>
              </motion.div>

              {/* Floating card 2 — bottom-right, ticket resolved */}
              <motion.div
                className="absolute bottom-16 -right-4 glass rounded-2xl p-4 w-48 z-10 border border-border"
                animate={{ y: [0, 10, 0] }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1,
                }}
              >
                <div className="flex items-center gap-2 mb-2.5">
                  <div className="w-2 h-2 rounded-full bg-teal-400 animate-pulse" />
                  <span className="text-xs font-mono text-white/40">
                    Automation live
                  </span>
                </div>
                <div className="text-sm font-heading text-white/70">
                  Ticket resolved
                </div>
                <div className="text-xs text-white/40 mt-0.5">
                  0.8s response time
                </div>
                {/* Activity bars */}
                <div
                  className="mt-3 flex gap-1"
                  role="img"
                  aria-label="Activity bars"
                >
                  {[0.3, 0.7, 0.5, 1, 0.6].map((delay, i) => (
                    <motion.div
                      key={i}
                      className="flex-1 h-1 rounded-full bg-accent/40"
                      animate={{ opacity: [0.3, 1, 0.3] }}
                      transition={{
                        duration: 1.5,
                        repeat: Infinity,
                        delay: delay,
                      }}
                    />
                  ))}
                </div>
              </motion.div>

              {/* Floating card 3 — middle-right, conversion */}
              <motion.div
                className="absolute top-1/2 -right-8 -translate-y-1/2 glass rounded-xl px-4 py-3 z-10 border border-border"
                animate={{ y: [0, -8, 0] }}
                transition={{
                  duration: 7,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.5,
                }}
              >
                <div className="text-xs font-mono text-white/40 mb-1">
                  Conversion rate
                </div>
                <div className="text-2xl font-mono font-medium text-gradient-accent">
                  98.2%
                </div>
              </motion.div>
            </div>
          </motion.div>
        </Container>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="relative z-10 flex justify-center pb-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
        aria-hidden="true"
      >
        <motion.button
          className="flex flex-col items-center gap-2 text-white/25 hover:text-white/50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded"
          onClick={() => scrollTo("#services")}
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          aria-label="Scroll to services"
        >
          <span className="font-mono text-[10px] tracking-[0.18em] uppercase">
            Scroll
          </span>
          <div className="w-px h-8 bg-gradient-to-b from-white/20 to-transparent" />
        </motion.button>
      </motion.div>
    </section>
  );
}







