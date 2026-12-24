"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Pause, Play } from "lucide-react";
import { DIVISION_MAP } from "@/config/divisions";
import { getFeaturedHeroProjects } from "@/data/projects";
import { SmartVideo } from "@/components/media/SmartVideo";

export function HeroComposition({ className = "" }: { className?: string }) {
  const showcaseProjects = getFeaturedHeroProjects();
  const [activeIndex, setActiveIndex] = useState(0);
  const [autoRotate, setAutoRotate] = useState(true);

  useEffect(() => {
    if (!autoRotate || showcaseProjects.length <= 1) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % showcaseProjects.length);
    }, 6200);
    return () => clearInterval(timer);
  }, [autoRotate, showcaseProjects.length]);

  const active = showcaseProjects[activeIndex];
  if (!active || !active.heroVideo) return null;

  const divMeta = DIVISION_MAP[active.division];

  return (
    <div className={`relative w-full select-none ${className}`}>
      <div className="relative mx-auto w-full max-w-[680px] animate-hero-stage">
        {/* Ambient Blueprint Blue depth glow behind frame */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-4 rounded-[32px] opacity-60 blur-2xl"
          style={{
            background:
              "radial-gradient(65% 65% at 70% 35%, rgba(6, 78, 245, 0.32) 0%, rgba(14, 34, 92, 0.08) 55%, rgba(6, 9, 17, 0) 100%)",
          }}
        />

        {/* Main Cinematic Video Showcase Panel */}
        <div className="relative overflow-hidden rounded-[22px] border border-white/14 bg-[#0B101E] shadow-[0_32px_80px_-24px_rgba(0,0,0,0.85)]">
          <div className="relative aspect-[16/10] w-full bg-[#060911]">
            <SmartVideo
              key={active.slug}
              src={active.heroVideo.src}
              mobileSrc={active.heroVideo.mobileSrc}
              poster={active.heroVideo.poster}
              alt={active.heroVideo.alt}
              projectSlug={active.slug}
              priority
              autoPlay={autoRotate}
              showControls={false}
              className="h-full w-full"
            />

            {/* Top-left division pill only (no dot, no right pill) */}
            <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-start px-4 py-3.5">
              <span className="inline-flex items-center rounded-full bg-[#060911]/80 px-3 py-1 text-[11px] font-semibold tracking-[0.06em] text-white backdrop-blur-md border border-white/15">
                {divMeta.name}
              </span>
            </div>
          </div>

          {/* Dark obsidian editorial caption bar below video */}
          <div className="flex items-center justify-between gap-4 border-t border-white/10 bg-[#0B101E]/95 px-5 py-3.5">
            <div className="min-w-0">
              <p className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-white/55 truncate">
                <span
                  style={{
                    color:
                      active.division === "technologies"
                        ? "#34D399"
                        : active.division === "labs"
                          ? "#C4B5FD"
                          : "#60A5FA",
                  }}
                >
                  {divMeta.shortName}
                </span>
                {" · "}
                {active.industry}
              </p>
              <p className="font-display text-[17px] font-extrabold tracking-[-0.02em] text-white truncate">
                {active.name}
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setAutoRotate((prev) => !prev)}
                aria-label={
                  autoRotate
                    ? "Pause showcase rotation"
                    : "Resume showcase rotation"
                }
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white hover:border-white/40 hover:bg-white/10 transition-colors cursor-pointer"
              >
                {autoRotate ? (
                  <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                ) : (
                  <Play className="w-3.5 h-3.5 translate-x-[1px]" aria-hidden="true" />
                )}
              </button>
              <Link
                href={`/work/${active.slug}`}
                className="inline-flex items-center gap-1 whitespace-nowrap rounded-full bg-white px-3.5 py-1.5 text-[12px] font-semibold text-[#060911] hover:bg-[#064EF5] hover:text-white transition-colors"
              >
                <span>Explore</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        {/* Minimal Underline Project Switcher */}
        <div
          role="tablist"
          aria-label="Select featured project preview"
          className="relative mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-white/12"
        >
          {showcaseProjects.map((project, idx) => {
            const isSelected = idx === activeIndex;
            const dMeta = DIVISION_MAP[project.division];
            return (
              <button
                key={project.slug}
                type="button"
                role="tab"
                aria-selected={isSelected}
                data-track-action="hero_project_switch"
                data-track-label={project.name}
                onClick={() => {
                  setActiveIndex(idx);
                  setAutoRotate(false);
                }}
                style={{
                  borderBottomColor: isSelected ? dMeta.accent : "transparent",
                }}
                className={`-mb-px border-b-2 pb-2.5 text-[12.5px] font-semibold transition-colors duration-200 cursor-pointer ${
                  isSelected
                    ? "text-white"
                    : "text-white/55 hover:text-white/90"
                }`}
              >
                {project.name}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
