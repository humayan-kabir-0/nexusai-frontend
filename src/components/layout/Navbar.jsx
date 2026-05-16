import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { NAV_LINKS } from "@/constants/data";
import { useScrollProgress } from "@/hooks/useScrollProgress";
import Button from "@/components/ui/Button";
import { cn } from "@/lib/cn";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const progress = useScrollProgress();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const handleNavClick = (href) => {
    setMobileOpen(false);
    if (href.startsWith("#")) {
      const el = document.querySelector(href);
      el?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      {/* ── Scroll Progress Bar ── */}
      <motion.div
        className="fixed top-0 left-0 z-50 h-[2px] origin-left"
        style={{
          scaleX: progress,
          background: "linear-gradient(90deg, #6366f1, #0fffc0)",
        }}
        aria-hidden="true"
      />

      {/* ── Header ── */}
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className={cn(
          "fixed top-0 left-0 right-0 z-40 transition-all duration-500",
          scrolled
            ? "backdrop-blur-xl bg-white/[0.03] border-b border-[rgba(255,255,255,0.07)] py-3"
            : "bg-transparent py-5",
        )}
        role="banner"
      >
        <div className="mx-auto max-w-6xl px-5 md:px-8 lg:px-12 flex items-center justify-between">
          {/* Logo */}
          <a
            href="/"
            className="flex items-center gap-2.5 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-lg"
            aria-label="NexusAI — home"
          >
            <div className="relative w-8 h-8">
              <div className="absolute inset-0 rounded-lg bg-accent/20 rotate-45 group-hover:rotate-[55deg] transition-transform duration-500" />
              <div className="absolute inset-1.5 rounded-md bg-accent rotate-12 group-hover:rotate-[20deg] transition-transform duration-500" />
            </div>
            <span className="font-heading font-semibold text-lg text-white tracking-tight">
              Nexus<span className="text-accent-3">AI</span>
            </span>
          </a>

          {/* Desktop Nav Links */}
          <nav
            className="hidden md:flex items-center gap-1"
            aria-label="Main navigation"
          >
            {NAV_LINKS.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className="px-4 py-2 text-sm font-heading text-white/55 hover:text-white rounded-lg hover:bg-white/5 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Desktop CTAs */}
          <div className="hidden md:flex items-center gap-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => handleNavClick("#contact")}
            >
              Log in
            </Button>
            <Button
              variant="primary"
              size="sm"
              onClick={() => handleNavClick("#contact")}
            >
              Book a call →
            </Button>
          </div>

          {/* Mobile Hamburger */}
          <motion.button
            className="md:hidden w-10 h-10 flex items-center justify-center rounded-lg hover:bg-white/5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            whileTap={{ scale: 0.9 }}
          >
            <div className="flex flex-col gap-[5px]">
              <motion.span
                className="block w-5 h-0.5 bg-white rounded-full origin-center"
                animate={
                  mobileOpen ? { rotate: 45, y: 6.5 } : { rotate: 0, y: 0 }
                }
                transition={{ duration: 0.3 }}
              />
              <motion.span
                className="block w-5 h-0.5 bg-white rounded-full"
                animate={
                  mobileOpen ? { opacity: 0, x: -8 } : { opacity: 1, x: 0 }
                }
                transition={{ duration: 0.2 }}
              />
              <motion.span
                className="block w-5 h-0.5 bg-white rounded-full origin-center"
                animate={
                  mobileOpen ? { rotate: -45, y: -6.5 } : { rotate: 0, y: 0 }
                }
                transition={{ duration: 0.3 }}
              />
            </div>
          </motion.button>
        </div>
      </motion.header>

      {/* ── Mobile Menu ── */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-30 pt-20 backdrop-blur-2xl bg-[rgba(8,8,15,0.92)] md:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
          >
            <nav className="flex flex-col items-center justify-center h-full gap-8 pb-24">
              {NAV_LINKS.map((link, i) => (
                <motion.button
                  key={link.href}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: i * 0.07 + 0.1,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  onClick={() => handleNavClick(link.href)}
                  className="font-display italic text-4xl sm:text-5xl text-white/75 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded"
                >
                  {link.label}
                </motion.button>
              ))}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.45 }}
                className="mt-4"
              >
                <Button
                  variant="primary"
                  size="lg"
                  onClick={() => handleNavClick("#contact")}
                >
                  Book a call →
                </Button>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
