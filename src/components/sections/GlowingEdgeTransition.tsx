"use client";

import React, { useEffect, useRef } from "react";

/**
 * Scroll-reactive curved glowing horizon transitioning from the dark Obsidian
 * Hero (#060911 + Blueprint Blue #064EF5) into the Warm Cream (#F7F1E7) surface.
 *
 * Uses compositor-only GPU transforms & opacity driven by requestAnimationFrame
 * so the sweeping convex curve and blurred cobalt-blue edge glow gently morph
 * as the visitor scrolls, with static fallback for prefers-reduced-motion.
 */
export function GlowingEdgeTransition() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const auraRef = useRef<HTMLDivElement | null>(null);
  const creamRimRef = useRef<HTMLDivElement | null>(null);
  const creamCoreRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      // 0 when entering bottom of viewport -> 1 as it approaches top of viewport
      const raw = (vh - rect.top) / (vh + rect.height * 0.45);
      const p = reduceMotion ? 0.45 : Math.max(0, Math.min(1, raw));

      // Smooth cubic ease
      const eased = p * p * (3 - 2 * p);

      if (auraRef.current) {
        // Cobalt-blue horizon glow blooms subtly as the user scrolls across the seam
        const glowScaleX = 0.94 + eased * 0.16;
        const glowY = (1 - eased) * 18;
        const glowOpacity = 0.72 + Math.sin(eased * Math.PI) * 0.28;
        auraRef.current.style.transform = `translate3d(0, ${glowY.toFixed(1)}px, 0) scaleX(${glowScaleX.toFixed(3)})`;
        auraRef.current.style.opacity = glowOpacity.toFixed(3);
      }

      if (creamRimRef.current) {
        // Blurred convex cream edge gently lifts & widens as you scroll into Selected Work
        const rimY = (1 - eased) * 34;
        const rimScaleX = 0.9 + eased * 0.22;
        creamRimRef.current.style.transform = `translate3d(0, ${rimY.toFixed(1)}px, 0) scaleX(${rimScaleX.toFixed(3)})`;
      }

      if (creamCoreRef.current) {
        const coreY = (1 - eased) * 28;
        const coreScaleX = 0.92 + eased * 0.18;
        creamCoreRef.current.style.transform = `translate3d(0, ${coreY.toFixed(1)}px, 0) scaleX(${coreScaleX.toFixed(3)})`;
      }
    };

    const schedule = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    update();
    if (!reduceMotion) {
      window.addEventListener("scroll", schedule, { passive: true });
      window.addEventListener("resize", schedule, { passive: true });
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="relative z-20 -mt-14 sm:-mt-20 h-48 sm:h-60 lg:h-76 w-full overflow-x-clip pointer-events-none select-none"
    >
      {/* 1. Blurred Cobalt-Obsidian Luminous Horizon matching the Hero backdrop */}
      <div
        ref={auraRef}
        className="absolute -left-[24%] bottom-[12%] h-[112%] w-[148%] rounded-[50%] will-change-transform"
        style={{
          background:
            "radial-gradient(60% 66% at 62% 56%, rgba(59, 130, 246, 0.56) 0%, rgba(6, 78, 245, 0.4) 34%, rgba(30, 58, 138, 0.22) 56%, rgba(6, 9, 17, 0) 78%)",
          filter: "blur(46px)",
        }}
      />

      {/* 2. Completely Blurred Convex Warm-Cream Rim (dissolves the curve organically into the glow) */}
      <div
        ref={creamRimRef}
        className="absolute -left-[28%] top-[36%] h-[230%] w-[156%] rounded-[50%] will-change-transform"
        style={{
          background:
            "radial-gradient(75% 58% at 50% 0%, rgba(247, 241, 231, 0.96) 0%, rgba(247, 241, 231, 0.98) 42%, #F7F1E7 100%)",
          boxShadow:
            "0 -26px 84px 20px rgba(6, 78, 245, 0.46), 0 -10px 44px 10px rgba(147, 197, 253, 0.34)",
          filter: "blur(24px)",
        }}
      />

      {/* 3. Soft Feathered Cream Dome Core anchoring seamlessly into #F7F1E7 below */}
      <div
        ref={creamCoreRef}
        className="absolute -left-[26%] top-[46%] h-[220%] w-[152%] rounded-[50%] bg-[#F7F1E7] will-change-transform"
        style={{
          filter: "blur(14px)",
        }}
      />

      {/* 4. Solid Warm Cream Base Seal so zero gap or dark bleed ever appears above Selected Work */}
      <div
        className="absolute inset-x-0 bottom-0 h-14 sm:h-16"
        style={{
          background:
            "linear-gradient(180deg, rgba(247, 241, 231, 0) 0%, rgba(247, 241, 231, 0.94) 52%, #F7F1E7 100%)",
        }}
      />
    </div>
  );
}
