"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";
import { CATEGORY_MAP, DIVISION_MAP } from "@/config/divisions";
import { SmartVideo } from "@/components/media/SmartVideo";
import { ProjectBrandMark } from "@/components/portfolio/ProjectBrandMark";
import { Reveal } from "@/components/interactive/Reveal";

interface FloraBentoPortfolioProps {
  projects: Project[];
}

interface BentoTileProps {
  project: Project;
  spanClass: string;
  heightClass: string;
  usePortraitStill?: boolean;
  priority?: boolean;
  delayMs?: number;
  subItems?: ReadonlyArray<{ title: string; subtitle: string }>;
  accentTint?: string;
}

function BentoTile({
  project,
  spanClass,
  heightClass,
  usePortraitStill = false,
  priority = false,
  delayMs = 0,
  subItems,
  accentTint = "rgba(6, 78, 245, 0.22)",
}: BentoTileProps) {
  const divMeta = DIVISION_MAP[project.division];
  const primaryCat = CATEGORY_MAP[project.primaryCategory];
  const fallbackImg = usePortraitStill
    ? project.media.heroMobile?.src ?? project.heroVideo?.poster
    : project.media.heroDesktop?.src ?? project.heroVideo?.poster;

  return (
    <Reveal delayMs={delayMs} className={`${spanClass} ${heightClass}`}>
      <Link
        href={`/work/${project.slug}`}
        data-track-action="bento_project_click"
        data-track-label={project.name}
        className="group relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[22px] border border-white/12 bg-[#0B101E] transition-[border-color,transform] duration-300 hover:border-white/30"
      >
      {/* Full-Bleed Visual / Video Background */}
      <div className="absolute inset-0">
        {!usePortraitStill && project.heroVideo ? (
          <SmartVideo
            src={project.heroVideo.src}
            mobileSrc={project.heroVideo.mobileSrc}
            poster={project.heroVideo.poster}
            alt={project.heroVideo.alt}
            projectSlug={project.slug}
            priority={priority}
            showControls={false}
            videoClassName="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
            className="h-full w-full"
          />
        ) : fallbackImg ? (
          <Image
            src={fallbackImg}
            alt={`${project.name} showcase`}
            fill
            sizes="(max-width: 768px) 96vw, (max-width: 1280px) 50vw, 880px"
            className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
          />
        ) : null}

        {/* Eased multi-stop top + bottom readability scrims (FLORA pattern) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background: `linear-gradient(180deg, rgba(6,9,17,0.86) 0%, rgba(6,9,17,0.42) 20%, rgba(6,9,17,0.12) 38%, rgba(6,9,17,0.62) 56%, rgba(6,9,17,0.93) 74%, rgba(6,9,17,0.99) 100%)`,
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-70 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background: `radial-gradient(85% 60% at 10% 0%, ${accentTint} 0%, rgba(6,9,17,0) 68%)`,
          }}
        />
      </div>

      {/* Top Brand Logo + External Arrow */}
      <div className="relative z-10 flex items-start justify-between gap-4 p-5 sm:p-6">
        <div className="min-w-0">
          <ProjectBrandMark slug={project.slug} />
        </div>
        <span
          aria-hidden="true"
          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/15 bg-[#060911]/60 text-white/80 backdrop-blur-md transition-colors duration-200 group-hover:border-white/40 group-hover:bg-white group-hover:text-[#060911]"
        >
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </div>

      {/* Bottom Project Details / FLORA-style Micro-Specs */}
      <div className="relative z-10 mt-auto p-5 sm:p-6 pt-16 space-y-3.5">
        <div className="space-y-1.5">
          <p className="text-[10.5px] font-bold uppercase tracking-[0.18em] text-white/60">
            <span
              style={{
                color:
                  project.division === "technologies"
                    ? "#34D399"
                    : project.division === "labs"
                      ? "#C4B5FD"
                      : "#60A5FA",
              }}
            >
              {divMeta.shortName}
            </span>
            {" · "}
            {primaryCat?.label ?? project.category}
            {project.status === "prototype" ? " · Interactive Prototype" : ""}
          </p>
          <h3 className="font-display text-xl sm:text-2xl font-extrabold tracking-[-0.025em] text-white">
            {project.name}
          </h3>
          <p className="max-w-xl text-[13.5px] sm:text-[14px] leading-relaxed text-white/75 line-clamp-2">
            {project.shortTagline}
          </p>
        </div>

        {subItems && subItems.length > 0 && (
          <div
            className={`grid gap-3 border-t border-white/12 pt-3.5 ${
              usePortraitStill ? "grid-cols-1" : "grid-cols-1 sm:grid-cols-3"
            }`}
          >
            {subItems.map((item) => (
              <div key={item.title} className="space-y-0.5">
                <p className="text-[12.5px] font-bold text-white leading-snug">
                  {item.title}
                </p>
                <p className="text-[11.5px] leading-snug text-white/55">
                  {item.subtitle}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
      </Link>
    </Reveal>
  );
}

export function FloraBentoPortfolio({ projects }: FloraBentoPortfolioProps) {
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

  return (
    <section
      id="work"
      data-track-section="selected_work"
      data-track-label="Selected Work Bento"
      aria-labelledby="selected-work-heading"
      className="scroll-mt-16 bg-[#070A12] py-14 sm:py-20 lg:py-28 text-white"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10 space-y-10 lg:space-y-12">
        {/* Section Header */}
        <Reveal className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-2.5 max-w-2xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#60A5FA]">
              Selected Work
            </p>
            <h2
              id="selected-work-heading"
              className="font-display text-3xl sm:text-4xl lg:text-[46px] font-extrabold tracking-[-0.032em] leading-[1.05] text-white"
            >
              One studio. Every discipline.
            </h2>
            <p className="text-[15px] sm:text-base leading-relaxed text-white/65">
              Original SaaS products, applied AI systems, mobile apps, and
              flagship websites engineered end-to-end.
            </p>
          </div>

          <div className="flex items-center gap-3 self-start sm:self-auto">
            <Link
              href="/work"
              className="group inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-white/18 bg-white/[0.04] px-5 py-2.5 text-sm font-semibold text-white hover:border-white/40 hover:bg-white/[0.08] transition-colors"
            >
              <span>All work ({projects.length})</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </Reveal>

        {/* FLORA-Style Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-12 lg:gap-5">
          {/* Row 1 Left (8 cols): CB Studio wide flagship */}
          {cbStudio && (
            <BentoTile
              project={cbStudio}
              spanClass="md:col-span-2 lg:col-span-8"
              heightClass="min-h-[380px] lg:min-h-[430px]"
              priority
              delayMs={0}
              accentTint="rgba(15, 157, 122, 0.28)"
              subItems={[
                {
                  title: "Mini-Site Tools",
                  subtitle: "Custom creator storefronts & themes",
                },
                {
                  title: "1:1 Bookings & Email",
                  subtitle: "Paid consultations & broadcasts",
                },
                {
                  title: "Digital Commerce",
                  subtitle: "0% fee Creator Plan & analytics",
                },
              ]}
            />
          )}

          {/* Row 1–2 Right (4 cols, 2 rows tall): CuriousMe vertical iOS showcase */}
          {curiousMe && (
            <BentoTile
              project={curiousMe}
              spanClass="md:col-span-2 lg:col-span-4 lg:row-span-2"
              heightClass="min-h-[420px] lg:min-h-full"
              usePortraitStill
              delayMs={80}
              accentTint="rgba(212, 119, 168, 0.24)"
              subItems={[
                {
                  title: "Interactive Body Map",
                  subtitle: "Symptom tracking & health timeline",
                },
                {
                  title: "Medication & Vault",
                  subtitle: "Private wellness records on iOS",
                },
                {
                  title: "Doctor-Ready Reports",
                  subtitle: "Structured clinical health summaries",
                },
              ]}
            />
          )}

          {/* Row 2 Left (4 cols): Creati AI */}
          {creatiAi && (
            <BentoTile
              project={creatiAi}
              spanClass="lg:col-span-4"
              heightClass="min-h-[320px] lg:min-h-[350px]"
              delayMs={60}
              accentTint="rgba(155, 123, 219, 0.30)"
            />
          )}

          {/* Row 2 Center (4 cols): VLegal */}
          {vlegal && (
            <BentoTile
              project={vlegal}
              spanClass="lg:col-span-4"
              heightClass="min-h-[320px] lg:min-h-[350px]"
              delayMs={120}
              accentTint="rgba(16, 185, 129, 0.24)"
            />
          )}

          {/* Row 3 Left (5 cols): ADAM Global */}
          {adamGlobal && (
            <BentoTile
              project={adamGlobal}
              spanClass="lg:col-span-5"
              heightClass="min-h-[310px] lg:min-h-[340px]"
              delayMs={40}
              accentTint="rgba(6, 78, 245, 0.28)"
            />
          )}

          {/* Row 3 Right (7 cols): Asim Swati */}
          {asimSwati && (
            <BentoTile
              project={asimSwati}
              spanClass="lg:col-span-7"
              heightClass="min-h-[310px] lg:min-h-[340px]"
              delayMs={100}
              accentTint="rgba(212, 175, 106, 0.26)"
            />
          )}

          {/* Row 4 (4 + 4 + 4 = 12 cols): Dr. Anuraag, Padel Masters League, Busy Avocado */}
          {drAnuraag && (
            <BentoTile
              project={drAnuraag}
              spanClass="lg:col-span-4"
              heightClass="min-h-[300px] lg:min-h-[330px]"
              delayMs={40}
              accentTint="rgba(212, 175, 106, 0.22)"
            />
          )}

          {padelMasters && (
            <BentoTile
              project={padelMasters}
              spanClass="lg:col-span-4"
              heightClass="min-h-[300px] lg:min-h-[330px]"
              delayMs={100}
              accentTint="rgba(59, 130, 246, 0.28)"
            />
          )}

          {busyAvocado && (
            <BentoTile
              project={busyAvocado}
              spanClass="lg:col-span-4"
              heightClass="min-h-[300px] lg:min-h-[330px]"
              delayMs={160}
              accentTint="rgba(138, 176, 134, 0.28)"
            />
          )}
        </div>
      </div>
    </section>
  );
}
