import { motion } from "framer-motion";
import { Container, SectionHeading, GlowCard } from "@/components/ui";
import { SERVICES } from "@/constants/data";
import { staggerContainer, fadeUp } from "@/animations/variants";

function ServiceCard({ service }) {
  return (
    <motion.article variants={fadeUp} className="group">
      <GlowCard className="h-full p-6 md:p-7 flex flex-col gap-5">
        {/* Icon */}
        <div
          className={`w-12 h-12 rounded-xl bg-gradient-to-br ${service.gradient}
            flex items-center justify-center text-xl
            border border-white/5
            transition-transform duration-300 group-hover:scale-110`}
          style={{ color: service.accent }}
          aria-hidden="true"
        >
          {service.icon}
        </div>

        {/* Content */}
        <div className="flex flex-col gap-2 flex-1">
          <h3 className="font-heading font-semibold text-base text-white group-hover:text-accent-3 transition-colors duration-200">
            {service.title}
          </h3>
          <p className="text-sm text-white/45 leading-relaxed font-heading">
            {service.description}
          </p>
        </div>

        {/* Tags */}
        <ul
          className="flex flex-wrap gap-1.5 mt-auto list-none"
          role="list"
          aria-label="Technologies"
        >
          {service.tags.map((tag) => (
            <li
              key={tag}
              className="px-2 py-0.5 rounded text-[10px] font-mono tracking-wide text-white/35 bg-white/5 border border-border"
            >
              {tag}
            </li>
          ))}
        </ul>
      </GlowCard>
    </motion.article>
  );
}

export default function Services() {
  return (
    <section
      id="services"
      className="section-padding bg-ink relative overflow-hidden"
      aria-labelledby="services-heading"
    >
      {/* Top accent line */}
      <div
        className="absolute top-0 inset-x-0 h-px pointer-events-none"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(99,102,241,0.4), transparent)",
        }}
        aria-hidden="true"
      />

      <Container>
        <SectionHeading
          id="services-heading"
          eyebrow="Services"
          title="AI solutions for every layer of your business"
          subtitle="From autonomous agents to complete AI SaaS platforms — we engineer intelligent systems that scale."
          className="mb-14"
        />

        <motion.div
          variants={staggerContainer(0.07, 0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {SERVICES.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </motion.div>

        {/* CTA nudge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4 text-center"
        >
          <p className="text-sm text-white/40 font-heading">
            Not sure which solution fits? We'll figure it out together.
          </p>
          <button
            onClick={() =>
              document
                .querySelector("#contact")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="text-sm font-heading text-accent-3 hover:text-accent-2 transition-colors underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded"
          >
            Let's talk →
          </button>
        </motion.div>
      </Container>
    </section>
  );
}
