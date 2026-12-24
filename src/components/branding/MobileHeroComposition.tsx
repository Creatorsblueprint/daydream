"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { DIVISION_MAP } from "@/config/divisions";
import { getFeaturedHeroProjects } from "@/data/projects";
import { SmartVideo } from "@/components/media/SmartVideo";

export function MobileHeroComposition({ className = "" }: { className?: string }) {
  const showcaseProjects = getFeaturedHeroProjects();
  const [activeIndex, setActiveIndex] = useState(0);

  const active = showcaseProjects[activeIndex];
  if (!active || !active.heroVideo) return null;

  const divMeta = DIVISION_MAP[active.division];

  return (
    <div className={`w-full space-y-3 ${className}`}>
      <div className="relative overflow-hidden rounded-[18px] border border-white/15 bg-[#0B101E] shadow-[0_20px_50px_-16px_rgba(0,0,0,0.8)]">
        <div className="relative aspect-[16/10] w-full bg-[#060911]">
          <SmartVideo
            key={active.slug}
            src={active.heroVideo.src}
            mobileSrc={active.heroVideo.mobileSrc}
            poster={active.heroVideo.poster}
            alt={active.heroVideo.alt}
            projectSlug={active.slug}
            priority
            showControls
            className="h-full w-full"
          />

          <Link
            href={`/work/${active.slug}`}
            className="absolute bottom-3 left-3 z-20 inline-flex items-center gap-1 whitespace-nowrap rounded-full bg-white/95 px-3 py-1 text-[11.5px] font-semibold text-[#060911] shadow-sm"
          >
            <span>{active.name}</span>
            <ArrowUpRight className="w-3 h-3" style={{ color: divMeta.accent }} aria-hidden="true" />
          </Link>
        </div>
      </div>

      {/* Minimal underline project switcher */}
      <div
        role="tablist"
        aria-label="Select featured project preview"
        className="flex flex-wrap justify-center gap-x-4 gap-y-2 pt-0.5"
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
              onClick={() => setActiveIndex(idx)}
              style={{
                borderBottomColor: isSelected ? dMeta.accent : "transparent",
              }}
              className={`shrink-0 border-b-2 pb-1 text-[11.5px] font-semibold transition-colors cursor-pointer ${
                isSelected ? "text-white" : "text-white/55"
              }`}
            >
              {project.name}
            </button>
          );
        })}
      </div>
    </div>
  );
}
