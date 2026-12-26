import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { CATEGORY_MAP, DIVISION_MAP } from "@/config/divisions";
import type { Project } from "@/data/projects";
import { SmartVideo } from "@/components/media/SmartVideo";
import { ProjectBrandMark } from "@/components/portfolio/ProjectBrandMark";
import { CuriousMeIphoneStage } from "@/components/portfolio/showcases/CuriousMeIphoneStage";

interface ProjectCardProps {
  project: Project;
  priority?: boolean;
  showDivision?: boolean;
  darkSurface?: boolean;
}

export function ProjectCard({
  project,
  priority = false,
  showDivision = true,
  darkSurface = false,
}: ProjectCardProps) {
  const division = DIVISION_MAP[project.division];
  const primaryCat = CATEGORY_MAP[project.primaryCategory];
  const fallbackPoster =
    project.heroVideo?.poster ??
    project.media.heroDesktop?.src ??
    project.media.heroMobile?.src;

  return (
    <article
      className={`group flex flex-col justify-between rounded-[22px] border p-4 sm:p-5 transition-colors duration-300 ${
        darkSurface
          ? "border-white/10 bg-[#0B101E] text-white hover:border-white/25"
          : "border-[#E2D5C4] bg-[#FFFFFF] text-[#111111] shadow-[0_12px_30px_-24px_rgba(17,17,17,0.12)] hover:border-[#111111]/30"
      }`}
    >
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-3 px-0.5">
          <ProjectBrandMark
            slug={project.slug}
            compact
            tone={darkSurface ? "light" : "dark"}
          />
          <span
            className={`shrink-0 text-[10.5px] font-semibold uppercase tracking-[0.16em] ${
              darkSurface ? "text-white/45" : "text-[#635F59]"
            }`}
          >
            {project.statusLabel}
          </span>
        </div>

        {project.slug === "curiousme" ? (
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[14px] border border-[#E2D5C4]/70 bg-[#FAF6F0]">
            <CuriousMeIphoneStage variant="card" className="h-full w-full" />
          </div>
        ) : (
          <Link
            href={`/work/${project.slug}`}
            className="block relative aspect-[16/10] w-full overflow-hidden rounded-[14px] border border-[#E2D5C4]/70 bg-[#FAF6F0]"
          >
            {project.heroVideo ? (
              <SmartVideo
                src={project.heroVideo.src}
                mobileSrc={project.heroVideo.mobileSrc}
                poster={project.heroVideo.poster}
                alt={project.heroVideo.alt}
                projectSlug={project.slug}
                priority={priority}
                showControls
                className="h-full w-full"
              />
            ) : fallbackPoster ? (
              <Image
                src={fallbackPoster}
                alt={`${project.name} preview`}
                fill
                sizes="(max-width: 768px) 95vw, 600px"
                className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
              />
            ) : null}
          </Link>
        )}

        {/* Single-line Editorial Metadata Bar */}
        <div className="flex items-center justify-between gap-3 pt-0.5 text-[11px] font-semibold uppercase tracking-[0.14em]">
          <span
            className={`inline-flex items-center gap-2 min-w-0 truncate ${
              darkSurface ? "text-white/70" : "text-[#635F59]"
            }`}
          >
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 shrink-0"
              style={{
                backgroundColor: primaryCat?.color ?? division.accent,
              }}
            />
            <span className="truncate">
              {showDivision ? `${division.shortName} · ` : ""}
              {primaryCat ? primaryCat.label : project.category}
            </span>
          </span>
        </div>

        <div className="space-y-1.5">
          <h3 className="font-display text-xl sm:text-2xl font-extrabold tracking-[-0.02em]">
            <Link
              href={`/work/${project.slug}`}
              className="hover:text-[#064EF5] transition-colors"
            >
              {project.name}
            </Link>
          </h3>
          <p
            className={`text-[14px] sm:text-[14.5px] leading-relaxed line-clamp-2 ${
              darkSurface ? "text-white/75" : "text-[#3A3835]"
            }`}
          >
            {project.shortTagline}
          </p>
        </div>
      </div>

      <div
        className={`mt-5 flex items-center justify-between gap-3 border-t pt-4 ${
          darkSurface ? "border-white/10" : "border-[#E2D5C4]"
        }`}
      >
        <Link
          href={`/work/${project.slug}`}
          className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold hover:text-[#064EF5] transition-colors"
        >
          <span>View case study</span>
          <ArrowRight
            className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </Link>

        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-1 text-[12.5px] font-medium transition-colors ${
              darkSurface
                ? "text-white/60 hover:text-white"
                : "text-[#635F59] hover:text-[#111111]"
            }`}
          >
            <span>{project.liveDomainLabel ?? "Live"}</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        )}
      </div>
    </article>
  );
}
