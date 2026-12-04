"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Smartphone } from "lucide-react";
import type { Project } from "@/data/projects";

interface CuriousMeShowcaseProps {
  project: Project;
}

interface CuriousScreen {
  id: string;
  label: string;
  title: string;
  src: string;
  alt: string;
}

const CURIOUS_SCREENS: CuriousScreen[] = [
  {
    id: "hub",
    label: "Calm Hub",
    title: "Daily symptom check-ins & 7-day trends",
    src: "/projects/curiousme/curiousme-home.jpg",
    alt: "CuriousMe iOS daily health hub and symptom check-in screen",
  },
  {
    id: "bodymap",
    label: "3D Body Map",
    title: "Interactive front & back pain mapping",
    src: "/projects/curiousme/curiousme-bodymap.jpg",
    alt: "CuriousMe interactive front and back body map screen on iOS",
  },
  {
    id: "timeline",
    label: "Timeline",
    title: "Chronological symptoms, doses & notes",
    src: "/projects/curiousme/curiousme-timeline.jpg",
    alt: "CuriousMe chronological health timeline screen on iOS",
  },
  {
    id: "vault",
    label: "Medical Vault",
    title: "MRI scans, bloodwork & doctor letters",
    src: "/projects/curiousme/curiousme-vault.jpg",
    alt: "CuriousMe encrypted medical vault screen on iOS",
  },
  {
    id: "schedules",
    label: "Med Schedules",
    title: "Timed reminders & appointment alerts",
    src: "/projects/curiousme/curiousme-schedules.jpg",
    alt: "CuriousMe smart medication schedules screen on iOS",
  },
  {
    id: "all-access",
    label: "All-Access",
    title: "7-day trial & clinical PDF reports",
    src: "/projects/curiousme/curiousme-trial.jpg",
    alt: "CuriousMe All-Access iOS membership overview screen",
  },
];

