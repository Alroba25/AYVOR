"use client";

import React from "react";
import {
  Activity,
  ArrowUpRight,
  BrainCircuit,
  CloudCog,
  Code2,
  Cpu,
  Network,
} from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

interface SolutionItem {
  code: string;
  title: string;
  subtitle: string;
  description?: string;
  capabilities: string[];
  icon: React.ElementType;
  featured?: boolean;
  colSpan: string;
  accent: "terracotta" | "olive" | "charcoal";
}

const solutions: SolutionItem[] = [
  {
    code: "01",
    title: "Custom Software Development",
    subtitle: "Digital products engineered around real business needs.",
    capabilities: [
      "Web Applications",
      "Mobile Applications",
      "Desktop Applications",
      "Enterprise Systems",
      "Custom Platforms",
      "API Development",
    ],
    icon: Code2,
    colSpan: "lg:col-span-7",
    accent: "charcoal",
  },
  {
    code: "02",
    title: "AI Engineering",
    subtitle: "Intelligence designed into the core of your product.",
    capabilities: [
      "Machine Learning",
      "Large Language Models",
      "AI Agents",
      "Computer Vision",
      "Natural Language Processing",
      "Custom AI Models",
    ],
    icon: BrainCircuit,
    colSpan: "lg:col-span-5",
    accent: "terracotta",
  },
  {
    code: "03",
    title: "On-Device AI",
    subtitle: "Intelligence that runs where it matters.",
    description:
      "We engineer AI experiences that run directly on supported devices, reducing dependence on external services and enabling local inference, enhanced privacy, and offline capabilities where technically appropriate.",
    capabilities: [
      "Local AI Inference",
      "Edge AI",
      "Mobile AI Models",
      "Model Optimization",
      "Offline Intelligence",
      "Embedded AI Systems",
    ],
    icon: Cpu,
    featured: true,
    colSpan: "lg:col-span-8",
    accent: "terracotta",
  },
  {
    code: "04",
    title: "Cloud & Hybrid AI",
    subtitle: "Flexible intelligence. Seamless integration.",
    capabilities: [
      "Cloud AI Integration",
      "Hosted Model Deployment",
      "Custom AI APIs",
      "Hybrid AI Architectures",
      "Scalable AI Infrastructure",
    ],
    icon: CloudCog,
    colSpan: "lg:col-span-4",
    accent: "olive",
  },
  {
    code: "05",
    title: "Product Engineering & Integration",
    subtitle: "From architecture to a fully operational product.",
    capabilities: [
      "System Architecture",
      "Database Engineering",
      "Infrastructure",
      "DevOps",
      "Security",
      "Third-Party Integrations",
    ],
    icon: Network,
    colSpan: "lg:col-span-6",
    accent: "olive",
  },
  {
    code: "06",
    title: "Maintenance & Continuous Development",
    subtitle: "Your product's next chapter starts after launch.",
    capabilities: [
      "Technical Support",
      "Maintenance",
      "Monitoring",
      "Performance Optimization",
      "Security Updates",
      "Continuous Development",
    ],
    icon: Activity,
    colSpan: "lg:col-span-6",
    accent: "charcoal",
  },
];

