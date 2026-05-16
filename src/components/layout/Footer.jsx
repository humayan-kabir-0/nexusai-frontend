import { motion } from "framer-motion";
import { FOOTER_LINKS } from "@/constants/data";
import { FadeIn } from "@/components/animations/AnimationWrappers";
// src/components/layout/footer.jsx
const SOCIALS = [
  { label: "Twitter / X", href: "#", icon: "𝕏" },
  { label: "LinkedIn", href: "#", icon: "in" },
  { label: "GitHub", href: "#", icon: "⌥" },
];

function Divider() {
  return (
    <div
      className="h-px w-full"
      style={{
        background:
          "linear-gradient(90deg, transparent, rgba(255,255,255,0.08) 40%, rgba(255,255,255,0.08) 60%, transparent)",
      }}
      aria-hidden="true"
    />
  );
}

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="relative bg-[#12121e] border-t border-[rgba(255,255,255,0.07)] pt-16 pb-8 overflow-hidden"
      role="contentinfo"
    >
      {/* Ambient glow */}
      <div
        className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[200px] opacity-10"
        style={{
          background: "radial-gradient(ellipse, #6366f1, transparent)",
          filter: "blur(80px)",
        }}
        aria-hidden="true"
      />

      <div className="mx-auto max-w-6xl px-5 md:px-8 lg:px-12">
        {/* Top grid */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10 mb-14">
          {/* Brand column */}
          <FadeIn className="col-span-2">
            <div className="flex flex-col gap-5 max-w-xs">
              {/* Logo */}
              <a
                href="/"
                className="flex items-center gap-2.5 w-fit focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded"
                aria-label="NexusAI home"
              >
                <div className="relative w-7 h-7">
                  <div className="absolute inset-0 rounded-md bg-accent/20 rotate-45" />
                  <div className="absolute inset-1 rounded bg-accent rotate-12" />
                </div>
                <span className="font-heading font-semibold text-base text-white">
                  Nexus<span className="text-accent-3">AI</span>
                </span>
              </a>

              <p className="text-sm text-white/40 leading-relaxed font-heading">
                We build AI agents, automation systems, and intelligent products
                that transform how businesses operate.
              </p>

              {/* Newsletter */}
              <form
                onSubmit={(e) => e.preventDefault()}
                className="flex gap-2"
                aria-label="Newsletter signup"
              >
                <input
                  type="email"
                  placeholder="you@company.com"
                  className="flex-1 h-9 px-4 rounded-full text-sm font-heading bg-white/5 border border-[rgba(255,255,255,0.07)] text-white placeholder:text-white/25 focus:outline-none focus:border-accent/40 transition-colors"
                  aria-label="Email address"
                />
                <button
                  type="submit"
                  className="h-9 px-5 rounded-full text-sm font-heading bg-accent text-white hover:bg-accent-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  Join
                </button>
              </form>
            </div>
          </FadeIn>

          {/* Link columns */}
          {Object.entries(FOOTER_LINKS).map(([group, links], gi) => (
            <FadeIn key={group} delay={gi * 0.08}>
              <div>
                <h3 className="font-mono text-xs tracking-widest uppercase text-white/30 mb-4">
                  {group}
                </h3>
                <ul className="flex flex-col gap-2.5">
                  {links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="text-sm font-heading text-white/45 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>
          ))}
        </div>

        <Divider />

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8">
          <p className="text-xs font-heading text-white/25 text-center md:text-left">
            © {year} NexusAI. All rights reserved. Built in San Francisco.
          </p>

          {/* Social links */}
          <div
            className="flex items-center gap-3"
            aria-label="Social media links"
          >
            {SOCIALS.map((s) => (
              <motion.a
                key={s.label}
                href={s.href}
                aria-label={s.label}
                className="w-8 h-8 rounded-full border border-[rgba(255,255,255,0.07)] flex items-center justify-center text-white/35 hover:text-white hover:border-[rgba(255,255,255,0.15)] transition-all font-mono text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                {s.icon}
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

     

