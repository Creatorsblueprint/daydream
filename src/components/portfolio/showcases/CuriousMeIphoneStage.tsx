"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Pause, Play } from "lucide-react";
import { ProjectBrandMark } from "@/components/portfolio/ProjectBrandMark";

export interface CuriousAppScreen {
  id: string;
  label: string;
  title: string;
  caption: string;
  src: string;
  alt: string;
}

export const CURIOUSME_APP_SCREENS: readonly CuriousAppScreen[] = [
  {
    id: "home",
    label: "Home",
    title: "Daily Calm Hub",
    caption: "Check-ins, quick actions & 7-day trends",
    src: "/projects/curiousme/screen-home.webp",
    alt: "CuriousMe iOS Home Hub screen",
  },
  {
    id: "bodymap",
    label: "Body Map",
    title: "Interactive Body Map",
    caption: "Pinpoint symptoms across front & back zones",
    src: "/projects/curiousme/screen-bodymap.webp",
    alt: "CuriousMe iOS Interactive Body Map screen",
  },
  {
    id: "timeline",
    label: "Timeline",
    title: "Health Timeline",
    caption: "Chronological log of symptoms, doses & notes",
    src: "/projects/curiousme/screen-timeline.webp",
    alt: "CuriousMe iOS Health Timeline screen",
  },
  {
    id: "vault",
    label: "Vault",
    title: "Medical Vault",
    caption: "MRI scans, blood panels & doctor letters",
    src: "/projects/curiousme/screen-vault.webp",
    alt: "CuriousMe iOS Encrypted Medical Vault screen",
  },
  {
    id: "schedules",
    label: "Schedules",
    title: "Med Schedules",
    caption: "Timed medication reminders & appointments",
    src: "/projects/curiousme/screen-schedules.webp",
    alt: "CuriousMe iOS Medication Schedules screen",
  },
];

interface IphoneHardwareMockupProps {
  activeIdx: number;
  sizes: string;
  compact?: boolean;
  href?: string;
}

/**
 * Properly proportioned iPhone Pro titanium chassis holding an exact 994x2093
 * HD viewport so UI text and margins stay native-sharp without clipping.
 */
