"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Brain,
  Cloud,
  Database,
  Eye,
  GitMerge,
  Layout,
  Lock,
  PenTool,
  Server,
  Smartphone,
} from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

type DisciplineGroup = "all" | "software" | "ai" | "infra";

interface Discipline {
  name: string;
  group: Exclude<DisciplineGroup, "all">;
  icon: React.ElementType;
  scope: string;
  technologies: string[];
}

const filters: { key: DisciplineGroup; label: string }[] = [
  { key: "all", label: "All Disciplines" },
  { key: "software", label: "Software & Design" },
  { key: "ai", label: "AI & Data" },
  { key: "infra", label: "Cloud & Security" },
];

const disciplines: Discipline[] = [
  {
    name: "Frontend Engineering",
    group: "software",
    icon: Layout,
    scope: "Responsive, high-craft web interfaces and interactive systems.",
    technologies: ["TypeScript", "React", "Next.js", "WebGL / Canvas", "Design Systems"],
  },
  {
    name: "Backend Engineering",
    group: "software",
    icon: Server,
    scope: "Resilient APIs, distributed services, and high-throughput backends.",
    technologies: ["Node.js", "Python", "Go", "GraphQL & REST", "Event-Driven Services"],
  },
  {
    name: "Mobile Development",
    group: "software",
    icon: Smartphone,
    scope: "Native and cross-platform experiences engineered for daily reliability.",
    technologies: ["Swift / iOS", "Kotlin / Android", "React Native", "Flutter", "Offline Sync"],
  },
  {
    name: "AI & Machine Learning",
    group: "ai",
    icon: Brain,
    scope: "Applied ML, LLM orchestration, agent workflows, and local inference.",
    technologies: ["PyTorch", "ONNX Runtime", "Core ML", "LiteRT", "Custom Model Pipelines"],
  },
  {
    name: "Computer Vision",
    group: "ai",
    icon: Eye,
    scope: "Real-time perception, document intelligence, and visual analysis.",
    technologies: ["Detection & Tracking", "OCR Pipelines", "Edge Vision", "Multimodal Models"],
  },
  {
    name: "Data Engineering",
    group: "ai",
    icon: Database,
    scope: "Structured pipelines, analytics foundations, and retrieval infrastructure.",
    technologies: ["PostgreSQL", "Vector Indexing", "ETL Pipelines", "Stream Processing"],
  },
  {
    name: "Cloud & DevOps",
    group: "infra",
    icon: Cloud,
    scope: "Automated delivery, observability, and resilient production environments.",
    technologies: ["Containers", "Kubernetes", "Infrastructure as Code", "CI/CD", "Monitoring"],
  },
  {
    name: "Cybersecurity",
    group: "infra",
    icon: Lock,
    scope: "Defense-in-depth engineering, access controls, and secure architecture.",
    technologies: ["Zero-Trust Design", "Encryption", "Auth & RBAC", "Security Audits"],
  },
  {
    name: "UI/UX Design",
    group: "software",
    icon: PenTool,
    scope: "Editorial clarity, interaction architecture, and accessible design systems.",
    technologies: ["Product Architecture", "Prototyping", "Accessibility", "Interaction Design"],
  },
  {
    name: "Systems Integration",
    group: "infra",
    icon: GitMerge,
    scope: "Connecting legacy infrastructure, third-party platforms, and modern APIs.",
    technologies: ["Enterprise APIs", "Webhooks", "Identity Federation", "Data Synchronization"],
  },
];

