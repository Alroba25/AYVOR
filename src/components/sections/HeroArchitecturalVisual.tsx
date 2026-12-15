"use client";

import React, { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";

interface Point3D {
  x: number;
  y: number;
  z: number;
}

interface Node3D extends Point3D {
  phase: number;
  size: number;
  accent: "terracotta" | "olive" | "charcoal";
}

interface Ripple {
  startTime: number;
}

export function HeroArchitecturalVisual() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const emblemRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });
  const ripplesRef = useRef<Ripple[]>([]);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let animationFrameId = 0;
    let isVisible = true;
    let isDarkMode = document.documentElement.classList.contains("dark");
    let width = 0;
    let height = 0;
    let dpr = 1;
    let cachedGlow: CanvasGradient | null = null;
    let cachedCx = 0;
    let cachedCy = 0;
    let cachedScale = 1;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      cachedCx = width * 0.5;
      cachedCy = height * 0.46;
      cachedScale = Math.min(width, height) * 0.37;
      cachedGlow = ctx.createRadialGradient(
        cachedCx,
        cachedCy,
        cachedScale * 0.05,
        cachedCx,
        cachedCy,
        cachedScale * 1.1
      );
      cachedGlow.addColorStop(0, "rgba(201, 106, 68, 0.32)");
      cachedGlow.addColorStop(0.4, "rgba(201, 106, 68, 0.1)");
      cachedGlow.addColorStop(0.75, "rgba(107, 122, 87, 0.04)");
      cachedGlow.addColorStop(1, "rgba(201, 106, 68, 0)");
    };

    resize();
    window.addEventListener("resize", resize);

    const themeObserver = new MutationObserver(() => {
      isDarkMode = document.documentElement.classList.contains("dark");
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    // Pause canvas RAF automatically when scrolled out of viewport
    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible && !prefersReducedMotion && !animationFrameId) {
          animationFrameId = window.requestAnimationFrame(drawFrame);
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    const nodes: Node3D[] = [
      { x: 0, y: 0.04, z: 0, phase: 0, size: 5.5, accent: "terracotta" },
      { x: -0.76, y: -0.46, z: 0.36, phase: 0.8, size: 3.6, accent: "charcoal" },
      { x: 0.78, y: -0.38, z: -0.28, phase: 1.7, size: 3.8, accent: "olive" },
      { x: -0.62, y: 0.46, z: -0.36, phase: 2.5, size: 3.4, accent: "olive" },
      { x: 0.64, y: 0.44, z: 0.44, phase: 3.3, size: 3.8, accent: "terracotta" },
      { x: 0.02, y: -0.82, z: 0.12, phase: 4.1, size: 3.4, accent: "charcoal" },
      { x: -0.9, y: 0.06, z: -0.14, phase: 4.9, size: 3.2, accent: "terracotta" },
      { x: 0.9, y: 0.02, z: 0.16, phase: 5.6, size: 3.2, accent: "charcoal" },
      { x: 0.08, y: 0.68, z: -0.22, phase: 2.1, size: 3.3, accent: "olive" },
      { x: -0.34, y: -0.2, z: 0.64, phase: 3.9, size: 3.0, accent: "terracotta" },
      { x: 0.34, y: 0.18, z: -0.64, phase: 1.2, size: 3.0, accent: "charcoal" },
    ];

    const edges: [number, number][] = [
      [0, 1], [0, 2], [0, 3], [0, 4], [0, 5], [0, 9], [0, 10],
      [1, 5], [2, 5], [1, 6], [6, 3], [2, 7], [7, 4], [3, 8],
      [4, 8], [9, 4], [10, 2],
    ];

    const project = (
      p: Point3D,
      rotY: number,
      rotX: number,
      scale: number,
      cx: number,
      cy: number
    ) => {
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const x1 = p.x * cosY - p.z * sinY;
      const z1 = p.x * sinY + p.z * cosY;

      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);
      const y2 = p.y * cosX - z1 * sinX;
      const z2 = p.y * sinX + z1 * cosX;

      const perspective = 3.2 / (3.2 - z2);
      return {
        x: cx + x1 * scale * perspective,
        y: cy + y2 * scale * perspective,
        z: z2,
        scale: perspective,
      };
    };

    const drawFrame = (timeMs: number) => {
      animationFrameId = 0;
      if (!isVisible && !prefersReducedMotion) return;

      const t = prefersReducedMotion ? 0.6 : timeMs * 0.0005;

      pointerRef.current.x +=
        (pointerRef.current.targetX - pointerRef.current.x) * 0.08;
      pointerRef.current.y +=
        (pointerRef.current.targetY - pointerRef.current.y) * 0.08;

      if (emblemRef.current && !prefersReducedMotion) {
        const tiltY = pointerRef.current.x * 16 + Math.sin(t * 1.1) * 5;
        const tiltX = -pointerRef.current.y * 12 + Math.cos(t * 0.9) * 3.5;
        const floatY = Math.sin(t * 1.8) * 6;
        emblemRef.current.style.transform = `perspective(900px) translate3d(0, ${floatY}px, 0) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`;
      }

      ctx.clearRect(0, 0, width, height);

      const cx = cachedCx;
      const cy = cachedCy;
      const scale = cachedScale;

      const rotY = Math.sin(t * 0.7) * 0.4 + pointerRef.current.x * 0.36;
      const rotX = 0.15 + Math.cos(t * 0.5) * 0.08 - pointerRef.current.y * 0.22;

      const coreProj = project({ x: 0, y: 0.04, z: 0 }, rotY, rotX, scale, cx, cy);

      // 1. Cached Warm Terracotta Core Aura (zero per-frame gradient allocation)
      if (cachedGlow) {
        ctx.fillStyle = cachedGlow;
        ctx.beginPath();
        ctx.arc(cx, cy, scale * 1.1, 0, Math.PI * 2);
        ctx.fill();
      }

      // Interactive Click-to-Pulse Ripples
      ripplesRef.current = ripplesRef.current.filter(
        (r) => timeMs - r.startTime < 1300
      );
      ripplesRef.current.forEach((r) => {
        const progress = (timeMs - r.startTime) / 1300;
        const radius = scale * (0.18 + progress * 1.2);
        ctx.beginPath();
        ctx.arc(coreProj.x, coreProj.y, radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(201, 106, 68, ${(1 - progress) * 0.6})`;
        ctx.lineWidth = 2.2 * (1 - progress) + 0.5;
        ctx.stroke();
      });

      // 2. Orbital Architectural Rings
      const drawOrbitalRing = (
        radius: number,
        tiltX: number,
        tiltZ: number,
        color: string,
        lineWidth: number,
        dash: number[] = []
      ) => {
        ctx.save();
        ctx.beginPath();
        ctx.setLineDash(dash);
        const ringSteps = 56;
        for (let i = 0; i <= ringSteps; i++) {
          const a = (i / ringSteps) * Math.PI * 2 + t * 0.42;
          const rx = Math.cos(a) * radius;
          const ry = Math.sin(a) * radius * Math.sin(tiltX);
          const rz = Math.sin(a) * radius * Math.cos(tiltX);
          const tx = rx * Math.cos(tiltZ) - ry * Math.sin(tiltZ);
          const ty = rx * Math.sin(tiltZ) + ry * Math.cos(tiltZ);
          const pt = project({ x: tx, y: ty, z: rz }, rotY, rotX, scale, cx, cy);
          if (i === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        }
        ctx.strokeStyle = color;
        ctx.lineWidth = lineWidth;
        ctx.stroke();
        ctx.restore();
      };

      const neutralStroke = isDarkMode
        ? "rgba(247, 244, 236, 0.16)"
        : "rgba(43, 43, 39, 0.13)";

      drawOrbitalRing(1.06, 0.38, -0.18, neutralStroke, 1);
      drawOrbitalRing(0.86, -0.45, 0.28, "rgba(107, 122, 87, 0.3)", 1.1, [4, 6]);
      drawOrbitalRing(0.68, 0.72, 0.14, "rgba(201, 106, 68, 0.36)", 1.25);

      // 3. Interconnected System Nodes & Data Pulses
      const projectedNodes = nodes.map((node, idx) => {
        const floatY = idx === 0 ? 0 : Math.sin(t * 1.9 + node.phase) * 0.035;
        const floatX = idx === 0 ? 0 : Math.cos(t * 1.3 + node.phase) * 0.024;
        return {
          ...project(
            { x: node.x + floatX, y: node.y + floatY, z: node.z },
            rotY,
            rotX,
            scale,
            cx,
            cy
          ),
          node,
        };
      });

      edges.forEach(([aIdx, bIdx], edgeIndex) => {
        const a = projectedNodes[aIdx];
        const b = projectedNodes[bIdx];
        const depthAlpha = Math.max(0.08, Math.min(0.32, (a.scale + b.scale) * 0.11));

        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.strokeStyle =
          aIdx === 0 || bIdx === 0
            ? `rgba(201, 106, 68, ${depthAlpha * 1.2})`
            : isDarkMode
              ? `rgba(247, 244, 236, ${depthAlpha * 0.85})`
              : `rgba(43, 43, 39, ${depthAlpha})`;
        ctx.lineWidth = aIdx === 0 ? 1.1 : 0.85;
        ctx.stroke();

        if (!prefersReducedMotion) {
          const pulsePos = (t * 0.62 + edgeIndex * 0.21) % 1;
          const px = a.x + (b.x - a.x) * pulsePos;
          const py = a.y + (b.y - a.y) * pulsePos;
          ctx.beginPath();
          ctx.arc(px, py, edgeIndex % 2 === 0 ? 2.1 : 1.5, 0, Math.PI * 2);
          ctx.fillStyle =
            edgeIndex % 3 === 0
              ? "rgba(107, 122, 87, 0.9)"
              : "rgba(201, 106, 68, 0.9)";
          ctx.fill();
        }
      });

      const sortedNodes = [...projectedNodes].sort((a, b) => a.z - b.z);
      sortedNodes.forEach(({ x, y, scale: pScale, node }) => {
        if (node.size > 5) return; // Center is occupied by official 3D AYVOR A emblem
        const r = node.size * pScale;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fillStyle =
          node.accent === "terracotta"
            ? "#C96A44"
            : node.accent === "olive"
              ? "#6B7A57"
              : isDarkMode
                ? "#F7F4EC"
                : "#2B2B27";
        ctx.fill();

        ctx.beginPath();
        ctx.arc(x, y, r * 0.42, 0, Math.PI * 2);
        ctx.fillStyle = isDarkMode ? "#121210" : "#FBF9F4";
        ctx.fill();
      });

      if (!prefersReducedMotion && isVisible) {
        animationFrameId = window.requestAnimationFrame(drawFrame);
      }
    };

    animationFrameId = window.requestAnimationFrame(drawFrame);

    return () => {
      observer.disconnect();
      themeObserver.disconnect();
      window.removeEventListener("resize", resize);
      if (animationFrameId) window.cancelAnimationFrame(animationFrameId);
    };
  }, [prefersReducedMotion]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    pointerRef.current.targetX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointerRef.current.targetY = ((e.clientY - rect.top) / rect.height) * 2 - 1;
  };

  const handlePointerLeave = () => {
    pointerRef.current.targetX = 0;
    pointerRef.current.targetY = 0;
  };

  const handleClick = () => {
    if (!prefersReducedMotion) {
      ripplesRef.current.push({ startTime: performance.now() });
    }
  };

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onClick={handleClick}
      className="group relative aspect-[4/4.35] w-full max-w-140 cursor-pointer select-none overflow-hidden rounded-[2.25rem] border border-charcoal/12 bg-linear-to-br from-ivory-light via-ivory to-ivory-warm shadow-[0_36px_90px_-34px_rgba(43,43,39,0.26)] transition-shadow duration-500 hover:shadow-[0_44px_100px_-34px_rgba(201,106,68,0.28)]"
      style={{ contain: "layout paint" }}
      role="img"
      aria-label="Interactive 3D architectural visualization featuring the official AYVOR emblem surrounded by orbital AI and software nodes. Click to pulse."
    >
      <div className="pointer-events-none absolute inset-0 bg-architectural-grid opacity-65" />

      {/* Subtle Ambient Corner Glows (zero-blur radial gradients) */}
      <div className="glow-terracotta-radial pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full" />
      <div className="glow-olive-radial pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 rounded-full" />

      {/* Interactive 3D Orbital Canvas */}
      <canvas ref={canvasRef} className="relative z-10 h-full w-full" />

      {/* Official Sculptural 3D AYVOR A Logo Centerpiece */}
      <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center pb-10">
        <div
          ref={emblemRef}
          className="relative flex items-center justify-center will-change-transform"
        >
          {/* Soft Pulsing Computational Core Halo behind the A */}
          <motion.div
            aria-hidden="true"
            animate={
              prefersReducedMotion
                ? undefined
                : { scale: [0.95, 1.12, 0.95], opacity: [0.32, 0.55, 0.32] }
            }
            transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute h-40 w-40 rounded-full bg-terracotta/30 blur-2xl"
          />
          <img
            src="/brand/ayvor-mark.png"
            alt="AYVOR sculptural emblem"
            draggable={false}
            className="relative z-10 w-48 drop-shadow-[0_24px_38px_rgba(201,106,68,0.38)] sm:w-56"
          />
        </div>
      </div>

      {/* Top Glass Pill: Live Core Indicator */}
      <div className="pointer-events-none absolute left-5 top-5 z-30 flex items-center gap-2.5 rounded-full border border-charcoal/10 bg-ivory-light/90 px-3.5 py-1.5 shadow-sm backdrop-blur-md">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-terracotta opacity-70" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-terracotta" />
        </span>
        <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-charcoal">
          Integrated Core
        </span>
      </div>

      {/* Top Right Official Transparent Emblem Badge */}
      <div className="pointer-events-none absolute right-5 top-5 z-30 flex items-center gap-2 rounded-full border border-charcoal/10 bg-ivory-light/90 px-3 py-1.5 shadow-sm backdrop-blur-md">
        <img
          src="/brand/ayvor-mark.png"
          alt=""
          className="h-4 w-auto object-contain"
          aria-hidden="true"
        />
        <span className="hidden font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-charcoal-soft sm:inline">
          Click to Pulse
        </span>
      </div>

      {/* Floating Multi-Technology Orbit Badges */}
      <div className="pointer-events-none absolute left-4 top-[27%] z-30 hidden animate-float-slow items-center gap-1.5 rounded-full border border-charcoal/10 bg-ivory-light/88 px-3 py-1 shadow-sm backdrop-blur-md sm:flex">
        <span className="h-1.5 w-1.5 rounded-full bg-terracotta" />
        <span className="font-mono text-[9px] font-semibold uppercase tracking-[0.16em] text-charcoal">
          On-Device AI
        </span>
      </div>

      <div className="pointer-events-none absolute right-4 top-[31%] z-30 hidden animate-float-slow-delayed items-center gap-1.5 rounded-full border border-charcoal/10 bg-ivory-light/88 px-3 py-1 shadow-sm backdrop-blur-md sm:flex">
        <span className="h-1.5 w-1.5 rounded-full bg-olive" />
        <span className="font-mono text-[9px] font-semibold uppercase tracking-[0.16em] text-charcoal">
          Cloud &amp; Hybrid
        </span>
      </div>

      <div className="pointer-events-none absolute left-6 bottom-[24%] z-30 hidden animate-float-slow-delayed items-center gap-1.5 rounded-full border border-charcoal/10 bg-ivory-light/88 px-3 py-1 shadow-sm backdrop-blur-md sm:flex">
        <span className="h-1.5 w-1.5 rounded-full bg-olive" />
        <span className="font-mono text-[9px] font-semibold uppercase tracking-[0.16em] text-charcoal">
          Core Software
        </span>
      </div>

      <div className="pointer-events-none absolute right-6 bottom-[25%] z-30 hidden animate-float-slow items-center gap-1.5 rounded-full border border-charcoal/10 bg-ivory-light/88 px-3 py-1 shadow-sm backdrop-blur-md sm:flex">
        <span className="h-1.5 w-1.5 rounded-full bg-terracotta" />
        <span className="font-mono text-[9px] font-semibold uppercase tracking-[0.16em] text-charcoal">
          Systems &amp; Edge
        </span>
      </div>

      {/* Bottom Architectural Telemetry Card */}
      <div className="pointer-events-none absolute inset-x-5 bottom-5 z-30 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-charcoal/10 bg-ivory-light/90 px-4 py-3.5 shadow-[0_12px_30px_-16px_rgba(43,43,39,0.2)] backdrop-blur-md">
        <div>
          <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-terracotta">
            Intelligence Layer
          </p>
          <p className="mt-0.5 font-sans text-xs font-medium text-charcoal">
            On-Device · Cloud · Hybrid Execution
          </p>
        </div>
        <div className="flex items-center gap-2 rounded-full bg-ivory-warm px-3 py-1">
          <span className="h-1.5 w-1.5 rounded-full bg-olive" />
          <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-charcoal">
            Complete Ownership
          </span>
        </div>
      </div>
    </div>
  );
}
