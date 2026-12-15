"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Compass, Cpu, Layers, ShieldCheck } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

const pillars = [
  {
    icon: Layers,
    title: "Complete Product Ownership",
    detail:
      "Unified accountability from initial architecture through deployment and evolution.",
  },
  {
    icon: ShieldCheck,
    title: "Engineering Excellence",
    detail:
      "Disciplined software systems built for reliability, clarity, and maintainability.",
  },
  {
    icon: Cpu,
    title: "Integrated Intelligence",
    detail:
      "AI architected natively into workflows, devices, and backend infrastructure.",
  },
  {
    icon: Compass,
    title: "Long-Term Partnership",
    detail:
      "Continuous monitoring, optimization, and product evolution well beyond launch.",
  },
];

export function AboutSection() {
  const reduced = useReducedMotion();

  return (
    <section id="about" className="section-perf relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left: Architectural Visual Composition */}
          <Reveal className="lg:col-span-5">
            <SpotlightCard
              tilt
              spotlightColor="rgba(201, 106, 68, 0.2)"
              className="rounded-4xl border border-[#F7F4EC]/12 bg-[#1E1E1B] p-8 text-[#F7F4EC] shadow-[0_32px_70px_-32px_rgba(0,0,0,0.55)] sm:p-10"
            >
              <div className="glow-terracotta-radial pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full" />
              <div className="glow-olive-radial pointer-events-none absolute -bottom-20 -left-16 h-64 w-64 rounded-full" />

              <div className="relative z-10">
                <div className="flex items-center justify-between">
                  <span className="font-ui text-[10px] font-semibold uppercase tracking-[0.24em] text-terracotta-soft">
                    Engineering Philosophy
                  </span>
                  <img
                    src="/brand/ayvor-mark.png"
                    alt=""
                    aria-hidden="true"
                    className="h-6 w-auto opacity-90"
                  />
                </div>

                {/* Abstract Animated Architectural SVG Composition */}
                <div className="my-8 overflow-hidden rounded-2xl border border-ivory/10 bg-charcoal-deep/65 p-6">
                  <svg
                    viewBox="0 0 360 230"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-auto w-full"
                    role="img"
                    aria-label="Layered architectural diagram illustrating integrated product engineering"
                  >
                    <line
                      x1="20"
                      y1="195"
                      x2="340"
                      y2="195"
                      stroke="#F7F4EC"
                      strokeOpacity="0.14"
                      strokeDasharray="3 5"
                    />
                    <line
                      x1="180"
                      y1="18"
                      x2="180"
                      y2="210"
                      stroke="#F7F4EC"
                      strokeOpacity="0.1"
                      strokeDasharray="3 5"
                    />

                    <path
                      d="M52 195C88 122 126 52 180 28C234 52 272 122 308 195"
                      stroke="#F7F4EC"
                      strokeOpacity="0.22"
                      strokeWidth="1.2"
                    />
                    <path
                      d="M78 195C108 134 138 76 180 54C222 76 252 134 282 195"
                      stroke="#F7F4EC"
                      strokeOpacity="0.45"
                      strokeWidth="1.5"
                    />
                    <motion.path
                      d="M108 195C130 148 152 106 180 86C208 106 230 148 252 195"
                      stroke="#C96A44"
                      strokeWidth="2.2"
                      initial={reduced ? undefined : { pathLength: 0.25 }}
                      whileInView={reduced ? undefined : { pathLength: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
                    />

                    <ellipse
                      cx="180"
                      cy="144"
                      rx="116"
                      ry="28"
                      fill="#F7F4EC"
                      fillOpacity="0.04"
                      stroke="#F7F4EC"
                      strokeOpacity="0.18"
                    />
                    <ellipse
                      cx="180"
                      cy="118"
                      rx="84"
                      ry="20"
                      fill="#6B7A57"
                      fillOpacity="0.12"
                      stroke="#6B7A57"
                      strokeOpacity="0.55"
                    />

                    <path
                      d="M116 144C152 128 208 128 244 144"
                      stroke="#C96A44"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                    />
                    <motion.circle
                      cx="180"
                      cy="133"
                      r="16"
                      fill="#C96A44"
                      fillOpacity="0.22"
                      animate={
                        reduced
                          ? undefined
                          : { scale: [1, 1.25, 1], opacity: [0.22, 0.4, 0.22] }
                      }
                      transition={{
                        duration: 3.2,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      style={{ transformOrigin: "180px 133px" }}
                    />
                    <circle cx="180" cy="133" r="5.5" fill="#C96A44" />
                    <circle cx="180" cy="133" r="2" fill="#F7F4EC" />

                    <circle cx="116" cy="144" r="3.5" fill="#F7F4EC" />
                    <circle cx="244" cy="144" r="3.5" fill="#F7F4EC" />
                    <circle cx="180" cy="54" r="3.5" fill="#6B7A57" />
                    <circle cx="180" cy="86" r="3.5" fill="#C96A44" />
                  </svg>
                </div>

                <blockquote className="border-l-2 border-terracotta pl-5">
                  <p className="font-serif text-xl leading-snug text-[#F7F4EC] sm:text-2xl">
                    &ldquo;We don&apos;t just integrate technology. We engineer
                    complete intelligent products.&rdquo;
                  </p>
                </blockquote>

                <div className="mt-7 flex items-center justify-between border-t border-[#F7F4EC]/12 pt-5">
                  <span className="font-ui text-[11px] uppercase tracking-[0.2em] text-[#F7F4EC]/65">
                    Architecture · AI · Infrastructure
                  </span>
                  <span className="h-2 w-2 rounded-full bg-olive" />
                </div>
              </div>
            </SpotlightCard>
          </Reveal>

          {/* Right: Editorial Narrative & Four Spotlight Pillars */}
          <div className="lg:col-span-7">
            <Reveal>
              <SectionHeader
                index="01"
                eyebrow="About AYVOR"
                headline={
                  <>
                    Technology Should Be{" "}
                    <span className="italic text-gradient-accent">
                      Engineered,
                    </span>{" "}
                    Not Assembled.
                  </>
                }
              />
            </Reveal>

            <Reveal delay={0.1}>
              <div className="mt-7 space-y-5 text-base leading-[1.8] text-charcoal-muted sm:text-[17px]">
                <p>
                  At AYVOR, we believe exceptional digital products require more
                  than disconnected technologies.
                </p>
                <p>
                  We bring software engineering, artificial intelligence,
                  product design, and infrastructure together under one
                  integrated engineering approach.
                </p>
                <p>
                  From the first architectural decision to deployment and
                  continuous maintenance, we take ownership of the complete
                  product lifecycle.
                </p>
              </div>
            </Reveal>

            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {pillars.map((pillar, index) => {
                const Icon = pillar.icon;
                return (
                  <Reveal key={pillar.title} delay={0.12 + index * 0.06}>
                    <SpotlightCard className="group h-full rounded-2xl border border-charcoal/10 bg-ivory-light/90 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-terracotta/45 hover:shadow-[0_20px_44px_-24px_rgba(43,43,39,0.22)]">
                      <div>
                        <div className="flex items-center gap-3">
                          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-ivory-warm text-terracotta transition-all duration-300 group-hover:scale-105 group-hover:bg-terracotta group-hover:text-ivory">
                            <Icon className="h-4 w-4" />
                          </div>
                          <h3 className="font-ui text-sm font-semibold tracking-[-0.01em] text-charcoal">
                            {pillar.title}
                          </h3>
                        </div>
                        <p className="mt-3 text-sm leading-relaxed text-charcoal-muted">
                          {pillar.detail}
                        </p>
                      </div>
                    </SpotlightCard>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
