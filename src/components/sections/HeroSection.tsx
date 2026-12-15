"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowDown, ArrowDownRight, ArrowUpRight } from "lucide-react";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { scrollToSection } from "@/lib/scrollToSection";
import { HeroArchitecturalVisual } from "./HeroArchitecturalVisual";

interface HeroSectionProps {
  onStartProject: () => void;
}

const rotatingPhrases = [
  "Intelligent Products",
  "On-Device AI Systems",
  "Cloud & Hybrid Architectures",
  "Complete Engineering",
];

export function HeroSection({ onStartProject }: HeroSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const [phraseIndex, setPhraseIndex] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const interval = window.setInterval(() => {
      setPhraseIndex((prev) => (prev + 1) % rotatingPhrases.length);
    }, 2800);
    return () => window.clearInterval(interval);
  }, [prefersReducedMotion]);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const visualY = useTransform(scrollYProgress, [0, 1], [0, 64]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 24]);

  const fadeUp = (delay: number) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          animate: { opacity: 1, y: 0 },
          transition: {
            duration: 0.78,
            delay,
            ease: [0.22, 1, 0.36, 1] as const,
          },
        };

  const wordReveal = (delay: number) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { y: "110%", opacity: 0 },
          animate: { y: "0%", opacity: 1 },
          transition: {
            duration: 0.85,
            delay,
            ease: [0.22, 1, 0.36, 1] as const,
          },
        };

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative flex min-h-screen flex-col justify-center overflow-hidden pt-32 pb-16 lg:pt-36 lg:pb-20"
    >
      <div className="pointer-events-none absolute inset-0 bg-architectural-grid opacity-50" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-140 w-240 -translate-x-1/2 rounded-full opacity-55"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(201,106,68,0.16) 0%, rgba(107,122,87,0.06) 45%, transparent 72%)",
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 lg:px-10">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Column */}
          <motion.div
            style={prefersReducedMotion ? undefined : { y: textY }}
            className="lg:col-span-7"
          >
            {/* Pulsing Live Status Pill */}
            <motion.div
              {...fadeUp(0.1)}
              className="inline-flex items-center gap-2.5 rounded-full border border-charcoal/12 bg-ivory-light/85 px-4 py-2 shadow-sm backdrop-blur-md"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-terracotta opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-terracotta" />
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-charcoal-muted sm:text-[11px]">
                ENGINEERING INTELLIGENCE INTO TECHNOLOGY.
              </span>
            </motion.div>

            {/* Kinetic Masked Editorial Headline */}
            <h1 className="mt-7 font-serif text-[3.35rem] leading-[1.01] tracking-[-0.028em] text-charcoal sm:text-[4.65rem] lg:text-[5.5rem]">
              <span className="block overflow-hidden pb-1">
                <motion.span {...wordReveal(0.18)} className="block">
                  Engineered
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-2">
                <motion.span {...wordReveal(0.3)} className="block italic">
                  for <span className="text-gradient-accent">Impact.</span>
                </motion.span>
              </span>
            </h1>

            {/* Signature Rotating Blur-Morphing Subheadline */}
            <motion.div
              {...fadeUp(0.38)}
              className="mt-6 flex flex-wrap items-baseline gap-x-3 gap-y-1 font-ui text-xl font-medium text-charcoal-muted sm:text-2xl md:text-[1.7rem]"
            >
              <span className="shrink-0">Crafting</span>
              <div className="relative inline-flex min-h-[2.4rem] items-baseline overflow-hidden py-1">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={rotatingPhrases[phraseIndex]}
                    initial={
                      prefersReducedMotion
                        ? { opacity: 1 }
                        : { opacity: 0, y: 18, scale: 0.98 }
                    }
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={
                      prefersReducedMotion
                        ? { opacity: 0 }
                        : { opacity: 0, y: -18, scale: 0.98 }
                    }
                    transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                    className="inline-block border-b-2 border-terracotta/75 pb-0.5 font-semibold text-charcoal will-change-transform"
                  >
                    {rotatingPhrases[phraseIndex]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </motion.div>

            <motion.p
              {...fadeUp(0.46)}
              className="mt-5 max-w-xl text-base leading-[1.8] text-charcoal-muted sm:text-[17px]"
            >
              <span className="font-medium text-charcoal">
                Intelligent Products. Complete Engineering.
              </span>{" "}
              We design, engineer, and scale powerful digital products —
              embedding intelligence at every layer, from software architecture
              to on-device AI.
            </motion.p>

            <motion.div
              {...fadeUp(0.54)}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <MagneticButton
                onClick={onStartProject}
                className="group relative inline-flex items-center gap-3 rounded-full bg-terracotta px-8 py-4 font-ui text-xs font-semibold uppercase tracking-[0.18em] text-[#F7F4EC] shadow-[0_18px_40px_-14px_rgba(201,106,68,0.58)] transition-all duration-300 hover:bg-terracotta-dark"
              >
                <span>Let&apos;s Build Something</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </MagneticButton>

              <MagneticButton
                onClick={() => scrollToSection("solutions")}
                className="group inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-charcoal/20 bg-ivory-light/80 px-7 py-4 font-ui text-xs font-semibold uppercase tracking-[0.18em] text-charcoal backdrop-blur-sm transition-all duration-300 hover:border-terracotta hover:text-terracotta"
              >
                <span>Explore Our Capabilities</span>
                <ArrowDownRight className="h-4 w-4 text-terracotta transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </MagneticButton>
            </motion.div>

            <motion.div
              {...fadeUp(0.64)}
              className="mt-12 flex flex-col gap-3 border-t border-charcoal/10 pt-7 sm:flex-row sm:items-center sm:gap-8"
            >
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-olive">
                Intelligence Built Into Real Products.
              </span>
              <span className="hidden h-3 w-px bg-charcoal/15 sm:block" />
              <span className="font-sans text-xs text-charcoal-soft">
                Cloud AI · On-Device AI · Hybrid Systems · Full-Lifecycle
                Engineering
              </span>
            </motion.div>
          </motion.div>

          {/* Right Interactive 3D Architectural Visual Column */}
          <motion.div
            {...fadeUp(0.24)}
            style={prefersReducedMotion ? undefined : { y: visualY }}
            className="flex justify-center lg:col-span-5 lg:justify-end"
          >
            <HeroArchitecturalVisual />
          </motion.div>
        </div>

        {/* Scroll Cue */}
        <motion.div
          {...fadeUp(0.78)}
          className="mt-14 hidden items-center justify-between border-t border-charcoal/10 pt-6 lg:flex"
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-charcoal-soft">
            00 // AYVOR — Integrated Software &amp; AI Engineering
          </span>
          <button
            type="button"
            onClick={() => scrollToSection("about")}
            className="group inline-flex cursor-pointer items-center gap-2 font-mono text-[10px] uppercase tracking-[0.24em] text-charcoal-muted transition-colors hover:text-terracotta"
          >
            <span>Scroll to Explore</span>
            <motion.span
              animate={prefersReducedMotion ? undefined : { y: [0, 3, 0] }}
              transition={{
                duration: 1.8,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <ArrowDown className="h-3.5 w-3.5 text-terracotta" />
            </motion.span>
          </button>
        </motion.div>
      </div>
    </section>
  );
}
