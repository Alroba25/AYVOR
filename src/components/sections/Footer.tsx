"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import { AyvorLogo } from "@/components/brand/AyvorLogo";
import { scrollToSection } from "@/lib/scrollToSection";

const navigationLinks = [
  { label: "Home", id: "home" },
  { label: "Solutions", id: "solutions" },
  { label: "AI Engineering", id: "ai-engineering" },
  { label: "About", id: "about" },
  { label: "Contact", id: "contact" },
];

const serviceLinks = [
  { label: "Software Engineering", id: "solutions" },
  { label: "AI Engineering", id: "solutions" },
  { label: "On-Device AI", id: "ai-engineering" },
  { label: "Cloud AI", id: "ai-engineering" },
  { label: "Product Support", id: "solutions" },
];

const socialLinks = [
  { label: "LinkedIn", url: "https://linkedin.com" },
  { label: "GitHub", url: "https://github.com" },
  { label: "Instagram", url: "https://instagram.com" },
];

export function Footer() {
  return (
    <footer className="border-t border-charcoal/12 bg-ivory-warm/65 pt-20 pb-12">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <button
              type="button"
              onClick={() => scrollToSection("home")}
              aria-label="Scroll to top"
              className="cursor-pointer"
            >
              <AyvorLogo variant="descriptor" size="md" />
            </button>
            <p className="mt-6 font-serif text-2xl text-charcoal">
              Engineered for Impact.
            </p>
            <p className="mt-2 font-ui text-xs font-semibold uppercase tracking-[0.2em] text-terracotta">
              Intelligence Built Into Real Products.
            </p>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-charcoal-muted">
              An integrated technology, software solutions, and AI engineering
              company building complete intelligent products from architecture
              to continuous evolution.
            </p>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h3 className="font-ui text-[11px] font-semibold uppercase tracking-[0.24em] text-charcoal-soft">
              Navigation
            </h3>
            <ul className="mt-5 space-y-3">
              {navigationLinks.map((item) => (
                <li key={item.label}>
                  <button
                    type="button"
                    onClick={() => scrollToSection(item.id)}
                    className="cursor-pointer text-sm text-charcoal/80 transition-colors hover:text-terracotta"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="font-ui text-[11px] font-semibold uppercase tracking-[0.24em] text-charcoal-soft">
              Services
            </h3>
            <ul className="mt-5 space-y-3">
              {serviceLinks.map((item) => (
                <li key={item.label}>
                  <button
                    type="button"
                    onClick={() => scrollToSection(item.id)}
                    className="cursor-pointer text-sm text-charcoal/80 transition-colors hover:text-terracotta"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Placeholders & Social */}
          <div className="lg:col-span-3">
            <h3 className="font-ui text-[11px] font-semibold uppercase tracking-[0.24em] text-charcoal-soft">
              Contact
            </h3>
            <ul className="mt-5 space-y-2.5 text-sm text-charcoal-muted">
              <li>
                <span className="block font-ui text-[10px] uppercase tracking-[0.18em] text-charcoal-soft">
                  Email
                </span>
                <span className="text-charcoal">[contact@ayvor-domain.com]</span>
              </li>
              <li>
                <span className="block font-ui text-[10px] uppercase tracking-[0.18em] text-charcoal-soft">
                  Location
                </span>
                <span className="text-charcoal">[City, Country]</span>
              </li>
              <li>
                <span className="block font-ui text-[10px] uppercase tracking-[0.18em] text-charcoal-soft">
                  Phone
                </span>
                <span className="text-charcoal">[+00 000 000 0000]</span>
              </li>
            </ul>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`AYVOR on ${social.label}`}
                  className="inline-flex items-center gap-1 font-ui text-xs font-medium text-charcoal/80 transition-colors hover:text-terracotta"
                >
                  <span>{social.label}</span>
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-charcoal/10 pt-8 sm:flex-row sm:items-center">
          <p className="font-ui text-xs text-charcoal-soft">
            © 2026 AYVOR. All Rights Reserved.
          </p>
          <p className="font-ui text-[11px] uppercase tracking-[0.2em] text-charcoal-soft">
            Engineered for Impact.
          </p>
        </div>
      </div>
    </footer>
  );
}
