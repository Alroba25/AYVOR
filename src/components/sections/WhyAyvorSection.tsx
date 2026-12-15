"use client";

import React from "react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

const differentiators = [
  {
    number: "01",
    title: "INTEGRATED ENGINEERING",
    description:
      "Software, AI, infrastructure, and design working as one system.",
    accent: "terracotta",
  },
  {
    number: "02",
    title: "AI BEYOND THE API",
    description:
      "We can engineer local, cloud, and hybrid AI architectures based on actual product requirements.",
    accent: "olive",
  },
  {
    number: "03",
    title: "END-TO-END DELIVERY",
    description:
      "From initial concept and architecture to deployment and ongoing support.",
    accent: "terracotta",
  },
  {
    number: "04",
    title: "BUILT TO EVOLVE",
    description:
      "We build products designed for maintenance, continuous improvement, and future scalability.",
    accent: "olive",
  },
];

export function WhyAyvorSection() {
  return (
    <section
      id="why-ayvor"
      className="section-perf relative border-t border-charcoal/10 bg-ivory-warm/55 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <SectionHeader
            index="06"
            eyebrow="Why AYVOR"
            headline={
              <>
                One Engineering Partner.{" "}
                <span className="italic text-gradient-accent">
                  Complete Product Ownership.
                </span>
              </>
            }
          />
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {differentiators.map((item, idx) => (
            <Reveal key={item.number} delay={idx * 0.07}>
              <SpotlightCard
                tilt
                spotlightColor={
                  item.accent === "olive"
                    ? "rgba(107, 122, 87, 0.14)"
                    : "rgba(201, 106, 68, 0.14)"
                }
                className="group h-full rounded-[1.85rem] border border-charcoal/10 bg-ivory-light/95 p-8 transition-all duration-400 hover:-translate-y-1 hover:border-terracotta/40 hover:shadow-[0_28px_60px_-30px_rgba(43,43,39,0.22)] sm:p-10"
              >
                <div className="flex items-center justify-between">
                  <span className="font-serif text-5xl italic text-charcoal/15 transition-colors duration-300 group-hover:text-terracotta/60">
                    {item.number}
                  </span>
                  <span
                    className={`h-2.5 w-2.5 rounded-full transition-transform duration-300 group-hover:scale-125 ${
                      item.accent === "terracotta" ? "bg-terracotta" : "bg-olive"
                    }`}
                  />
                </div>

                <div className="mt-8">
                  <h3 className="font-ui text-xs font-bold uppercase tracking-[0.24em] text-charcoal sm:text-sm">
                    {item.number} — {item.title}
                  </h3>
                  <p className="mt-4 font-serif text-xl leading-relaxed text-charcoal/90 sm:text-2xl">
                    {item.description}
                  </p>
                </div>

                <div className="mt-8 h-[2px] w-12 rounded-full bg-charcoal/15 transition-all duration-500 group-hover:w-28 group-hover:bg-terracotta" />
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
