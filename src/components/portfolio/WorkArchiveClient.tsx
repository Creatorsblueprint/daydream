"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { Project, ProjectKind } from "@/data/projects";
import { ProjectVisualStage } from "@/components/portfolio/ProjectVisualStage";

interface WorkArchiveClientProps {
  projects: Project[];
  hasConcepts: boolean;
}

type FilterValue = "all" | ProjectKind;

export function WorkArchiveClient({
  projects,
  hasConcepts,
}: WorkArchiveClientProps) {
  const [filter, setFilter] = useState<FilterValue>("all");

  const filters: { value: FilterValue; label: string }[] = [
    { value: "all", label: "All work" },
    { value: "flagship", label: "Flagship platforms" },
    { value: "client", label: "Client builds" },
    ...(hasConcepts
      ? [{ value: "concept" as const, label: "What If? concepts" }]
      : []),
  ];

  const visible =
    filter === "all"
      ? projects
      : projects.filter((project) => project.kind === filter);

  return (
    <div className="space-y-10">
      <div
        role="group"
        aria-label="Filter projects by category"
        className="flex flex-wrap items-center gap-2"
      >
        {filters.map((item) => {
          const active = filter === item.value;
          return (
            <button
              key={item.value}
              type="button"
              data-track-action="work_archive_filter"
              data-track-label={item.label}
              onClick={() => setFilter(item.value)}
              aria-pressed={active}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors duration-150 cursor-pointer min-h-[40px] ${
                active
                  ? "bg-[#111111] text-[#FFFFFF]"
                  : "border border-[#E2D5C4] bg-[#FAF6F0] text-[#3A3835] hover:border-[#111111] hover:text-[#111111]"
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
        {visible.map((project, idx) => (
          <article
            key={project.slug}
            className="flex flex-col justify-between rounded-3xl border border-[#E2D5C4] bg-[#FFFFFF] p-5 sm:p-7"
          >
            <div className="space-y-5">
              <ProjectVisualStage
                project={project}
                variant="card"
                priority={idx < 2}
              />

              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                <span className="text-xs font-semibold uppercase tracking-[0.15em] text-[#635F59]">
                  {project.category}
                </span>
                {project.productBadge && (
                  <span
                    className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold"
                    style={{
                      backgroundColor: project.theme.badgeBg,
                      color: project.theme.badgeText,
                    }}
                  >
                    {project.productBadge}
                  </span>
                )}
              </div>

              <div className="space-y-2">
                <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-[#111111]">
                  {project.name}
                </h2>
                <p className="text-[15px] leading-relaxed text-[#3A3835]">
                  {project.shortTagline}
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#E2D5C4] pt-5">
              <Link
                href={`/work/${project.slug}`}
                className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#111111] hover:text-[#064EF5] transition-colors duration-200"
              >
                <span>View case study</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>

              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm font-medium text-[#635F59] hover:text-[#111111] transition-colors duration-200"
                >
                  <span>{project.liveDomainLabel ?? "Live site"}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
