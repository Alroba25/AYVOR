"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, X } from "lucide-react";
import { AyvorLogo } from "@/components/brand/AyvorLogo";

interface ProjectInquiryModalProps {
  open: boolean;
  onClose: () => void;
}

const projectScopes = [
  "Custom Software Product",
  "AI Engineering",
  "On-Device AI",
  "Cloud & Hybrid AI",
  "Systems Integration",
  "Maintenance & Evolution",
];

export function ProjectInquiryModal({ open, onClose }: ProjectInquiryModalProps) {
  const prefersReducedMotion = useReducedMotion();
  const [selectedScopes, setSelectedScopes] = useState<string[]>([
    "Custom Software Product",
  ]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [organization, setOrganization] = useState("");
  const [brief, setBrief] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (open) {
      window.addEventListener("keydown", handleKey);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  const toggleScope = (scope: string) => {
    setSelectedScopes((prev) =>
      prev.includes(scope) ? prev.filter((s) => s !== scope) : [...prev, scope]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setName("");
    setEmail("");
    setOrganization("");
    setBrief("");
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={resetAndClose}
          className="fixed inset-0 z-70 flex items-center justify-center bg-charcoal/45 p-4 backdrop-blur-sm sm:p-6"
        >
          <motion.div
            initial={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 0, y: 24, scale: 0.98 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 16, scale: 0.98 }
            }
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-4xl border border-charcoal/12 bg-ivory p-7 shadow-2xl sm:p-10"
          >
            <div className="flex items-start justify-between gap-4">
              <AyvorLogo variant="descriptor" size="sm" />
              <button
                type="button"
                onClick={resetAndClose}
                aria-label="Close project inquiry dialog"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-charcoal/15 text-charcoal transition-colors hover:border-terracotta hover:text-terracotta"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {submitted ? (
              <div className="py-12 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-olive/15 text-olive">
                  <CheckCircle2 className="h-7 w-7" />
                </div>
                <p className="mt-6 font-ui text-[11px] font-semibold uppercase tracking-[0.24em] text-terracotta">
                  Brief Prepared
                </p>
                <h3
                  id="project-modal-title"
                  className="mt-3 font-serif text-3xl text-charcoal"
                >
                  Thank you{name ? `, ${name}` : ""}.
                </h3>
                <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-charcoal-muted">
                  Your project inquiry has been captured in this preview.
                  Connect this form to your preferred backend endpoint or CRM to
                  receive live submissions.
                </p>
                <button
                  type="button"
                  onClick={resetAndClose}
                  className="mt-8 inline-flex items-center justify-center rounded-full bg-charcoal px-7 py-3.5 font-ui text-xs font-semibold uppercase tracking-[0.18em] text-ivory transition-colors hover:bg-terracotta"
                >
                  Return to AYVOR
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-8 space-y-6">
                <div>
                  <p className="font-ui text-[11px] font-semibold uppercase tracking-[0.24em] text-terracotta">
                    Start a Project
                  </p>
                  <h3
                    id="project-modal-title"
                    className="mt-2 font-serif text-3xl text-charcoal"
                  >
                    Tell us what you&apos;re engineering.
                  </h3>
                </div>

                <div>
                  <label className="block font-ui text-xs font-semibold uppercase tracking-[0.18em] text-charcoal-soft">
                    Capabilities Needed
                  </label>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {projectScopes.map((scope) => {
                      const active = selectedScopes.includes(scope);
                      return (
                        <button
                          key={scope}
                          type="button"
                          onClick={() => toggleScope(scope)}
                          className={`rounded-full border px-3.5 py-2 font-ui text-xs font-medium transition-colors ${
                            active
                              ? "border-charcoal bg-charcoal text-ivory"
                              : "border-charcoal/15 bg-ivory-light text-charcoal hover:border-terracotta"
                          }`}
                        >
                          {scope}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="ayvor-name"
                      className="block font-ui text-xs font-medium text-charcoal"
                    >
                      Full Name
                    </label>
                    <input
                      id="ayvor-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="mt-2 w-full rounded-xl border border-charcoal/15 bg-ivory-light px-4 py-3 text-sm text-charcoal placeholder:text-charcoal-soft/60 focus:border-terracotta focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="ayvor-email"
                      className="block font-ui text-xs font-medium text-charcoal"
                    >
                      Work Email
                    </label>
                    <input
                      id="ayvor-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@company.com"
                      className="mt-2 w-full rounded-xl border border-charcoal/15 bg-ivory-light px-4 py-3 text-sm text-charcoal placeholder:text-charcoal-soft/60 focus:border-terracotta focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="ayvor-org"
                    className="block font-ui text-xs font-medium text-charcoal"
                  >
                    Company / Organization
                  </label>
                  <input
                    id="ayvor-org"
                    type="text"
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                    placeholder="Organization name (optional)"
                    className="mt-2 w-full rounded-xl border border-charcoal/15 bg-ivory-light px-4 py-3 text-sm text-charcoal placeholder:text-charcoal-soft/60 focus:border-terracotta focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="ayvor-brief"
                    className="block font-ui text-xs font-medium text-charcoal"
                  >
                    Project Overview
                  </label>
                  <textarea
                    id="ayvor-brief"
                    rows={4}
                    required
                    value={brief}
                    onChange={(e) => setBrief(e.target.value)}
                    placeholder="Describe your product goals, technical environment, or AI architecture needs..."
                    className="mt-2 w-full resize-none rounded-xl border border-charcoal/15 bg-ivory-light px-4 py-3 text-sm text-charcoal placeholder:text-charcoal-soft/60 focus:border-terracotta focus:outline-none"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <span className="font-ui text-[11px] uppercase tracking-[0.18em] text-charcoal-soft">
                    Engineered for Impact.
                  </span>
                  <button
                    type="submit"
                    className="group inline-flex items-center gap-2.5 rounded-full bg-charcoal px-7 py-3.5 font-ui text-xs font-semibold uppercase tracking-[0.18em] text-ivory transition-colors hover:bg-terracotta"
                  >
                    <span>Send Inquiry</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
