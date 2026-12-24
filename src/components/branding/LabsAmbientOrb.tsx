"use client";

import React, { useState } from "react";
import { Pause, Play } from "lucide-react";

export function LabsAmbientOrb() {
  const [paused, setPaused] = useState(false);

  return (
    <div className="relative mx-auto flex h-[280px] w-[280px] sm:h-[340px] sm:w-[340px] items-center justify-center select-none">
      {/* Eased luminous violet-cobalt horizon halo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-full blur-3xl opacity-85"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(124, 92, 250, 0.36) 0%, rgba(6, 78, 245, 0.16) 42%, rgba(7, 8, 14, 0) 74%)",
        }}
      />

      {/* 3D CSS Perspective Orbital Gyroscope */}
      <div
        aria-hidden="true"
        className={`relative flex h-full w-full items-center justify-center ${
          paused ? "labs-orbit-paused" : "labs-orbit-running"
        }`}
        style={{ perspective: "900px" }}
      >
        <div className="labs-ring-a absolute h-[230px] w-[230px] sm:h-[280px] sm:w-[280px] rounded-full border border-[#C4B5FD]/45 shadow-[0_0_24px_rgba(124,92,250,0.22)]" />
        <div className="labs-ring-b absolute h-[200px] w-[200px] sm:h-[246px] sm:w-[246px] rounded-full border border-[#60A5FA]/35" />
        <div className="labs-ring-c absolute h-[168px] w-[168px] sm:h-[206px] sm:w-[206px] rounded-full border border-dashed border-white/25" />

        {/* Sculpted obsidian-violet core sphere */}
        <div
          className="relative h-24 w-24 sm:h-28 sm:w-28 rounded-full border border-white/20 shadow-[0_0_50px_rgba(124,92,250,0.45)]"
          style={{
            background:
              "radial-gradient(circle at 32% 28%, rgba(233, 213, 255, 0.65) 0%, rgba(124, 92, 250, 0.55) 26%, rgba(17, 15, 38, 0.94) 68%, rgba(7, 8, 14, 1) 100%)",
          }}
        />
      </div>

      {/* WCAG 2.2.2 Pause / Play Motion Control */}
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        aria-label={paused ? "Play orbital motion" : "Pause orbital motion"}
        className="absolute bottom-2 right-2 inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-[#07080E]/80 text-white/75 backdrop-blur-md hover:border-white/40 hover:text-white transition-colors cursor-pointer"
      >
        {paused ? (
          <Play className="h-3.5 w-3.5 translate-x-[1px]" aria-hidden="true" />
        ) : (
          <Pause className="h-3.5 w-3.5" aria-hidden="true" />
        )}
      </button>
    </div>
  );
}
