"use client";

import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  divisions,
  projectCategories,
  type CategorySlug,
  type DivisionId,
} from "@/config/divisions";
import type { Project } from "@/data/projects";
import { ProjectCard } from "@/components/portfolio/ProjectCard";
import { trackEvent } from "@/lib/analytics";

interface WorkArchiveClientProps {
  projects: Project[];
}

export function WorkArchiveClient({ projects }: WorkArchiveClientProps) {
  const [divisionFilter, setDivisionFilter] = useState<"all" | DivisionId>("all");
  const [categoryFilter, setCategoryFilter] = useState<"all" | CategorySlug>("all");

  const visible = useMemo(() => {
    return projects.filter((p) => {
      const divMatch = divisionFilter === "all" || p.division === divisionFilter;
      const catMatch =
        categoryFilter === "all" ||
        p.primaryCategory === categoryFilter ||
        p.secondaryCategories.includes(categoryFilter);
      return divMatch && catMatch;
    });
  }, [projects, divisionFilter, categoryFilter]);

  const scrollToArchiveTopIfScrolled = () => {
    if (typeof window === "undefined") return;
    const threshold = window.innerWidth >= 1024 ? 140 : 520;
    if (window.scrollY > threshold) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleDivisionChange = (val: "all" | DivisionId) => {
    setDivisionFilter(val);
    scrollToArchiveTopIfScrolled();
    trackEvent("project_category_filter", {
      filter_type: "division",
      filter_value: val,
    });
  };

  const handleCategoryChange = (val: "all" | CategorySlug) => {
    setCategoryFilter(val);
    scrollToArchiveTopIfScrolled();
    trackEvent("project_category_filter", {
      filter_type: "category",
      filter_value: val,
    });
  };

  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
      {/* Koto-style Sticky Left Filter Rail (Desktop) & Compact Top Filter Bar (Mobile) */}
      <aside className="lg:col-span-4 xl:col-span-3 lg:sticky lg:top-24 space-y-7">
        <div className="space-y-3">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#60A5FA]">
            Our Work
          </p>
          <h1 className="font-display text-4xl sm:text-[42px] font-extrabold tracking-[-0.035em] leading-[1.03] text-white">
            Products, platforms &amp; client builds<span className="text-[#064EF5]">.</span>
          </h1>
          <p className="text-[14.5px] leading-relaxed text-white/65">
            {visible.length} verified build{visible.length === 1 ? "" : "s"} across Studio and Technologies.
          </p>
        </div>

        {/* Division Selector */}
        <div className="space-y-2.5 border-t border-white/10 pt-5">
          <p className="text-[10.5px] font-bold uppercase tracking-[0.18em] text-white/45">
            Division
          </p>
          <div
            role="tablist"
            aria-label="Filter by Daydream division"
            className="flex flex-wrap gap-2 lg:flex-col lg:gap-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={divisionFilter === "all"}
              onClick={() => handleDivisionChange("all")}
              className={`flex items-center justify-between gap-2.5 rounded-xl px-3 py-2 text-[13.5px] font-semibold transition-colors cursor-pointer ${
                divisionFilter === "all"
                  ? "bg-white/10 text-white"
                  : "text-white/60 hover:bg-white/[0.04] hover:text-white"
              }`}
            >
              <span>All Divisions</span>
              <span className="text-xs font-normal text-white/45">{projects.length}</span>
            </button>
            {divisions.map((d) => {
              const count = projects.filter((p) => p.division === d.id).length;
              const active = divisionFilter === d.id;
              return (
                <button
                  key={d.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleDivisionChange(d.id)}
                  className={`flex items-center justify-between gap-2.5 rounded-xl px-3 py-2 text-[13.5px] font-semibold transition-colors cursor-pointer ${
                    active
                      ? "bg-white/10 text-white"
                      : "text-white/60 hover:bg-white/[0.04] hover:text-white"
                  }`}
                >
                  <span className="inline-flex items-center gap-2.5">
                    <span
                      aria-hidden="true"
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: d.accent }}
                    />
                    <span>{d.shortName}</span>
                  </span>
                  <span className="text-xs font-normal text-white/45">{count}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Category Filter */}
        <div className="space-y-2.5 border-t border-white/10 pt-5">
          <p className="text-[10.5px] font-bold uppercase tracking-[0.18em] text-white/45">
            Discipline
          </p>
          <div
            role="group"
            aria-label="Filter by project category"
            className="flex flex-wrap gap-1.5"
          >
            <button
              type="button"
              aria-pressed={categoryFilter === "all"}
              onClick={() => handleCategoryChange("all")}
              className={`rounded-lg border px-2.5 py-1.5 text-[11.5px] font-semibold transition-colors cursor-pointer ${
                categoryFilter === "all"
                  ? "border-white/40 bg-white/10 text-white"
                  : "border-white/10 bg-transparent text-white/55 hover:border-white/25 hover:text-white"
              }`}
            >
              All
            </button>
            {projectCategories.map((cat) => {
              const active = categoryFilter === cat.slug;
              return (
                <button
                  key={cat.slug}
                  type="button"
                  aria-pressed={active}
                  onClick={() => handleCategoryChange(cat.slug)}
                  style={{
                    borderColor: active ? cat.color : undefined,
                  }}
                  className={`rounded-lg border px-2.5 py-1.5 text-[11.5px] font-semibold transition-colors cursor-pointer ${
                    active
                      ? "bg-white/10 text-white"
                      : "border-white/10 bg-transparent text-white/55 hover:border-white/25 hover:text-white"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>
      </aside>

      {/* Main Dark Case Study Grid */}
      <div
        className="lg:col-span-8 xl:col-span-9 min-h-[420px]"
        style={{ overflowAnchor: "none" }}
      >
        {visible.length > 0 ? (
          <motion.div
            key={`${divisionFilter}-${categoryFilter}`}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 gap-6 md:grid-cols-2"
          >
            {visible.map((project, idx) => (
              <ProjectCard
                key={project.slug}
                project={project}
                priority={idx < 2}
                darkSurface
              />
            ))}
          </motion.div>
        ) : (
          <div className="rounded-3xl border border-white/10 bg-[#0B101E] p-12 text-center space-y-3">
            <p className="font-display text-xl font-bold text-white">
              No published projects match this filter yet.
            </p>
            <p className="text-sm text-white/60">
              {divisionFilter === "labs"
                ? "Daydream Labs is currently in early research exploration. Check back as prototypes are published."
                : "Try clearing one of the filters to explore all Studio and Technologies work."}
            </p>
            <button
              type="button"
              onClick={() => {
                setDivisionFilter("all");
                setCategoryFilter("all");
              }}
              className="mt-2 inline-flex items-center rounded-full bg-[#064EF5] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#2563EB] transition-colors cursor-pointer"
            >
              Reset filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
