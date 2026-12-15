"use client";

import React, { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

type ArchitectureKey = "on-device" | "cloud" | "hybrid";

interface ArchitectureMode {
  key: ArchitectureKey;
  code: string;
  label: string;
  summary: string;
  benefits: string[];
  executionContext: string;
  dataBoundary: string;
  connectivity: string;
}

const architectures: ArchitectureMode[] = [
  {
    key: "on-device",
    code: "ARCH // 01",
    label: "ON-DEVICE AI",
    summary: "AI models execute locally on supported hardware.",
    benefits: [
      "Local Inference",
      "Reduced Cloud Dependency",
      "Offline Capabilities",
      "Data Processing on Device",
    ],
    executionContext: "Local Hardware & Edge Silicon",
    dataBoundary: "Processed Directly on Device",
    connectivity: "Capable of Offline Operation",
  },
  {
    key: "cloud",
    code: "ARCH // 02",
    label: "CLOUD AI",
    summary: "AI capabilities delivered through scalable cloud infrastructure.",
    benefits: [
      "Scalable Compute",
      "Hosted Models",
      "Centralized Infrastructure",
      "Flexible Integrations",
    ],
    executionContext: "Elastic Distributed Compute",
    dataBoundary: "Centralized Managed Pipelines",
    connectivity: "API & Cloud-Connected",
  },
  {
    key: "hybrid",
    code: "ARCH // 03",
    label: "HYBRID AI",
    summary: "A combination of local and cloud intelligence.",
    benefits: [
      "Flexible Execution",
      "Local + Cloud Processing",
      "Performance Optimization",
      "Adaptive Architecture",
    ],
    executionContext: "Dynamic Local + Cloud Split",
    dataBoundary: "Policy-Driven Intelligent Routing",
    connectivity: "Resilient & Adaptive",
  },
];

function OnDeviceDiagram({ active }: { active: boolean }) {
  const reduced = useReducedMotion();
  return (
    <svg
      viewBox="0 0 300 185"
      fill="none"
      className="h-auto w-full"
      aria-hidden="true"
    >
      <rect
        x="48"
        y="22"
        width="204"
        height="140"
        rx="22"
        stroke={active ? "#F7F4EC" : "#2B2B27"}
        strokeOpacity={active ? "0.3" : "0.18"}
        strokeWidth="1.4"
        fill={active ? "#F7F4EC" : "#2B2B27"}
        fillOpacity={active ? "0.04" : "0.02"}
      />
      <rect
        x="62"
        y="36"
        width="176"
        height="112"
        rx="14"
        stroke={active ? "#F7F4EC" : "#2B2B27"}
        strokeOpacity={active ? "0.16" : "0.12"}
        strokeDasharray="3 4"
      />

      <line x1="94" y1="62" x2="150" y2="92" stroke="#C96A44" strokeOpacity="0.6" strokeWidth="1.2" />
      <line x1="206" y1="62" x2="150" y2="92" stroke="#C96A44" strokeOpacity="0.6" strokeWidth="1.2" />
      <line x1="94" y1="122" x2="150" y2="92" stroke="#6B7A57" strokeOpacity="0.7" strokeWidth="1.2" />
      <line x1="206" y1="122" x2="150" y2="92" stroke="#6B7A57" strokeOpacity="0.7" strokeWidth="1.2" />

      {/* Animated local data packet */}
      {!reduced && (
        <>
          <motion.circle
            r="2.8"
            fill="#C96A44"
            animate={{ cx: [94, 150], cy: [62, 92], opacity: [0, 1, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.circle
            r="2.8"
            fill="#6B7A57"
            animate={{ cx: [206, 150], cy: [122, 92], opacity: [0, 1, 0] }}
            transition={{ duration: 2.2, delay: 1.1, repeat: Infinity, ease: "easeInOut" }}
          />
        </>
      )}

      <motion.circle
        cx="150"
        cy="92"
        r="28"
        fill="#C96A44"
        fillOpacity="0.18"
        animate={reduced ? undefined : { scale: [1, 1.16, 1], opacity: [0.16, 0.34, 0.16] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "150px 92px" }}
      />
      <circle cx="150" cy="92" r="16" stroke="#C96A44" strokeWidth="1.6" />
      <circle cx="150" cy="92" r="6.5" fill="#C96A44" />
      <circle cx="150" cy="92" r="2.2" fill="#F7F4EC" />

      <circle cx="94" cy="62" r="5" fill={active ? "#F7F4EC" : "#2B2B27"} />
      <circle cx="206" cy="62" r="5" fill={active ? "#F7F4EC" : "#2B2B27"} />
      <circle cx="94" cy="122" r="5" fill="#6B7A57" />
      <circle cx="206" cy="122" r="5" fill="#6B7A57" />

      <text
        x="150"
        y="174"
        textAnchor="middle"
        fill={active ? "#F7F4EC" : "#2B2B27"}
        fillOpacity="0.58"
        fontSize="9"
        letterSpacing="2"
      >
        LOCAL EXECUTION BOUNDARY
      </text>
    </svg>
  );
}

function CloudDiagram({ active }: { active: boolean }) {
  const reduced = useReducedMotion();
  return (
    <svg
      viewBox="0 0 300 185"
      fill="none"
      className="h-auto w-full"
      aria-hidden="true"
    >
      <motion.g
        animate={reduced ? undefined : { y: [0, -3.5, 0] }}
        transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
      >
        <path
          d="M150 28L236 62L150 96L64 62L150 28Z"
          fill="#C96A44"
          fillOpacity={active ? "0.2" : "0.12"}
          stroke="#C96A44"
          strokeWidth="1.4"
        />
      </motion.g>

      <path
        d="M150 64L236 98L150 132L64 98L150 64Z"
        fill={active ? "#F7F4EC" : "#2B2B27"}
        fillOpacity={active ? "0.08" : "0.04"}
        stroke={active ? "#F7F4EC" : "#2B2B27"}
        strokeOpacity={active ? "0.35" : "0.24"}
        strokeWidth="1.2"
      />

      <motion.g
        animate={reduced ? undefined : { y: [0, 3, 0] }}
        transition={{ duration: 4.2, delay: 0.6, repeat: Infinity, ease: "easeInOut" }}
      >
        <path
          d="M150 96L236 130L150 164L64 130L150 96Z"
          fill="#6B7A57"
          fillOpacity="0.16"
          stroke="#6B7A57"
          strokeOpacity="0.7"
          strokeWidth="1.2"
        />
      </motion.g>

      <line
        x1="150"
        y1="62"
        x2="150"
        y2="130"
        stroke="#C96A44"
        strokeWidth="1.4"
        strokeDasharray="3 3"
      />
      {!reduced && (
        <motion.circle
          cx="150"
          r="3"
          fill="#C96A44"
          animate={{ cy: [62, 130, 62] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        />
      )}
      <circle cx="150" cy="62" r="4.5" fill="#C96A44" />
      <circle cx="150" cy="98" r="4.5" fill={active ? "#F7F4EC" : "#2B2B27"} />
      <circle cx="150" cy="130" r="4.5" fill="#6B7A57" />
      <circle cx="106" cy="98" r="3" fill={active ? "#F7F4EC" : "#2B2B27"} fillOpacity="0.6" />
      <circle cx="194" cy="98" r="3" fill={active ? "#F7F4EC" : "#2B2B27"} fillOpacity="0.6" />

      <text
        x="150"
        y="179"
        textAnchor="middle"
        fill={active ? "#F7F4EC" : "#2B2B27"}
        fillOpacity="0.58"
        fontSize="9"
        letterSpacing="2"
      >
        DISTRIBUTED CLOUD LAYERS
      </text>
    </svg>
  );
}

function HybridDiagram({ active }: { active: boolean }) {
  const reduced = useReducedMotion();
  return (
    <svg
      viewBox="0 0 300 185"
      fill="none"
      className="h-auto w-full"
      aria-hidden="true"
    >
      <rect
        x="24"
        y="52"
        width="74"
        height="82"
        rx="14"
        stroke={active ? "#F7F4EC" : "#2B2B27"}
        strokeOpacity={active ? "0.42" : "0.28"}
        strokeWidth="1.4"
        fill={active ? "#F7F4EC" : "#2B2B27"}
        fillOpacity="0.05"
      />
      <circle cx="61" cy="93" r="11" fill="#C96A44" fillOpacity="0.2" />
      <circle cx="61" cy="93" r="4.5" fill="#C96A44" />

      <ellipse
        cx="236"
        cy="78"
        rx="40"
        ry="15"
        stroke="#6B7A57"
        strokeWidth="1.3"
        fill="#6B7A57"
        fillOpacity="0.14"
      />
      <ellipse
        cx="236"
        cy="106"
        rx="40"
        ry="15"
        stroke={active ? "#F7F4EC" : "#2B2B27"}
        strokeOpacity={active ? "0.35" : "0.24"}
        strokeWidth="1.2"
        fill={active ? "#F7F4EC" : "#2B2B27"}
        fillOpacity="0.05"
      />
      <circle cx="236" cy="92" r="4.5" fill="#6B7A57" />

      <path
        d="M98 82C132 54 166 54 196 82"
        stroke="#C96A44"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M196 104C166 132 132 132 98 104"
        stroke="#6B7A57"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeDasharray="4 4"
      />

      {!reduced && (
        <>
          <motion.circle
            r="3"
            fill="#C96A44"
            animate={{ cx: [98, 147, 196], cy: [82, 61, 82], opacity: [0, 1, 0] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.circle
            r="3"
            fill="#6B7A57"
            animate={{ cx: [196, 147, 98], cy: [104, 125, 104], opacity: [0, 1, 0] }}
            transition={{ duration: 2.4, delay: 1.2, repeat: Infinity, ease: "easeInOut" }}
          />
        </>
      )}

      <motion.circle
        cx="147"
        cy="93"
        r="14"
        stroke="#C96A44"
        strokeOpacity="0.6"
        fill={active ? "#2B2B27" : "#FBF9F4"}
        animate={reduced ? undefined : { scale: [1, 1.1, 1] }}
        transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "147px 93px" }}
      />
      <circle cx="147" cy="93" r="4.5" fill="#C96A44" />

      <text
        x="150"
        y="174"
        textAnchor="middle"
        fill={active ? "#F7F4EC" : "#2B2B27"}
        fillOpacity="0.58"
        fontSize="9"
        letterSpacing="2"
      >
        ADAPTIVE INTELLIGENT ROUTING
      </text>
    </svg>
  );
}

export function AiArchitectureSection() {
  const [selected, setSelected] = useState<ArchitectureKey>("hybrid");
  const activeMode =
    architectures.find((a) => a.key === selected) ?? architectures[2];

  return (
    <section
      id="ai-engineering"
      className="section-perf relative overflow-hidden border-t border-charcoal/10 py-24 sm:py-32"
    >
      <div className="pointer-events-none absolute inset-0 bg-architectural-grid opacity-35" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <SectionHeader
            index="03"
            eyebrow="How We Engineer AI"
            headline={
              <>
                Intelligence, Engineered for the{" "}
                <span className="italic text-gradient-accent">
                  Environment It Runs In.
                </span>
              </>
            }
            description="Every product has different requirements. We engineer the right AI architecture around its performance, privacy, connectivity, and scalability needs."
            align="center"
          />
        </Reveal>

        {/* Trendy Shared-Layout Segmented Selector */}
        <Reveal delay={0.08} className="mt-10 flex justify-center">
          <div className="inline-flex flex-wrap items-center justify-center gap-1 rounded-full border border-charcoal/12 bg-ivory-light/90 p-1.5 shadow-sm backdrop-blur-md">
            {architectures.map((mode) => {
              const isActive = selected === mode.key;
              return (
                <button
                  key={mode.key}
                  type="button"
                  onClick={() => setSelected(mode.key)}
                  className={`relative rounded-full px-5 py-2 font-ui text-[11px] font-semibold uppercase tracking-[0.2em] transition-colors ${
                    isActive
                      ? "text-[#F7F4EC]"
                      : "text-charcoal-muted hover:text-charcoal"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="ai-arch-pill"
                      transition={{
                        type: "spring",
                        stiffness: 320,
                        damping: 28,
                      }}
                      className="absolute inset-0 rounded-full bg-terracotta"
                    />
                  )}
                  <span className="relative z-10">{mode.label}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Three Connected Architectural Panels */}
        <div className="relative mt-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-12 top-1/2 hidden h-px -translate-y-1/2 bg-linear-to-r from-charcoal/10 via-terracotta/45 to-charcoal/10 lg:block"
          />

          <div className="grid gap-6 lg:grid-cols-3">
            {architectures.map((mode, idx) => {
              const isActive = selected === mode.key;

              return (
                <Reveal key={mode.key} delay={idx * 0.08}>
                  <button
                    type="button"
                    onClick={() => setSelected(mode.key)}
                    onMouseEnter={() => setSelected(mode.key)}
                    aria-pressed={isActive}
                    className={`group relative flex h-full w-full flex-col justify-between rounded-[1.85rem] border p-7 text-left transition-all duration-500 sm:p-8 ${
                      isActive
                        ? "-translate-y-1.5 border-terracotta/50 bg-[#1E1E1B] text-[#F7F4EC] shadow-[0_32px_75px_-30px_rgba(0,0,0,0.62)]"
                        : "border-charcoal/12 bg-ivory-light/95 text-charcoal hover:border-terracotta/40"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span
                          className={`font-ui text-[10px] font-semibold uppercase tracking-[0.24em] ${
                            isActive
                              ? "text-terracotta-soft"
                              : "text-charcoal-soft"
                          }`}
                        >
                          {mode.code}
                        </span>
                        <span
                          className={`h-2.5 w-2.5 rounded-full transition-colors ${
                            isActive
                              ? "bg-terracotta shadow-[0_0_14px_rgba(201,106,68,0.85)]"
                              : "bg-charcoal/20"
                          }`}
                        />
                      </div>

                      <div
                        className={`my-6 rounded-2xl border p-4 transition-colors ${
                          isActive
                            ? "border-ivory/10 bg-charcoal-deep/65"
                            : "border-charcoal/8 bg-ivory"
                        }`}
                      >
                        {mode.key === "on-device" && (
                          <OnDeviceDiagram active={isActive} />
                        )}
                        {mode.key === "cloud" && (
                          <CloudDiagram active={isActive} />
                        )}
                        {mode.key === "hybrid" && (
                          <HybridDiagram active={isActive} />
                        )}
                      </div>

                      <h3
                        className={`font-ui text-sm font-bold uppercase tracking-[0.2em] ${
                          isActive ? "text-[#F7F4EC]" : "text-charcoal"
                        }`}
                      >
                        {mode.label}
                      </h3>

                      <p
                        className={`mt-2.5 font-serif text-xl leading-snug ${
                          isActive ? "text-[#F7F4EC]/92" : "text-charcoal/90"
                        }`}
                      >
                        {mode.summary}
                      </p>
                    </div>

                    <ul className="mt-7 space-y-2.5 border-t border-current/12 pt-6">
                      {mode.benefits.map((benefit) => (
                        <li
                          key={benefit}
                          className="flex items-center gap-3 text-sm"
                        >
                          <span
                            className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                              isActive
                                ? "bg-terracotta/25 text-terracotta-soft"
                                : "bg-olive/12 text-olive"
                            }`}
                          >
                            <Check className="h-3 w-3" />
                          </span>
                          <span
                            className={
                              isActive
                                ? "text-[#F7F4EC]/88"
                                : "text-charcoal-muted"
                            }
                          >
                            {benefit}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </button>
                </Reveal>
              );
            })}
          </div>
        </div>

        {/* Animated Live Architecture Inspection Strip */}
        <Reveal delay={0.18}>
          <div className="mt-8 overflow-hidden rounded-2xl border border-charcoal/10 bg-ivory-light/95 p-6 shadow-[0_14px_40px_-24px_rgba(43,43,39,0.16)] sm:px-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeMode.key}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="grid gap-6 md:grid-cols-4 md:items-center"
              >
                <div>
                  <p className="font-ui text-[10px] font-semibold uppercase tracking-[0.22em] text-terracotta">
                    Selected Paradigm
                  </p>
                  <p className="mt-1 font-serif text-xl text-charcoal">
                    {activeMode.label}
                  </p>
                </div>
                <div className="border-t border-charcoal/10 pt-4 md:border-l md:border-t-0 md:pl-6 md:pt-0">
                  <p className="font-ui text-[10px] uppercase tracking-[0.2em] text-charcoal-soft">
                    Execution Surface
                  </p>
                  <p className="mt-1 text-sm font-medium text-charcoal">
                    {activeMode.executionContext}
                  </p>
                </div>
                <div className="border-t border-charcoal/10 pt-4 md:border-l md:border-t-0 md:pl-6 md:pt-0">
                  <p className="font-ui text-[10px] uppercase tracking-[0.2em] text-charcoal-soft">
                    Data Boundary
                  </p>
                  <p className="mt-1 text-sm font-medium text-charcoal">
                    {activeMode.dataBoundary}
                  </p>
                </div>
                <div className="border-t border-charcoal/10 pt-4 md:border-l md:border-t-0 md:pl-6 md:pt-0">
                  <p className="font-ui text-[10px] uppercase tracking-[0.2em] text-charcoal-soft">
                    Connectivity Profile
                  </p>
                  <p className="mt-1 text-sm font-medium text-charcoal">
                    {activeMode.connectivity}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