export function TechnologyEcosystemSection() {
  const [activeGroup, setActiveGroup] = useState<DisciplineGroup>("all");
  const [activeName, setActiveName] = useState<string>(disciplines[3].name);

  const visibleDisciplines =
    activeGroup === "all"
      ? disciplines
      : disciplines.filter((d) => d.group === activeGroup);

  const activeDiscipline =
    disciplines.find((d) => d.name === activeName) ?? visibleDisciplines[0];

  return (
    <section
      id="ecosystem"
      className="section-perf relative border-t border-charcoal/10 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Sticky Editorial Intro + 3D Tilt Focus Panel */}
          <div className="lg:sticky lg:top-28 lg:col-span-5">
            <Reveal>
              <SectionHeader
                index="05"
                eyebrow="Technology Ecosystem"
                headline={
                  <>
                    Disciplines United Under{" "}
                    <span className="italic text-gradient-accent">
                      One Architecture.
                    </span>
                  </>
                }
                description="We select proven technologies and modern engineering stacks based strictly on your product's technical requirements, longevity, and scale."
              />
            </Reveal>

            <Reveal delay={0.12}>
              <SpotlightCard
                tilt
                spotlightColor="rgba(201, 106, 68, 0.24)"
                className="mt-9 rounded-[1.85rem] border border-terracotta/30 bg-[#1E1E1B] p-7 text-[#F7F4EC] shadow-[0_28px_65px_-30px_rgba(0,0,0,0.55)]"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.24em] text-terracotta-soft">
                    Discipline Focus
                  </span>
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-terracotta opacity-70" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-terracotta" />
                  </span>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeDiscipline.name}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <h3 className="mt-4 font-serif text-2xl text-[#F7F4EC]">
                      {activeDiscipline.name}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#F7F4EC]/78">
                      {activeDiscipline.scope}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-2 border-t border-[#F7F4EC]/12 pt-5">
                      {activeDiscipline.technologies.map((tech, i) => (
                        <motion.span
                          key={tech}
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{
                            delay: i * 0.04,
                            type: "spring",
                            stiffness: 360,
                            damping: 24,
                          }}
                          className="rounded-full border border-[#F7F4EC]/15 bg-[#F7F4EC]/8 px-3 py-1 font-mono text-[11px] text-[#F7F4EC]/90"
                        >
                          {tech}
                        </motion.span>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </SpotlightCard>
            </Reveal>
          </div>

          {/* Right Filterable Multi-Tech Constellation Grid */}
          <div className="lg:col-span-7">
            {/* Shared-Layout Filter Bar */}
            <div className="mb-6 flex flex-wrap items-center gap-1.5 rounded-full border border-charcoal/10 bg-ivory-light/85 p-1.5 backdrop-blur-md">
              {filters.map((f) => {
                const isSelected = activeGroup === f.key;
                return (
                  <button
                    key={f.key}
                    type="button"
                    onClick={() => {
                      setActiveGroup(f.key);
                      const nextList =
                        f.key === "all"
                          ? disciplines
                          : disciplines.filter((d) => d.group === f.key);
                      if (nextList.length > 0 && !nextList.some((d) => d.name === activeName)) {
                        setActiveName(nextList[0].name);
                      }
                    }}
                    className={`relative rounded-full px-4 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] transition-colors ${
                      isSelected
                        ? "text-[#F7F4EC]"
                        : "text-charcoal-muted hover:text-charcoal"
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="ecosystem-filter-pill"
                        transition={{ type: "spring", stiffness: 360, damping: 28 }}
                        className="absolute inset-0 rounded-full bg-terracotta"
                      />
                    )}
                    <span className="relative z-10">{f.label}</span>
                  </button>
                );
              })}
            </div>

            <motion.div layout className="grid gap-4 sm:grid-cols-2">
              <AnimatePresence mode="popLayout">
                {visibleDisciplines.map((item) => {
                  const Icon = item.icon;
                  const isActive = item.name === activeName;

                  return (
                    <motion.div
                      key={item.name}
                      layout
                      initial={{ opacity: 0, scale: 0.94 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.94 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      whileHover={{ y: -4 }}
                    >
                      <button
                        type="button"
                        onClick={() => setActiveName(item.name)}
                        onMouseEnter={() => setActiveName(item.name)}
                        aria-pressed={isActive}
                        className={`group relative flex h-full w-full flex-col justify-between overflow-hidden rounded-2xl border p-5 text-left transition-all duration-300 ${
                          isActive
                            ? "border-terracotta/65 bg-ivory-light shadow-[0_20px_44px_-24px_rgba(201,106,68,0.38)]"
                            : "border-charcoal/10 bg-ivory-light/75 hover:border-charcoal/25 hover:bg-ivory-light"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-3">
                          <div className="flex items-center gap-3">
                            <span
                              className={`flex h-9 w-9 items-center justify-center rounded-xl transition-all duration-300 ${
                                isActive
                                  ? "scale-105 bg-terracotta text-[#F7F4EC]"
                                  : "bg-ivory-warm text-charcoal group-hover:bg-terracotta group-hover:text-[#F7F4EC]"
                              }`}
                            >
                              <Icon className="h-4 w-4" />
                            </span>
                            <span className="font-ui text-sm font-semibold text-charcoal">
                              {item.name}
                            </span>
                          </div>
                          <span
                            className={`h-2 w-2 rounded-full transition-colors ${
                              isActive ? "bg-terracotta" : "bg-charcoal/15"
                            }`}
                          />
                        </div>

                        <p className="mt-3.5 text-xs leading-relaxed text-charcoal-muted">
                          {item.scope}
                        </p>
                      </button>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
