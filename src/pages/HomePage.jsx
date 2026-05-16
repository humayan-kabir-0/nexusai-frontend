import { Helmet } from "react-helmet-async";
import { MotionWrapper } from "@/components/animations/AnimationWrappers";
import Contact from "@/components/sections/Contact";
import Hero from "@/components/sections/Hero";
import Services from "@/components/sections/Services";
import Features from "@/components/sections/Features";
import Process from "@/components/sections/Process";
import Portfolio from "@/components/sections/PortfolioSection";
import Testimonials from "@/components/sections/Testimonials";
import Pricing from "@/components/sections/Pricing";
import FAQ from "@/components/sections/FAQ";
import CTA from "@/components/sections/CTA";
// src/pages/Homepage.jsx
export default function HomePage() {
  return (
    <MotionWrapper>
      <Helmet>
        <title>NexusAI — Intelligent Automation Agency</title>
        <meta
          name="description"
          content="We build AI agents, automation systems, and intelligent products that transform businesses."
        />
      </Helmet>
      <Hero />
      <Services />
      <Features />
      <Contact />
      <Process />
      <Portfolio />
      <Testimonials />
      <Pricing />
      <FAQ />
      <CTA />
    </MotionWrapper>
  );
}