export function SolutionsSection() {
  return (
    <section
      id="solutions"
      className="section-perf relative border-t border-charcoal/10 bg-ivory-warm/45 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <Reveal>
            <SectionHeader
              index="02"
              eyebrow="Our Solutions"
              headline={
                <>
                  Integrated Engineering Across{" "}
                  <span className="italic text-gradient-accent">Every Product Layer.</span>
                </>
              }
              description="Each discipline operates as part of one cohesive architecture — from resilient core software to on-device and cloud intelligence."
            />
          </Reveal>

          <Reveal delay={0.1}>
            <div className="flex items-center gap-3 rounded-full border border-charcoal/12 bg-ivory-light px-4 py-2 shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-terracotta opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-terracotta" />
              </span>
              <span className="font-ui text-[11px] font-semibold uppercase tracking-[0.2em] text-charcoal">
                Six Integrated Practices
              </span>
            </div>
          </Reveal>
        </div>

        {/* Asymmetric Editorial Bento Grid with Interactive Spotlight Cards */}
        <div className="mt-14 grid gap-6 lg:grid-cols-12">
          {solutions.map((item, idx) => {
            const Icon = item.icon;
            const isDark = Boolean(item.featured);

            return (
              <Reveal
                key={item.title}
                delay={0.05 * idx}
                className={item.colSpan}
              >
                <SpotlightCard
                  tilt
                  spotlightColor={
                    isDark
                      ? "rgba(201, 106, 68, 0.24)"
                      : item.accent === "olive"
                        ? "rgba(107, 122, 87, 0.14)"
                        : "rgba(201, 106, 68, 0.14)"
                  }
                  className={`group h-full rounded-[1.85rem] border p-7 transition-all duration-500 sm:p-9 ${
                    isDark
                      ? "border-terracotta/35 bg-[#1E1E1B] text-[#F7F4EC] shadow-[0_32px_75px_-30px_rgba(0,0,0,0.6)] hover:-translate-y-1"
                      : "border-charcoal/10 bg-ivory-light/95 text-charcoal hover:-translate-y-1.5 hover:border-terracotta/40 hover:shadow-[0_28px_56px_-28px_rgba(43,43,39,0.2)]"
                  }`}
                >
                  {/* Subtle geometric architectural corner curve */}
                  <svg
                    viewBox="0 0 180 180"
                    fill="none"
                    aria-hidden="true"
                    className={`pointer-events-none absolute -right-10 -top-10 h-44 w-44 transition-transform duration-700 group-hover:rotate-6 group-hover:scale-110 ${
                      isDark ? "opacity-25" : "opacity-[0.07]"
                    }`}
                  >
                    <path
                      d="M20 160C55 95 95 45 160 20"
                      stroke={isDark ? "#C96A44" : "#2B2B27"}
                      strokeWidth="1.5"
                    />
                    <circle
                      cx="130"
                      cy="50"
                      r="52"
                      stroke={isDark ? "#F7F4EC" : "#C96A44"}
                      strokeWidth="1"
                    />
                  </svg>

                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-3.5">
                        <div
                          className={`flex h-11 w-11 items-center justify-center rounded-2xl transition-all duration-300 group-hover:scale-105 ${
                            isDark
                              ? "bg-terracotta text-ivory shadow-[0_0_24px_rgba(201,106,68,0.45)]"
                              : item.accent === "olive"
                                ? "bg-olive/12 text-olive group-hover:bg-olive group-hover:text-ivory"
                                : "bg-terracotta/12 text-terracotta group-hover:bg-terracotta group-hover:text-ivory"
                          }`}
                        >
                          <Icon className="h-5 w-5" />
                        </div>
                        <span
                          className={`font-ui text-xs font-semibold tracking-[0.22em] ${
                            isDark ? "text-ivory/50" : "text-charcoal-soft"
                          }`}
                        >
                          {item.code}
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        {isDark && (
                          <span className="rounded-full border border-terracotta/45 bg-terracotta/15 px-3 py-1 font-ui text-[10px] font-semibold uppercase tracking-[0.2em] text-terracotta-soft">
                            Key Differentiator
                          </span>
                        )}
                        <span
                          className={`flex h-8 w-8 items-center justify-center rounded-full border transition-all duration-300 ${
                            isDark
                              ? "border-ivory/15 text-ivory/60 group-hover:border-terracotta group-hover:bg-terracotta group-hover:text-ivory"
                              : "border-charcoal/10 text-charcoal/40 group-hover:border-charcoal group-hover:bg-charcoal group-hover:text-ivory"
                          }`}
                        >
                          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </span>
                      </div>
                    </div>

                    <h3
                      className={`mt-7 font-serif text-2xl leading-tight sm:text-[1.8rem] ${
                        isDark ? "text-[#F7F4EC]" : "text-charcoal"
                      }`}
                    >
                      {item.title}
                    </h3>

                    <p
                      className={`mt-2.5 font-ui text-sm font-medium ${
                        isDark ? "text-terracotta-soft" : "text-terracotta"
                      }`}
                    >
                      {item.subtitle}
                    </p>

                    {item.description && (
                      <p className="mt-4 max-w-2xl text-sm leading-[1.75] text-[#F7F4EC]/80 sm:text-[15px]">
                        {item.description}
                      </p>
                    )}
                  </div>

                  {/* Capability Pills */}
                  <div className="mt-8 border-t border-current/10 pt-6">
                    <ul className="flex flex-wrap gap-2">
                      {item.capabilities.map((cap) => (
                        <li
                          key={cap}
                          className={`rounded-full px-3.5 py-1.5 font-ui text-xs font-medium transition-all duration-300 ${
                            isDark
                              ? "border border-[#F7F4EC]/15 bg-[#F7F4EC]/8 text-[#F7F4EC]/90 hover:border-terracotta/60 hover:bg-terracotta/15"
                              : "border border-charcoal/10 bg-ivory text-charcoal/85 group-hover:border-charcoal/20"
                          }`}
                        >
                          {cap}
                        </li>
                      ))}
                    </ul>
                  </div>
                </SpotlightCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
