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
      <div className="relative mx-auto w-full max-w-[660px] animate-hero-stage">
        {/* Main Cinematic Video Showcase Panel */}
          <div className="overflow-hidden rounded-[22px] border border-[#E2D5C4] bg-[#FFFFFF] shadow-[0_28px_68px_-24px_rgba(48,36,20,0.22)]">
            <div className="relative aspect-[16/10] w-full bg-[#111111]">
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

              {/* Top-left division pill only (right status pill and dot removed) */}
              <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-start px-4 py-3.5">
                <span className="inline-flex items-center rounded-full bg-[#111111]/75 px-3 py-1 text-[11px] font-semibold tracking-[0.06em] text-white backdrop-blur-md border border-white/15">
                  {divMeta.name}
                </span>
              </div>
            </div>

            {/* Clean editorial caption bar below video (no overlap on bright frames) */}
            <div className="flex items-center justify-between gap-4 border-t border-[#E2D5C4] bg-[#FAF6F0] px-5 py-3.5">
              <div className="min-w-0">
                <p className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#635F59] truncate">
                  <span style={{ color: divMeta.accent }}>{divMeta.shortName}</span>
                  {" · "}
                  {active.statusLabel}
                </p>
                <p className="font-display text-[17px] font-extrabold tracking-[-0.02em] text-[#111111] truncate">
                  {active.name}
                  <span className="ml-2 font-sans text-[12.5px] font-normal text-[#635F59]">
                    {active.industry}
                  </span>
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
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#E2D5C4] bg-[#FFFFFF] text-[#111111] hover:border-[#111111] transition-colors cursor-pointer"
                >
                  {autoRotate ? (
                    <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                  ) : (
                    <Play className="w-3.5 h-3.5 translate-x-[1px]" aria-hidden="true" />
                  )}
                </button>
                <Link
                  href={`/work/${active.slug}`}
                  className="inline-flex items-center gap-1 rounded-full bg-[#111111] px-3.5 py-1.5 text-[12px] font-semibold text-white hover:bg-[#064EF5] transition-colors"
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
            className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-[#E2D5C4]"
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
                  className={`-mb-px border-b-2 pb-2.5 text-[12.5px] font-semibold transition-colors duration-200 cursor-pointer ${isSelected
                    ? "text-[#111111]"
                    : "text-[#635F59] hover:text-[#111111]"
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