function IphoneHardwareMockup({
  activeIdx,
  sizes,
  compact = false,
  href,
}: IphoneHardwareMockupProps) {
  const outerCls = compact
    ? "w-[116px] sm:w-[126px] p-[4px] rounded-[23px] shadow-[0_14px_30px_-12px_rgba(17,17,17,0.34)]"
    : "w-full p-[8px] rounded-[42px] shadow-[0_26px_60px_-16px_rgba(17,17,17,0.38),inset_0_1px_1px_rgba(255,255,255,0.28)]";

  const innerBezelCls = compact
    ? "rounded-[19px] border-[2px] border-[#0B0B0D]"
    : "rounded-[34px] border-[3px] border-[#0B0B0D]";

  const screenNodes = (
    <div className="relative aspect-[994/2093] w-full overflow-hidden bg-[#2C1C15]">
      {CURIOUSME_APP_SCREENS.map((screen, idx) => (
        <Image
          key={screen.id}
          src={screen.src}
          alt={screen.alt}
          fill
          quality={95}
          sizes={sizes}
          className={`object-contain transition-opacity duration-500 ${
            idx === activeIdx ? "opacity-100" : "opacity-0 pointer-events-none"
          }`}
        />
      ))}
    </div>
  );

  return (
    <div
      className={`relative mx-auto select-none bg-gradient-to-b from-[#3A3A40] via-[#1C1C20] to-[#2B2B31] ring-1 ring-[#111111]/35 ${outerCls}`}
    >
      {!compact && (
        <>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -left-[3px] top-[86px] h-5 w-[3px] rounded-l-sm bg-[#2E2E35]"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -left-[3px] top-[120px] h-10 w-[3px] rounded-l-sm bg-[#2E2E35]"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -left-[3px] top-[168px] h-10 w-[3px] rounded-l-sm bg-[#2E2E35]"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-[3px] top-[134px] h-14 w-[3px] rounded-r-sm bg-[#2E2E35]"
          />
        </>
      )}

      <div className={`relative overflow-hidden bg-[#2C1C15] ${innerBezelCls}`}>
        {href ? (
          <Link
            href={href}
            data-track-action="bento_project_click"
            data-track-label="CuriousMe"
            aria-label="Open CuriousMe iOS case study"
            className="block"
          >
            {screenNodes}
          </Link>
        ) : (
          screenNodes
        )}
      </div>
    </div>
  );
}

interface CuriousMeIphoneStageProps {
  /**
   * "bento": Full top-aligned white Bento card matching sibling cards, housing the HD iPhone mockup inside.
   * "card": Compact card inset displaying the iPhone directly (for /work & mobile cards).
   * "feature": Large iPhone hardware showcase for /work/curiousme & CuriousMeShowcase.
   */
  variant?: "bento" | "card" | "feature";
  className?: string;
}

export function CuriousMeIphoneStage({
  variant = "bento",
  className = "",
}: CuriousMeIphoneStageProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % CURIOUSME_APP_SCREENS.length);
    }, 2800);
    return () => clearInterval(timer);
  }, [paused]);

  const active = CURIOUSME_APP_SCREENS[activeIdx];

  // 1. Desktop Bento Card: Flush top-to-bottom alignment with top Brand Mark logo + centered HD iPhone mockup
  if (variant === "bento") {
    return (
      <article
        data-track-action="bento_project_view"
        data-track-label="CuriousMe"
        aria-label="CuriousMe iOS Bento showcase"
        className={`group flex h-full w-full flex-col justify-between overflow-hidden rounded-[22px] border border-[#E2D5C4] bg-[#FFFFFF] shadow-[0_14px_34px_-24px_rgba(17,17,17,0.14)] transition-[border-color,box-shadow] duration-300 hover:border-[#111111]/30 hover:shadow-[0_20px_44px_-24px_rgba(17,17,17,0.2)] ${className}`}
      >
        {/* Top Brand Header Row (matches sibling Bento cards) */}
        <div className="flex items-center justify-between gap-3 px-5 pt-5 pb-3.5">
          <Link href="/work/curiousme" className="min-w-0 focus-visible:rounded">
            <ProjectBrandMark slug="curiousme" tone="dark" compact />
          </Link>
          <Link
            href="/work/curiousme"
            aria-label="Open CuriousMe case study"
            data-track-action="bento_project_click"
            data-track-label="CuriousMe"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#E2D5C4] bg-[#FAF6F0] text-[#111111] transition-colors duration-200 group-hover:border-[#111111] group-hover:bg-[#111111] group-hover:text-white"
          >
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Proportioned iPhone Pro Hardware Stage inside the Bento frame */}
        <div className="mx-4 flex-1 flex flex-col items-center justify-center gap-3 rounded-[14px] border border-[#E2D5C4]/70 bg-[#FAF6F0] px-2.5 py-4">
          <div className="w-[268px] xl:w-[290px]">
            <IphoneHardwareMockup
              activeIdx={activeIdx}
              sizes="(max-width: 1280px) 360px, 420px"
              href="/work/curiousme"
            />
          </div>

          <div className="flex flex-wrap items-center justify-center gap-1">
            {CURIOUSME_APP_SCREENS.map((screen, idx) => {
              const on = idx === activeIdx;
              return (
                <button
                  key={screen.id}
                  type="button"
                  onClick={() => {
                    setPaused(true);
                    setActiveIdx(idx);
                  }}
                  aria-pressed={on}
                  className={`rounded-full px-2 py-1 text-[10px] font-semibold transition-colors cursor-pointer ${
                    on
                      ? "bg-[#111111] text-white"
                      : "border border-[#E2D5C4] bg-[#FFFFFF] text-[#3A3835] hover:border-[#111111]/40"
                  }`}
                >
                  {screen.label}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? "Resume iPhone preview cycle" : "Pause iPhone preview cycle"}
              className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-[#E2D5C4] bg-[#FFFFFF] text-[#111111] hover:border-[#111111] transition-colors cursor-pointer"
            >
              {paused ? (
                <Play className="h-2.5 w-2.5 translate-x-[0.5px]" aria-hidden="true" />
              ) : (
                <Pause className="h-2.5 w-2.5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* High-Contrast Light Editorial Footer (matches sibling Bento cards) */}
        <Link
          href="/work/curiousme"
          data-track-action="bento_project_click"
          data-track-label="CuriousMe"
          className="block p-5 space-y-2"
        >
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#635F59]">
            <span className="text-[#064EF5]">Studio</span> · Mobile Applications
          </p>
          <div className="flex items-baseline justify-between gap-2">
            <h3 className="font-display text-xl lg:text-2xl font-extrabold tracking-[-0.025em] text-[#111111] group-hover:text-[#064EF5] transition-colors">
              CuriousMe
            </h3>
            <span className="text-[11px] font-semibold text-[#635F59]">
              {active.title}
            </span>
          </div>
          <p className="text-[14px] leading-relaxed text-[#3A3835] line-clamp-2">
            Everyday symptom tracking, interactive 3D body mapping, and private
            medical vault built on Apple iOS.
          </p>
          <p className="border-t border-[#E2D5C4]/80 pt-2.5 text-[12.5px] font-medium text-[#635F59]">
            Daily Calm Hub · 3D Body Map · Medical Vault · Schedules
          </p>
        </Link>
      </article>
    );
  }

  // 2. Compact Card Mode (/work & Mobile Swipe Carousel)
  if (variant === "card") {
    return (
      <div className={`relative flex items-center justify-center gap-3.5 bg-[#FAF6F0] px-3.5 py-2.5 ${className}`}>
        <div className="shrink-0">
          <IphoneHardwareMockup activeIdx={activeIdx} sizes="180px" compact />
        </div>

        <div className="min-w-0 flex-1 space-y-2 text-[#111111]">
          <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#064EF5]">
            0{activeIdx + 1} / 0{CURIOUSME_APP_SCREENS.length} · iOS
          </p>
          <p className="font-display text-[15px] sm:text-base font-extrabold leading-tight text-[#111111]">
            {active.title}
          </p>
          <div className="flex flex-wrap gap-1">
            {CURIOUSME_APP_SCREENS.map((screen, idx) => {
              const on = idx === activeIdx;
              return (
                <button
                  key={screen.id}
                  type="button"
                  onClick={() => {
                    setPaused(true);
                    setActiveIdx(idx);
                  }}
                  aria-pressed={on}
                  className={`rounded-full px-2 py-0.5 text-[10px] font-semibold transition-colors cursor-pointer ${
                    on
                      ? "bg-[#111111] text-white"
                      : "border border-[#E2D5C4] bg-[#FFFFFF] text-[#3A3835]"
                  }`}
                >
                  {screen.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // 3. Full Feature / Case Study Stage (/work/curiousme & CuriousMeShowcase)
  return (
    <div
      className={`relative flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-14 rounded-[28px] border border-[#E2D5C4] bg-[#FAF6F0] px-5 py-8 sm:px-10 sm:py-12 ${className}`}
    >
      <div className="w-[260px] sm:w-[292px] shrink-0">
        <IphoneHardwareMockup activeIdx={activeIdx} sizes="420px" />
      </div>

      {/* Interactive App Section Switcher */}
      <div className="max-w-md space-y-5 text-center lg:text-left">
        <div className="space-y-1.5">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#064EF5]">
            iPhone App Screen · 0{activeIdx + 1} / 0{CURIOUSME_APP_SCREENS.length}
          </p>
          <h3 className="font-display text-2xl sm:text-3xl font-extrabold tracking-[-0.025em] text-[#111111]">
            {active.title}
          </h3>
          <p className="text-sm sm:text-base leading-relaxed text-[#3A3835]">
            {active.caption}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2">
          {CURIOUSME_APP_SCREENS.map((screen, idx) => {
            const on = idx === activeIdx;
            return (
              <button
                key={screen.id}
                type="button"
                onClick={() => {
                  setPaused(true);
                  setActiveIdx(idx);
                }}
                aria-pressed={on}
                className={`rounded-full px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer min-h-[36px] ${
                  on
                    ? "bg-[#111111] text-white"
                    : "border border-[#E2D5C4] bg-[#FFFFFF] text-[#3A3835] hover:border-[#111111]"
                }`}
              >
                {screen.label}
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? "Resume iPhone preview cycle" : "Pause iPhone preview cycle"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E2D5C4] bg-[#FFFFFF] text-[#111111] hover:border-[#111111] transition-colors cursor-pointer"
          >
            {paused ? (
              <Play className="h-3.5 w-3.5 translate-x-[0.5px]" aria-hidden="true" />
            ) : (
              <Pause className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
