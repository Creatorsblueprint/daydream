"use client";

import React, { useMemo, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import type { Project } from "@/data/projects";
import { CATEGORY_MAP, DIVISION_MAP } from "@/config/divisions";
import { SmartVideo } from "@/components/media/SmartVideo";
import { ProjectBrandMark } from "@/components/portfolio/ProjectBrandMark";
import { CuriousMeIphoneStage } from "@/components/portfolio/showcases/CuriousMeIphoneStage";
import { Reveal } from "@/components/interactive/Reveal";

interface FloraBentoPortfolioProps {
  projects: Project[];
}

type MobileFilterKey = "all" | "apps-ai" | "websites";

interface BentoTileProps {
  project: Project;
  spanClass: string;
  heightClass: string;
  priority?: boolean;
  delayMs?: number;
  highlightLine?: string;
}

function getDivisionInkColor(divisionId: Project["division"]): string {
  if (divisionId === "technologies") return "#0B7F62";
  if (divisionId === "labs") return "#6D47F5";
  return "#064EF5";
}

function DesktopBentoTile({
  project,
  spanClass,
  heightClass,
  priority = false,
  delayMs = 0,
  highlightLine,
}: BentoTileProps) {
  const divMeta = DIVISION_MAP[project.division];
  const primaryCat = CATEGORY_MAP[project.primaryCategory];
  const fallbackPoster =
    project.heroVideo?.poster ??
    project.media.heroDesktop?.src ??
    project.media.heroMobile?.src;

  const titleSlugUrl = `/work/${project.slug}`;

  return (
    <Reveal delayMs={delayMs} className={`${spanClass} ${heightClass}`}>
      <article
        data-track-action="bento_project_view"
        data-track-label={project.name}
        className="group flex h-full w-full flex-col justify-between overflow-hidden rounded-[22px] border border-[#E2D5C4] bg-[#FFFFFF] shadow-[0_14px_34px_-24px_rgba(17,17,17,0.14)] transition-[border-color,box-shadow] duration-300 hover:border-[#111111]/30 hover:shadow-[0_20px_44px_-24px_rgba(17,17,17,0.2)]"
      >
        {/* Top Clean Brand Header Row */}
        <div className="flex items-center justify-between gap-3 px-5 pt-5 pb-3.5">
          <Link href={titleSlugUrl} className="min-w-0 focus-visible:rounded">
            <ProjectBrandMark slug={project.slug} tone="dark" compact />
          </Link>
          <Link
            href={titleSlugUrl}
            aria-label={`Open ${project.name} case study`}
            data-track-action="bento_project_click"
            data-track-label={project.name}
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#E2D5C4] bg-[#FAF6F0] text-[#111111] transition-colors duration-200 group-hover:border-[#111111] group-hover:bg-[#111111] group-hover:text-white"
          >
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Unobstructed Media Stage */}
        <Link
          href={titleSlugUrl}
          data-track-action="bento_project_click"
          data-track-label={project.name}
          className="mx-4 relative block aspect-[16/10] overflow-hidden rounded-[14px] border border-[#E2D5C4]/70 bg-[#FAF6F0]"
        >
          {project.heroVideo ? (
            <SmartVideo
              src={project.heroVideo.src}
              mobileSrc={project.heroVideo.mobileSrc}
              poster={project.heroVideo.poster}
              alt={project.heroVideo.alt}
              projectSlug={project.slug}
              priority={priority}
              showControls={false}
              videoClassName="object-cover object-top transition-transform duration-700 group-hover:scale-[1.02]"
              className="h-full w-full"
            />
          ) : fallbackPoster ? (
            <Image
              src={fallbackPoster}
              alt={`${project.name} preview`}
              fill
              sizes="(max-width: 1024px) 50vw, 780px"
              className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.02]"
            />
          ) : null}
        </Link>

        {/* High-Contrast Light Editorial Content */}
        <Link
          href={titleSlugUrl}
          data-track-action="bento_project_click"
          data-track-label={project.name}
          className="block p-5 space-y-2"
        >
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#635F59]">
            <span style={{ color: getDivisionInkColor(project.division) }}>
              {divMeta.shortName}
            </span>
            {" · "}
            {primaryCat?.label ?? project.category}
          </p>
          <div className="flex items-baseline justify-between gap-3">
            <h3 className="font-display text-xl lg:text-2xl font-extrabold tracking-[-0.025em] text-[#111111] group-hover:text-[#064EF5] transition-colors">
              {project.name}
            </h3>
          </div>
          <p className="text-[14px] leading-relaxed text-[#3A3835] line-clamp-2">
            {project.shortTagline}
          </p>
          {highlightLine && (
            <p className="border-t border-[#E2D5C4]/80 pt-2.5 text-[12.5px] font-medium text-[#635F59]">
              {highlightLine}
            </p>
          )}
        </Link>
      </article>
    </Reveal>
  );
}

