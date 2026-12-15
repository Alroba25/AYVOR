"use client";

import React from "react";

const capabilities = [
  "SOFTWARE ENGINEERING",
  "AI ENGINEERING",
  "ON-DEVICE INTELLIGENCE",
  "CLOUD & HYBRID AI",
  "SYSTEMS INTEGRATION",
  "LONG-TERM SUPPORT",
];

const techSpectrum = [
  "TYPESCRIPT & NEXT.JS",
  "PYTHON & PYTORCH",
  "ONNX & CORE ML",
  "EDGE & MOBILE AI",
  "COMPUTER VISION",
  "LLM & AI AGENTS",
  "GO & DISTRIBUTED APIS",
  "SWIFT & KOTLIN",
  "KUBERNETES & DEVOPS",
  "DATA & VECTOR PIPELINES",
  "ZERO-TRUST SECURITY",
];

export function CapabilitiesStrip() {
  return (
    <section
      aria-label="Core capabilities and technology spectrum"
      className="relative overflow-hidden border-y border-charcoal/12 bg-[#1E1E1B] py-4 text-[#F7F4EC]"
    >
      {/* Side fade masks */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#1E1E1B] to-transparent sm:w-28"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#1E1E1B] to-transparent sm:w-28"
      />

      {/* Row 1: Core Capabilities (Marquee Left) */}
      <div className="flex w-max animate-marquee-left items-center py-2">
        {[0, 1].map((group) => (
          <div
            key={group}
            aria-hidden={group === 1}
            className="flex shrink-0 items-center"
          >
            {capabilities.map((item) => (
              <div key={`${group}-${item}`} className="group flex items-center">
                <span className="px-7 font-mono text-xs font-semibold uppercase tracking-[0.28em] text-[#F7F4EC]/95 transition-colors duration-300 group-hover:text-terracotta-soft sm:px-10 sm:text-[13px]">
                  {item}
                </span>
                <span
                  className="h-1.5 w-1.5 rotate-45 bg-terracotta"
                  aria-hidden="true"
                />
              </div>
            ))}
          </div>
        ))}
      </div>

      {/* Subtle Divider */}
      <div className="mx-auto my-1 h-[1px] w-full bg-[#F7F4EC]/8" />

      {/* Row 2: Multi-Technology Engineering Spectrum (Opposing Marquee Right) */}
      <div className="flex w-max animate-marquee-right items-center py-1.5">
        {[0, 1].map((group) => (
          <div
            key={group}
            aria-hidden={group === 1}
            className="flex shrink-0 items-center"
          >
            {techSpectrum.map((tech) => (
              <div key={`${group}-${tech}`} className="group flex items-center">
                <span className="px-5 font-mono text-[10px] font-medium uppercase tracking-[0.24em] text-[#F7F4EC]/55 transition-colors duration-300 group-hover:text-olive sm:px-7 sm:text-[11px]">
                  {tech}
                </span>
                <span
                  className="h-1 w-1 rounded-full bg-olive/80"
                  aria-hidden="true"
                />
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
