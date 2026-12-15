"use client";

import React, { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { Reveal } from "@/components/ui/Reveal";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { scrollToSection } from "@/lib/scrollToSection";

interface FinalCtaSectionProps {
  onStartProject: () => void;
}

export function FinalCtaSection({ onStartProject }: FinalCtaSectionProps) {
  const reduced = useReducedMotion();
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const markY = useTransform(scrollYProgress, [0, 1], [35, -35]);
  const markRotate = useTransform(scrollYProgress, [0, 1], [-4, 4]);

  return (
    <section
      ref={containerRef}
      id="contact"
      className="section-perf relative py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <SpotlightCard
            spotlightColor="rgba(201, 106, 68, 0.24)"
            className="rounded-[2.5rem] border border-terracotta/30 bg-[#1E1E1B] px-8 py-20 text-[#F7F4EC] shadow-[0_36px_90px_-38px_rgba(0,0,0,0.68)] sm:px-14 sm:py-24 lg:px-20 lg:py-28"
          >
            {/* Ambient Terracotta & Olive Glows (zero-blur radial gradients) */}
            <div className="glow-terracotta-radial pointer-events-none absolute -left-24 -top-24 h-96 w-96 rounded-full" />
            <div className="glow-olive-radial pointer-events-none absolute -bottom-28 right-10 h-96 w-96 rounded-full" />

            {/* Parallax Official Sculptural AYVOR A Mark */}
            <motion.img
              src="/brand/ayvor-mark.png"
              alt=""
              aria-hidden="true"
              style={reduced ? undefined : { y: markY, rotate: markRotate }}
              className="pointer-events-none absolute -bottom-6 -right-8 w-65 opacity-[0.18] drop-shadow-[0_24px_48px_rgba(201,106,68,0.35)] sm:right-6 sm:w-90 lg:w-105"
            />

            <div className="relative z-10 max-w-3xl">
              <div className="inline-flex items-center gap-3">
                <span className="h-[1.5px] w-8 bg-terracotta" />
                <span className="font-ui text-[11px] font-semibold uppercase tracking-[0.26em] text-terracotta-soft">
                  Engineered for Impact.
                </span>
              </div>

              <h2 className="mt-7 font-serif text-4xl leading-[1.04] tracking-[-0.02em] text-[#F7F4EC] sm:text-6xl lg:text-[4.65rem]">
                Let&apos;s Engineer{" "}
                <span className="italic text-gradient-accent">
                  What&apos;s Next.
                </span>
              </h2>

              <p className="mt-7 max-w-xl text-base leading-[1.8] text-[#F7F4EC]/80 sm:text-lg">
                Have a product idea, a complex business challenge, or an
                opportunity to build something intelligent? Let&apos;s turn it
                into a real-world solution.
              </p>

              <div className="mt-11 flex flex-wrap items-center gap-4">
                <MagneticButton
                  onClick={onStartProject}
                  className="group inline-flex items-center gap-3 rounded-full bg-terracotta px-8 py-4 font-ui text-xs font-semibold uppercase tracking-[0.18em] text-[#F7F4EC] shadow-[0_18px_40px_-14px_rgba(201,106,68,0.55)] transition-colors duration-300 hover:bg-[#F7F4EC] hover:text-[#1E1E1B]"
                >
                  <span>Start a Conversation</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </MagneticButton>

                <MagneticButton
                  onClick={() => scrollToSection("solutions")}
                  className="group inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-[#F7F4EC]/25 bg-[#F7F4EC]/6 px-8 py-4 font-ui text-xs font-semibold uppercase tracking-[0.18em] text-[#F7F4EC] transition-colors duration-300 hover:border-[#F7F4EC] hover:bg-[#F7F4EC]/12"
                >
                  <span>Explore Our Capabilities</span>
                  <ArrowDownRight className="h-4 w-4 text-terracotta-soft transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </MagneticButton>
              </div>
            </div>
          </SpotlightCard>
        </Reveal>
      </div>
    </section>
  );
}
