"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import { AyvorLogo } from "@/components/brand/AyvorLogo";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { scrollToSection } from "@/lib/scrollToSection";

interface NavbarProps {
  onStartProject: () => void;
}

const navLinks = [
  { id: "home", label: "Home", href: "#home" },
  { id: "about", label: "About", href: "#about" },
  { id: "solutions", label: "Solutions", href: "#solutions" },
  { id: "ai-engineering", label: "AI Engineering", href: "#ai-engineering" },
  { id: "process", label: "Our Approach", href: "#process" },
  { id: "contact", label: "Contact", href: "#contact" },
];

export function Navbar({ onStartProject }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const saved = window.localStorage.getItem("ayvor-theme");
    if (saved === "dark") {
      document.documentElement.classList.add("dark");
      setIsDark(true);
    }
  }, []);

  const toggleTheme = () => {
    setIsDark((prev) => {
      const next = !prev;
      if (next) {
        document.documentElement.classList.add("dark");
        window.localStorage.setItem("ayvor-theme", "dark");
      } else {
        document.documentElement.classList.remove("dark");
        window.localStorage.setItem("ayvor-theme", "light");
      }
      return next;
    });
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    // Zero-reflow IntersectionObserver scroll-spy
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );

    navLinks.forEach((link) => {
      const el = document.getElementById(link.id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-4 z-50 px-4 sm:px-6 md:top-6">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: -24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className={`pointer-events-auto mx-auto flex max-w-6xl items-center justify-between rounded-full border px-4 py-2.5 transition-all duration-500 sm:px-6 ${
            scrolled
              ? "surface-glass shadow-[0_16px_45px_-20px_rgba(43,43,39,0.28)]"
              : "surface-glass shadow-[0_8px_28px_-18px_rgba(43,43,39,0.16)]"
          }`}
        >
          {/* Official AYVOR Logo */}
          <button
            type="button"
            onClick={() => scrollToSection("home")}
            aria-label="AYVOR Home"
            className="cursor-pointer rounded-sm transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta/60"
          >
            <AyvorLogo variant="descriptor" size="sm" />
          </button>

          {/* Center Scroll-Spy Pill Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-0.5 rounded-full border border-charcoal/10 bg-ivory-warm/70 p-1 lg:flex"
          >
            {navLinks.map((item) => {
              const active = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className={`relative cursor-pointer rounded-full px-3.5 py-1.5 font-ui text-xs font-medium tracking-[0.03em] transition-colors duration-200 ${
                    active
                      ? "font-semibold text-[#F7F4EC]"
                      : "text-charcoal/75 hover:text-charcoal"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="active-nav-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-terracotta shadow-[0_4px_16px_-4px_rgba(201,106,68,0.65)]"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right Controls: Theme Switcher + Magnetic CTA */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? "Switch to Ivory light mode" : "Switch to Obsidian dark mode"}
              title={isDark ? "Ivory Light Mode" : "Obsidian Dark Mode"}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-charcoal/12 bg-ivory-warm/75 text-charcoal transition-all duration-300 hover:border-terracotta hover:text-terracotta"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={isDark ? "sun" : "moon"}
                  initial={{ rotate: -90, opacity: 0, scale: 0.7 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: 90, opacity: 0, scale: 0.7 }}
                  transition={{ duration: 0.2 }}
                >
                  {isDark ? (
                    <Sun className="h-4 w-4 text-terracotta-soft" />
                  ) : (
                    <Moon className="h-4 w-4" />
                  )}
                </motion.span>
              </AnimatePresence>
            </button>

            <div className="hidden lg:block">
              <MagneticButton
                onClick={onStartProject}
                className="group inline-flex items-center gap-2 rounded-full bg-charcoal px-5 py-2.5 font-ui text-[11px] font-semibold uppercase tracking-[0.16em] text-ivory transition-colors duration-300 hover:bg-terracotta hover:text-[#F7F4EC]"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </MagneticButton>
            </div>

            {/* Mobile Trigger */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-charcoal/15 bg-ivory-warm/80 text-charcoal transition-colors hover:border-terracotta hover:text-terracotta lg:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </motion.div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 bg-black/45 backdrop-blur-sm lg:hidden"
            onClick={() => setMobileOpen(false)}
          >
            <motion.aside
              initial={prefersReducedMotion ? { x: 0 } : { x: "100%" }}
              animate={{ x: 0 }}
              exit={prefersReducedMotion ? { x: 0 } : { x: "100%" }}
              transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="ml-auto flex h-full w-full max-w-sm flex-col justify-between bg-ivory px-7 pb-10 pt-28 shadow-2xl"
              aria-label="Mobile navigation"
            >
              <nav className="flex flex-col gap-1">
                {navLinks.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      scrollToSection(item.id);
                    }}
                    className="flex w-full cursor-pointer items-baseline justify-between border-b border-charcoal/10 py-4 text-left font-serif text-2xl text-charcoal transition-colors hover:text-terracotta"
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-[11px] tracking-[0.2em] text-terracotta">
                      0{idx + 1}
                    </span>
                  </button>
                ))}
              </nav>

              <div className="space-y-5">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onStartProject();
                  }}
                  className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-terracotta px-6 py-4 font-ui text-xs font-semibold uppercase tracking-[0.18em] text-[#F7F4EC] transition-colors hover:bg-terracotta-dark"
                >
                  <span>Start a Project</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
                <p className="text-center font-mono text-[10px] uppercase tracking-[0.22em] text-charcoal-soft">
                  AYVOR // Engineered for Impact.
                </p>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
