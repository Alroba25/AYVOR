"use client";

import React, { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

interface ProcessStep {
  number: string;
  title: string;
  summary: string;
  tags: string[];
  phase: string;
}

const steps: ProcessStep[] = [
  {
    number: "01",
    title: "DISCOVER",
    summary:
      "Understand the business, users, objectives, and technical requirements.",
    tags: ["Product Scope", "Domain Discovery", "Technical Constraints"],
    phase: "Foundation",
  },
  {
    number: "02",
    title: "ARCHITECT",
    summary:
      "Define the product architecture, technology stack, AI strategy, and infrastructure.",
    tags: ["System Blueprint", "AI Topology", "Security Design"],
    phase: "Blueprint",
  },
  {
    number: "03",
    title: "ENGINEER",
    summary:
      "Design and develop the complete product with integrated software and AI capabilities.",
    tags: ["Core Software", "Model Integration", "Quality Engineering"],
    phase: "Execution",
  },
  {
    number: "04",
    title: "DEPLOY",
    summary:
      "Launch, configure, optimize, and deliver the production-ready solution.",
    tags: ["Release Pipelines", "Hardening", "Production Readiness"],
    phase: "Launch",
  },
  {
    number: "05",
    title: "EVOLVE",
    summary:
      "Maintain, monitor, improve, and scale the product over time.",
    tags: ["Observability", "Continuous Iteration", "Long-Term Support"],
    phase: "Continuous",
  },
];

export function ProcessSection() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 70%"],
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <section
      id="process"
      className="section-perf relative border-t border-charcoal/10 bg-ivory-warm/45 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-5xl px-6 lg:px-10">
        <div className="mb-14 flex flex-col justify-between gap-6 md:mb-20 md:flex-row md:items-end">
          <Reveal>
            <SectionHeader
              index="04"
              eyebrow="Our Engineering Process"
              headline={
                <>
                  From First Principles to{" "}
                  <span className="italic text-gradient-accent">
                    Real-World Impact.
                  </span>
                </>
              }
            />
          </Reveal>

          <Reveal delay={0.1}>
            <p className="max-w-sm text-sm leading-relaxed text-charcoal-muted sm:text-base">
              A disciplined, transparent lifecycle engineered so architecture,
              intelligence, and long-term reliability remain aligned at every
              stage.
            </p>
          </Reveal>
        </div>

        {/* Scroll-Drawn Glowing Vertical Timeline */}
        <div ref={timelineRef} className="relative pl-8 sm:pl-12">
          {/* Base Track */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-3 top-2 w-0.5 rounded-full bg-charcoal/12 sm:left-4"
          />

          {/* Glowing Animated Scroll Progress Line */}
          <motion.div
            aria-hidden="true"
            style={reduced ? undefined : { scaleY }}
            className="absolute bottom-2 left-3 top-2 w-0.5 origin-top rounded-full bg-linear-to-b from-terracotta via-terracotta-soft to-olive shadow-[0_0_16px_rgba(201,106,68,0.65)] sm:left-4"
          />

          <div className="flex flex-col gap-7">
            {steps.map((step, index) => (
              <Reveal key={step.number} delay={index * 0.06} y={24}>
                <div className="relative">
                  {/* Timeline Node Dot */}
                  <span className="absolute -left-6.75 top-8 flex h-5 w-5 items-center justify-center rounded-full border-2 border-terracotta bg-ivory shadow-[0_0_14px_rgba(201,106,68,0.6)] sm:-left-9.75">
                    <span
                      className={`h-2 w-2 rounded-full bg-terracotta ${
                        index === 0 ? "animate-ping" : ""
                      }`}
                    />
                  </span>

                  <SpotlightCard className="group rounded-3xl border border-charcoal/12 bg-ivory-light/95 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-terracotta/45 hover:shadow-[0_24px_54px_-26px_rgba(43,43,39,0.22)] sm:p-8">
                    <div>
                      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <span className="font-mono text-xs font-semibold text-terracotta">
                            {step.number}
                          </span>
                          <span className="rounded-full border border-terracotta/30 bg-terracotta/10 px-3 py-1 font-mono text-[11px] font-medium text-terracotta">
                            {step.phase}
                          </span>
                        </div>
                        <span className="rounded-full border border-charcoal/12 bg-ivory-warm/80 px-3.5 py-1 font-mono text-[11px] text-charcoal-soft">
                          STAGE {step.number}
                        </span>
                      </div>

                      <h3 className="font-serif text-2xl font-medium tracking-[-0.01em] text-charcoal sm:text-3xl">
                        {step.number} — {step.title}
                      </h3>

                      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-charcoal-muted sm:text-base">
                        {step.summary}
                      </p>

                      <div className="mt-5 flex flex-wrap gap-2">
                        {step.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-charcoal/10 bg-ivory/80 px-3 py-1 font-mono text-[11px] text-charcoal-muted"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </SpotlightCard>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