export function FloraBentoPortfolio({ projects }: FloraBentoPortfolioProps) {
  const [mobileFilter, setMobileFilter] = useState<MobileFilterKey>("all");
  const [activeSlide, setActiveSlide] = useState(0);
  const railRef = useRef<HTMLDivElement | null>(null);

  const bySlug = (slug: string) => projects.find((p) => p.slug === slug);

  const cbStudio = bySlug("cb-studio");
  const curiousMe = bySlug("curiousme");
  const creatiAi = bySlug("creati-ai");
  const vlegal = bySlug("vlegal");
  const adamGlobal = bySlug("adam-global");
  const asimSwati = bySlug("asim-swati");
  const drAnuraag = bySlug("dr-anuraag");
  const padelMasters = bySlug("padel-masters-league");
  const busyAvocado = bySlug("busy-avocado");

  const mobileFilteredProjects = useMemo(() => {
    if (mobileFilter === "all") return projects;
    if (mobileFilter === "apps-ai") {
      return projects.filter((p) =>
        ["saas-platforms", "ai-systems", "mobile-applications"].includes(
          p.primaryCategory
        )
      );
    }
    return projects.filter((p) => p.primaryCategory === "branded-websites");
  }, [projects, mobileFilter]);

  const handleMobileFilter = (next: MobileFilterKey) => {
    setMobileFilter(next);
    setActiveSlide(0);
    railRef.current?.scrollTo({ left: 0, behavior: "instant" });
  };

  const scrollMobileTo = (index: number) => {
    const rail = railRef.current;
    if (!rail) return;
    const clamped = Math.max(
      0,
      Math.min(mobileFilteredProjects.length - 1, index)
    );
    const child = rail.children[clamped] as HTMLElement | undefined;
    if (child) {
      rail.scrollTo({ left: child.offsetLeft - 16, behavior: "smooth" });
      setActiveSlide(clamped);
    }
  };

  const handleRailScroll = () => {
    const rail = railRef.current;
    if (!rail || rail.children.length === 0) return;
    const center = rail.scrollLeft + rail.clientWidth * 0.4;
    let closest = 0;
    let minDist = Infinity;
    Array.from(rail.children).forEach((el, idx) => {
      const card = el as HTMLElement;
      const dist = Math.abs(card.offsetLeft + card.offsetWidth * 0.5 - center);
      if (dist < minDist) {
        minDist = dist;
        closest = idx;
      }
    });
    setActiveSlide(closest);
  };

  return (
    <section
      id="work"
      data-track-section="selected_work"
      data-track-label="Selected Work"
      aria-labelledby="selected-work-heading"
      className="scroll-mt-16 bg-[#F7F1E7] py-12 sm:py-16 lg:py-24 text-[#111111]"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10 space-y-8 lg:space-y-12">
        {/* Section Header */}
        <Reveal className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-2 max-w-2xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#064EF5]">
              Selected Work
            </p>
            <h2
              id="selected-work-heading"
              className="font-display text-3xl sm:text-4xl lg:text-[46px] font-extrabold tracking-[-0.032em] leading-[1.06] text-[#111111]"
            >
              One studio. Every discipline.
            </h2>
            <p className="text-[15px] sm:text-base leading-relaxed text-[#3A3835]">
              Original SaaS products, AI systems, mobile apps, and flagship
              websites engineered end-to-end.
            </p>
          </div>

          <div className="flex items-center gap-3 self-start sm:self-auto">
            <Link
              href="/work"
              className="group inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-[#E2D5C4] bg-[#FFFFFF] px-5 py-2.5 text-sm font-semibold text-[#111111] hover:border-[#111111] transition-colors"
            >
              <span>All work ({projects.length})</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </Reveal>

        {/* ================================================================
            MOBILE EXPERIENCE (< md): Clean Swipe Carousel (No endless scroll!)
            ================================================================ */}
        <div className="md:hidden space-y-4">
          {/* Quick Category Pills */}
          <div
            role="tablist"
            aria-label="Filter projects on mobile"
            className="flex items-center gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {[
              { id: "all" as const, label: `All (${projects.length})` },
              { id: "apps-ai" as const, label: "Apps, SaaS & AI" },
              { id: "websites" as const, label: "Websites" },
            ].map((tab) => {
              const on = mobileFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  onClick={() => handleMobileFilter(tab.id)}
                  className={`shrink-0 rounded-full px-4 py-2 text-[13px] font-semibold transition-colors min-h-[38px] cursor-pointer ${
                    on
                      ? "bg-[#111111] text-white"
                      : "border border-[#E2D5C4] bg-[#FFFFFF] text-[#3A3835]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Horizontal Scroll-Snap Showcase Cards */}
          <div
            ref={railRef}
            onScroll={handleRailScroll}
            role="region"
            aria-roledescription="carousel"
            aria-label="Selected projects showcase"
            className="flex gap-3.5 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-2 -mx-4 px-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {mobileFilteredProjects.map((project, idx) => {
              const divMeta = DIVISION_MAP[project.division];
              const primaryCat = CATEGORY_MAP[project.primaryCategory];
              const isCuriousMe = project.slug === "curiousme";
              const fallbackPoster =
                project.heroVideo?.poster ?? project.media.heroDesktop?.src;

              return (
                <article
                  key={project.slug}
                  className="w-[85vw] max-w-[350px] shrink-0 snap-center flex flex-col justify-between overflow-hidden rounded-[22px] border border-[#E2D5C4] bg-[#FFFFFF] shadow-[0_12px_30px_-18px_rgba(17,17,17,0.16)]"
                >
                  <div className="flex items-center justify-between gap-2 px-4 pt-4 pb-3">
                    <Link href={`/work/${project.slug}`} className="min-w-0">
                      <ProjectBrandMark slug={project.slug} tone="dark" compact />
                    </Link>
                    <span className="text-[11px] font-semibold text-[#635F59]">
                      {String(idx + 1).padStart(2, "0")} /{" "}
                      {String(mobileFilteredProjects.length).padStart(2, "0")}
                    </span>
                  </div>

                  {/* Clean Unobstructed Preview */}
                  {isCuriousMe ? (
                    <div className="mx-3 overflow-hidden rounded-[14px] border border-[#E2D5C4]/70 bg-[#FAF6F0]">
                      <CuriousMeIphoneStage variant="card" className="aspect-[16/10]" />
                    </div>
                  ) : (
                    <Link
                      href={`/work/${project.slug}`}
                      className="mx-3 relative block aspect-[16/10] overflow-hidden rounded-[14px] border border-[#E2D5C4]/70 bg-[#FAF6F0]"
                    >
                      {project.heroVideo ? (
                        <SmartVideo
                          src={project.heroVideo.src}
                          mobileSrc={project.heroVideo.mobileSrc}
                          poster={project.heroVideo.poster}
                          alt={project.heroVideo.alt}
                          projectSlug={project.slug}
                          priority={idx === 0}
                          showControls={false}
                          className="h-full w-full"
                        />
                      ) : fallbackPoster ? (
                        <Image
                          src={fallbackPoster}
                          alt={`${project.name} preview`}
                          fill
                          sizes="85vw"
                          className="object-cover object-top"
                        />
                      ) : null}
                    </Link>
                  )}

                  {/* Readable High-Contrast Mobile Text */}
                  <div className="p-4 space-y-2.5">
                    <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#635F59]">
                      <span style={{ color: getDivisionInkColor(project.division) }}>
                        {divMeta.shortName}
                      </span>
                      {" · "}
                      {primaryCat?.label ?? project.category}
                    </p>
                    <h3 className="font-display text-[21px] font-extrabold tracking-[-0.025em] leading-tight text-[#111111]">
                      <Link href={`/work/${project.slug}`}>
                        {project.name}
                      </Link>
                    </h3>
                    <p className="text-[14px] leading-[1.5] text-[#3A3835] line-clamp-2">
                      {project.shortTagline}
                    </p>
                    <div className="pt-2 border-t border-[#E2D5C4]">
                      <Link
                        href={`/work/${project.slug}`}
                        className="inline-flex w-full items-center justify-between text-[14px] font-semibold text-[#064EF5] min-h-[40px]"
                      >
                        <span>View case study</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Mobile Carousel Controls */}
          <div className="flex items-center justify-between gap-4 pt-1">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              {mobileFilteredProjects.map((p, idx) => (
                <span
                  key={p.slug}
                  className={`h-1.5 rounded-full transition-all duration-200 ${
                    idx === activeSlide
                      ? "w-5 bg-[#111111]"
                      : "w-1.5 bg-[#D1C4B3]"
                  }`}
                />
              ))}
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollMobileTo(activeSlide - 1)}
                disabled={activeSlide === 0}
                aria-label="Previous project"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E2D5C4] bg-[#FFFFFF] text-[#111111] disabled:opacity-35 cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollMobileTo(activeSlide + 1)}
                disabled={activeSlide >= mobileFilteredProjects.length - 1}
                aria-label="Next project"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E2D5C4] bg-[#FFFFFF] text-[#111111] disabled:opacity-35 cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* ================================================================
            DESKTOP / TABLET LIGHT BENTO GRID (>= md)
            ================================================================ */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-12 lg:gap-5 gap-4">
          {cbStudio && (
            <DesktopBentoTile
              project={cbStudio}
              spanClass="md:col-span-2 lg:col-span-8"
              heightClass="h-full"
              priority
              delayMs={0}
              highlightLine="Mini-Site Tools · 1:1 Bookings · Email Marketing · 0% Fee Creator Plan"
            />
          )}

          {curiousMe && (
            <Reveal
              delayMs={80}
              className="md:col-span-2 lg:col-span-4 lg:row-span-2 h-full"
            >
              <CuriousMeIphoneStage variant="bento" />
            </Reveal>
          )}

          {creatiAi && (
            <DesktopBentoTile
              project={creatiAi}
              spanClass="lg:col-span-4"
              heightClass="h-full"
              delayMs={60}
            />
          )}

          {vlegal && (
            <DesktopBentoTile
              project={vlegal}
              spanClass="lg:col-span-4"
              heightClass="h-full"
              delayMs={120}
            />
          )}

          {adamGlobal && (
            <DesktopBentoTile
              project={adamGlobal}
              spanClass="lg:col-span-5"
              heightClass="h-full"
              delayMs={40}
            />
          )}

          {asimSwati && (
            <DesktopBentoTile
              project={asimSwati}
              spanClass="lg:col-span-7"
              heightClass="h-full"
              delayMs={100}
            />
          )}

          {drAnuraag && (
            <DesktopBentoTile
              project={drAnuraag}
              spanClass="lg:col-span-4"
              heightClass="h-full"
              delayMs={40}
            />
          )}

          {padelMasters && (
            <DesktopBentoTile
              project={padelMasters}
              spanClass="lg:col-span-4"
              heightClass="h-full"
              delayMs={100}
            />
          )}

          {busyAvocado && (
            <DesktopBentoTile
              project={busyAvocado}
              spanClass="lg:col-span-4"
              heightClass="h-full"
              delayMs={160}
            />
          )}
        </div>
      </div>
    </section>
  );
}
