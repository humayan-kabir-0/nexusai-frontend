import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { FAQ_ITEMS } from "@/constants/data";
import { FadeIn } from "@/components/animations/AnimationWrappers";

function FAQItem({ item, index }) {
  const [open, setOpen] = useState(false);
  return (
    <FadeIn delay={index * 0.06}>
      <div className="border-b border-[rgba(255,255,255,0.07)]">
        <button
          onClick={() => setOpen((v) => !v)}
          className="w-full flex items-center justify-between gap-6 py-6 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded"
          aria-expanded={open}
        >
          <span className="font-heading font-medium text-base text-white/80 leading-snug">
            {item.question}
          </span>
          <motion.span
            animate={{ rotate: open ? 45 : 0 }}
            transition={{ duration: 0.3 }}
            className="flex-shrink-0 w-6 h-6 rounded-full border border-[rgba(255,255,255,0.12)] flex items-center justify-center text-white/40 text-sm"
            aria-hidden="true"
          >
            +
          </motion.span>
        </button>
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden"
            >
              <p className="pb-6 text-sm text-white/50 font-heading leading-relaxed max-w-2xl">
                {item.answer}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </FadeIn>
  );
}

export default function FAQ() {
  return (
    <section id="faq" className="section-padding bg-ink">
      <Container size="sm">
        <SectionHeading
          eyebrow="FAQ"
          title="Questions we get asked"
          className="mb-14"
        />
        <div role="list">
          {FAQ_ITEMS.map((item, i) => (
            <FAQItem key={i} item={item} index={i} />
          ))}
        </div>
      </Container>
    </section>
  );
}
