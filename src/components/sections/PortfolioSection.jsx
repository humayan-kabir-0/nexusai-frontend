import { motion } from 'framer-motion';
import GlowCard from '@/components/ui/GlowCard';
import SectionHeading from '@/components/ui/SectionHeading';
import Container from '@/components/ui/Container';
import { PORTFOLIO } from '@/constants/data';
import { staggerContainer, fadeUp } from '@/animations/variants';

function CaseCard({ project }) {
  return (
    <motion.div variants={fadeUp} className="group">
      <GlowCard className="h-full flex flex-col gap-6 p-7 md:p-8">
        {/* Header */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="font-mono text-[10px] tracking-widest uppercase text-white/30 block mb-1">
              {project.tag}
            </span>
            <h3 className="font-heading font-semibold text-base text-white">
              {project.client}
            </h3>
            <span className="text-xs text-white/35 font-heading">{project.industry}</span>
          </div>
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center text-lg font-mono flex-shrink-0"
            style={{ background: `${project.accent}18`, color: project.accent }}
            aria-hidden="true"
          >
            ◈
          </div>
        </div>

        {/* Pull-quote headline */}
        <h4
          className="font-display italic text-xl leading-tight"
          style={{ color: project.accent }}
        >
          "{project.headline}"
        </h4>

        {/* Description */}
        <p className="text-sm text-white/45 leading-relaxed font-heading flex-1">
          {project.description}
        </p>

        {/* Metrics */}
        <div className="grid grid-cols-3 gap-4 pt-4 border-t border-[rgba(255,255,255,0.07)]">
          {project.metrics.map((m) => (
            <div key={m.label}>
              <div className="font-mono text-lg font-medium" style={{ color: project.accent }}>
                {m.value}
              </div>
              <div className="text-[10px] text-white/30 font-mono leading-tight mt-0.5">
                {m.label}
              </div>
            </div>
          ))}
        </div>
      </GlowCard>
    </motion.div>
  );
}

export default function Portfolio() {
  return (
    <section id="portfolio" className="section-padding relative" style={{ background: '#0f0f1a' }}>
      <Container>
        <SectionHeading
          eyebrow="Case Studies"
          title="Real results from real AI systems"
          subtitle="Every engagement starts with your metrics. Here's how we've moved the needle."
          className="mb-14"
        />

        <motion.div
          variants={staggerContainer(0.12, 0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {PORTFOLIO.map((project) => (
            <CaseCard key={project.id} project={project} />
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center mt-10"
        >
          <span className="text-sm text-white/30 font-heading">
            These are 3 of 120+ deployments.{' '}
            <button
              onClick={() =>
                document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
              }
              className="text-accent-3 hover:text-accent-2 underline underline-offset-4 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded"
            >
              Let's talk →
            </button>
          </span>
        </motion.div>
      </Container>
    </section>
  );
}