export function CuriousMeShowcase({ project }: CuriousMeShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState(1); // Start showcasing 3D Body Map front & center

  const total = CURIOUS_SCREENS.length;
  const prevIndex = (activeIndex - 1 + total) % total;
  const nextIndex = (activeIndex + 1) % total;
  const activeScreen = CURIOUS_SCREENS[activeIndex];

  const featuredTrio = [
    {
      index: prevIndex,
      screen: CURIOUS_SCREENS[prevIndex],
      position: "left" as const,
    },
    {
      index: activeIndex,
      screen: activeScreen,
      position: "center" as const,
    },
    {
      index: nextIndex,
      screen: CURIOUS_SCREENS[nextIndex],
      position: "right" as const,
    },
  ];

  const companionScreen =
    CURIOUS_SCREENS[activeIndex === 0 ? 1 : 0];
  const mobilePills = CURIOUS_SCREENS.slice(0, 4);

  return (
    <>
      {/* Dedicated Compact Mobile Card (< lg) */}
      <article
        aria-label="CuriousMe iOS mobile preview"
        className="lg:hidden relative overflow-hidden rounded-[24px] bg-[#3B261C] text-[#FFFFFF] p-4 sm:p-5"
      >
        <div className="space-y-3.5">
          <div className="flex items-center justify-between gap-2 text-[11px] font-bold uppercase tracking-[0.16em]">
            <span className="text-[#8FD4F4]">CuriousMe</span>
            <span className="text-[#D6C1B2]">07 / iOS App</span>
          </div>

          {/* Clean 2-Phone iOS Visual Stage */}
          <div className="space-y-2.5">
            <div className="rounded-2xl border border-[#5B3E30] bg-[#2D1C14]/85 px-3 py-3.5">
              <div className="mx-auto grid max-w-[270px] grid-cols-2 gap-3 items-center">
                {[activeScreen, companionScreen].map((screen, posIdx) => (
                  <div
                    key={`${screen.id}-${posIdx}`}
                    className={`relative aspect-[430/780] w-full overflow-hidden rounded-[1.1rem] border shadow-lg ${
                      posIdx === 0
                        ? "border-[#59B5E2]/80"
                        : "border-[#6A4A3A] opacity-90 translate-y-1.5"
                    }`}
                  >
                    <Image
                      src={screen.src}
                      alt={screen.alt}
                      fill
                      quality={95}
                      sizes="160px"
                      className="object-cover object-top"
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-center gap-1.5 overflow-x-auto pb-0.5">
              {mobilePills.map((screen, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={screen.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-pressed={isActive}
                    className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors cursor-pointer min-h-[30px] ${
                      isActive
                        ? "bg-[#59B5E2] text-[#1D120C]"
                        : "border border-[#6D4D3D] bg-[#2F1E16] text-[#E5D5C8]"
                    }`}
                  >
                    {screen.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-1.5">
            <h3 className="font-display text-[24px] font-extrabold tracking-[-0.025em] leading-[1.12] text-[#FFFFFF]">
              {project.name}
            </h3>
            <p className="text-[14px] leading-[1.48] text-[#E5D5C8]">
              A personal health and wellness app bringing tracking, medical
              information and everyday wellbeing into one place.
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {["Apple iOS", "Health & wellness", "Caroline Labouchere"].map(
              (tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-[#6D4D3D] bg-[#2F1E16] px-2.5 py-0.5 text-[11px] font-medium text-[#E5D5C8]"
                >
                  {tag}
                </span>
              )
            )}
          </div>

          <div className="border-t border-[#5B3E30] pt-2.5">
            <Link
              href={`/work/${project.slug}`}
              className="flex w-full items-center justify-between text-[14px] font-semibold text-[#8FD4F4] hover:text-[#FFFFFF] transition-colors min-h-[44px]"
            >
              <span>Explore CuriousMe</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </article>

      {/* Desktop Showcase (>= lg, unchanged) */}
      <article
        aria-labelledby="curiousme-heading"
        className="hidden lg:block relative overflow-hidden rounded-[2rem] bg-[#3B261C] text-[#FFFFFF] shadow-[0_24px_64px_-24px_rgba(32,18,12,0.55)]"
      >
      {/* Subtle warm radial atmosphere matching CuriousMe palette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#59B5E2]/12 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/3 h-72 w-72 rounded-full bg-[#8B6451]/20 blur-3xl"
      />

      <div className="relative z-10 grid grid-cols-1 gap-10 p-6 sm:p-10 lg:grid-cols-12 lg:items-center lg:gap-10 lg:p-12">
        {/* Visual Lead (7 cols): Interactive Fanned 3-Screen iOS Showcase */}
        <div className="lg:col-span-7 space-y-5">
          {/* Interactive Screen Selector Pills */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div
              role="tablist"
              aria-label="CuriousMe iOS screen previews"
              className="flex flex-wrap items-center gap-1.5"
            >
              {CURIOUS_SCREENS.map((screen, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={screen.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveIndex(idx)}
                    className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-all duration-200 cursor-pointer min-h-[34px] ${
                      isActive
                        ? "bg-[#59B5E2] text-[#1D120C] shadow-sm"
                        : "border border-[#6D4D3D] bg-[#2F1E16] text-[#E5D5C8] hover:border-[#59B5E2]/70 hover:text-[#FFFFFF]"
                    }`}
                  >
                    {screen.label}
                  </button>
                );
              })}
            </div>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#D6C1B2]">
              <Smartphone className="h-3.5 w-3.5 text-[#59B5E2]" aria-hidden="true" />
              <span>Apple iOS App</span>
            </span>
          </div>

          {/* Fanned 3-Screen Portrait Composition (zero double bezel, zero cropped titles) */}
          <div className="relative rounded-3xl border border-[#5B3E30] bg-[#2D1C14]/80 px-3 py-6 sm:px-6 sm:py-8 overflow-hidden">
            <div className="mx-auto grid max-w-[660px] grid-cols-3 items-center gap-2 sm:gap-5">
              {featuredTrio.map(({ index, screen, position }) => {
                const isCenter = position === "center";
                const rotation =
                  position === "left"
                    ? -4
                    : position === "right"
                    ? 4
                    : 0;
                const translateY = isCenter ? -6 : 12;

                return (
                  <motion.button
                    key={`${screen.id}-${position}`}
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    aria-label={`View ${screen.label} screen`}
                    initial={false}
                    animate={{
                      rotate: rotation,
                      y: translateY,
                      scale: isCenter ? 1.04 : 0.94,
                    }}
                    whileHover={{
                      y: isCenter ? -10 : 4,
                      scale: isCenter ? 1.06 : 0.98,
                    }}
                    transition={{ type: "spring", stiffness: 260, damping: 24 }}
                    className={`group relative text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#59B5E2] rounded-2xl ${
                      isCenter
                        ? "z-20"
                        : "z-10 opacity-85 hover:opacity-100"
                    }`}
                  >
                    <div
                      className={`relative aspect-[430/932] w-full overflow-hidden rounded-[1.25rem] sm:rounded-[1.6rem] border transition-shadow duration-300 ${
                        isCenter
                          ? "border-[#59B5E2]/80 shadow-[0_20px_50px_-14px_rgba(0,0,0,0.75)]"
                          : "border-[#6A4A3A] shadow-[0_14px_32px_-16px_rgba(0,0,0,0.65)]"
                      }`}
                    >
                      <Image
                        src={screen.src}
                        alt={screen.alt}
                        fill
                        quality={95}
                        sizes="(max-width: 640px) 150px, 320px"
                        className="object-cover object-top"
                      />
                    </div>
                  </motion.button>
                );
              })}
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[#52372A] pt-3.5 text-xs">
              <span className="font-semibold text-[#FFFFFF]">
                {activeScreen.label}:{" "}
                <span className="font-normal text-[#E5D5C8]">
                  {activeScreen.title}
                </span>
              </span>
              <span className="text-[11px] font-medium text-[#8FD4F4]">
                Click any screen to preview
              </span>
            </div>
          </div>
        </div>

        {/* Narrative & Craft Details (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-[#4D3327] px-3 py-1 text-xs font-semibold text-[#8FD4F4]">
                {project.productBadge ?? "iOS Mobile App"}
              </span>
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#D6C1B2]">
                By Caroline Labouchere
              </span>
            </div>

            {project.media.brandLogo && (
              <div className="pt-1 flex items-center gap-3">
                <Image
                  src="/projects/curiousme/curious-icon-blue.svg"
                  alt=""
                  width={34}
                  height={34}
                  aria-hidden="true"
                  className="h-8 w-8 shrink-0"
                />
                <Image
                  src={project.media.brandLogo.src}
                  alt={project.media.brandLogo.alt}
                  width={project.media.brandLogo.width}
                  height={project.media.brandLogo.height}
                  className="h-8 w-auto object-contain"
                />
              </div>
            )}

            <h3
              id="curiousme-heading"
              className="font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] leading-[1.08] text-[#FFFFFF]"
            >
              CuriousMe — calm iOS health companion.
            </h3>

            <p className="text-base leading-relaxed text-[#E5D5C8]">
              {project.summary}
            </p>
          </div>

          <ul className="space-y-2.5 border-t border-[#5B3E30] pt-5">
            {project.deliverables.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-sm text-[#F5EDE7]"
              >
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#59B5E2]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              href={`/work/${project.slug}`}
              className="group inline-flex items-center gap-2 rounded-full bg-[#59B5E2] px-6 py-3 text-sm font-semibold text-[#1D120C] hover:bg-[#FFFFFF] transition-colors duration-200 min-h-[44px]"
            >
              <span>Explore case study</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </div>
      </article>
    </>
  );
}
