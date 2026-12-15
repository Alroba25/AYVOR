"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { AyvorLogo } from "@/components/brand/AyvorLogo";

export function PageIntroLoader() {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion) {
      setVisible(false);
      return;
    }

    const start = performance.now();
    const duration = 640;
    let raf = 0;

    const tick = (now: number) => {
      const pct = Math.min(100, Math.round(((now - start) / duration) * 100));
      setProgress(pct);
      if (pct < 100) {
        raf = window.requestAnimationFrame(tick);
      } else {
        window.setTimeout(() => setVisible(false), 120);
      }
    };

    raf = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(raf);
  }, [prefersReducedMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="ayvor-stage-loader"
          initial={{ y: 0 }}
          exit={{
            y: "-100%",
            transition: { duration: 0.6, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-80 flex flex-col items-center justify-center overflow-hidden bg-ivory px-6 select-none will-change-transform"
          aria-hidden="true"
        >
          <div className="pointer-events-none absolute inset-0 bg-architectural-grid opacity-55" />
          <div
            className="pointer-events-none absolute h-72 w-72 rounded-full opacity-30 blur-[100px]"
            style={{ background: "#C96A44" }}
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, y: -14, transition: { duration: 0.25 } }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex w-full max-w-md flex-col items-center"
          >
            <p className="mb-6 font-mono text-[11px] uppercase tracking-[0.26em] text-terracotta sm:text-xs">
              AYVOR // STAGE 01
            </p>

            <div className="mb-7">
              <AyvorLogo variant="descriptor" size="xl" />
            </div>

            <div className="w-56 space-y-2">
              <div className="h-0.75 w-full overflow-hidden rounded-full bg-charcoal/10">
                <div
                  className="h-full rounded-full bg-linear-to-r from-terracotta via-terracotta-soft to-olive"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em] text-charcoal-soft">
                <span>Initializing Systems</span>
                <span className="font-semibold text-terracotta">
                  {String(progress).padStart(2, "0")}%
                </span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
