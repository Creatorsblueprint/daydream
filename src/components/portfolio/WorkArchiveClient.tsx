"use client";

import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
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

  const handleDivisionChange = (val: "all" | DivisionId) => {
    setDivisionFilter(val);
    trackEvent("project_category_filter", {
      filter_type: "division",
      filter_value: val,
    });
  };

  const handleCategoryChange = (val: "all" | CategorySlug) => {
    setCategoryFilter(val);
    trackEvent("project_category_filter", {
      filter_type: "category",
      filter_value: val,
    });
  };

  return (
    <div className="space-y-8">
      {/* Dual-Level Architectural Filter Controls */}
      <div className="space-y-5">
        {/* Primary Division Underline Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E2D5C4]">
          <div
            role="tablist"
            aria-label="Filter by Daydream division"
            className="flex flex-wrap items-center gap-x-6 gap-y-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={divisionFilter === "all"}
              onClick={() => handleDivisionChange("all")}
              className={`-mb-px border-b-2 pb-3 text-[13.5px] font-semibold transition-colors cursor-pointer ${
                divisionFilter === "all"
                  ? "border-[#111111] text-[#111111]"
                  : "border-transparent text-[#635F59] hover:text-[#111111]"
              }`}
            >
              All <span className="font-normal opacity-60">({projects.length})</span>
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
                  style={{
                    borderBottomColor: active ? d.accent : "transparent",
                  }}
                  className={`-mb-px border-b-2 pb-3 text-[13.5px] font-semibold transition-colors cursor-pointer ${
                    active ? "text-[#111111]" : "text-[#635F59] hover:text-[#111111]"
                  }`}
                >
                  {d.shortName}{" "}
                  <span className="font-normal opacity-60">({count})</span>
                </button>
              );
            })}
          </div>

          <span className="pb-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#635F59]">
            {visible.length} project{visible.length === 1 ? "" : "s"}
          </span>
        </div>

        {/* Category Flat Text Toggles */}
        <div
          role="group"
          aria-label="Filter by project category"
          className="flex flex-wrap items-center gap-x-5 gap-y-2"
        >
          <button
            type="button"
            aria-pressed={categoryFilter === "all"}
            onClick={() => handleCategoryChange("all")}
            className={`border-b-2 pb-1 text-[12px] font-semibold uppercase tracking-[0.1em] transition-colors cursor-pointer ${
              categoryFilter === "all"
                ? "border-[#111111] text-[#111111]"
                : "border-transparent text-[#635F59] hover:text-[#111111]"
            }`}
          >
            All Categories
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
                  borderBottomColor: active ? cat.color : "transparent",
                }}
                className={`border-b-2 pb-1 text-[12px] font-semibold transition-colors cursor-pointer ${
                  active ? "text-[#111111]" : "text-[#635F59] hover:text-[#111111]"
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Animated Project Grid */}
      {visible.length > 0 ? (
        <motion.div layout className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          <AnimatePresence mode="popLayout">
            {visible.map((project, idx) => (
              <motion.div
                key={project.slug}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              >
                <ProjectCard project={project} priority={idx < 2} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      ) : (
        <div className="rounded-3xl border border-[#E2D5C4] bg-[#FFFFFF] p-12 text-center space-y-3">
          <p className="font-display text-xl font-bold text-[#111111]">
            No published projects match this filter yet.
          </p>
          <p className="text-sm text-[#635F59]">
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
            className="mt-2 inline-flex items-center rounded-full bg-[#111111] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#064EF5] transition-colors cursor-pointer"
          >
            Reset filters
          </button>
        </div>
      )}
    </div>
  );
}
