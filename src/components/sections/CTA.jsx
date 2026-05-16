import { motion } from "framer-motion";
import Button from "@/components/ui/Button";

export default function CTA() {
  const scrollTo = (id) =>
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      id="contact"
      className="section-padding relative overflow-hidden"
      style={{ background: "#0f0f1a" }}
    >
      {/* Background glow */}
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] rounded-full opacity-20"
        style={{
          background: "radial-gradient(ellipse, #6366f1, transparent)",
          filter: "blur(120px)",
        }}
        aria-hidden="true"
      />

      <div className="mx-auto max-w-6xl px-5 md:px-8 lg:px-12 relative z-10">
        <div className="text-center flex flex-col items-center gap-8">
          {/* Eyebrow */}
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="section-tag"
          >
            Get Started
          </motion.span>

          {/* Headline */}
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-4xl md:text-5xl lg:text-6xl font-medium text-gradient leading-tight max-w-3xl"
          >
            Ready to put AI to work in your business?
          </motion.h2>

          {/* Sub */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-white/45 font-heading max-w-xl leading-relaxed"
          >
            Book a free 30-minute discovery call. We'll identify your top 3 AI
            opportunities and outline exactly what we'd build.
          </motion.p>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap gap-4 justify-center"
          >
            <Button
              variant="primary"
              size="xl"
              onClick={() => scrollTo("#contact")}
            >
              Book a free discovery call →
            </Button>
            <Button
              variant="ghost"
              size="xl"
              onClick={() => scrollTo("#portfolio")}
            >
              View our work
            </Button>
          </motion.div>

          {/* Trust strip */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.45 }}
            className="flex flex-wrap items-center justify-center gap-6 text-xs font-heading text-white/25"
          >
            {[
              "✦ No commitment required",
              "✦ 30-minute call",
              "✦ Free AI audit",
              "✦ Same-week availability",
            ].map((t) => (
              <span key={t}>{t}</span>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
