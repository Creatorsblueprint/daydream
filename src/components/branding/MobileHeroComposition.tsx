"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import {
  CreatiCharacter,
  type CreatiStateId,
} from "@/components/branding/CreatiCharacter";

const MOBILE_CREATI_STATES: CreatiStateId[] = [
  "idle",
  "creating",
  "designing",
  "success",
];

/**
 * Dedicated mobile-only hero composition featuring genuine HD Daydream project visuals:
 * - Center-left focal point: CB Studio / Creati AI Product Creation Studio (Laptop)
 * - Right foreground accent: Asim Swati executive mobile experience
 * - Left standalone companion: Animated Creati AI avatar
 */
export function MobileHeroComposition({
  className = "",
}: {
  className?: string;
}) {
  const [seqIndex, setSeqIndex] = useState(0);

  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const timer = setInterval(() => {
      setSeqIndex((prev) => (prev + 1) % MOBILE_CREATI_STATES.length);
    }, 3400);
    return () => clearInterval(timer);
  }, []);

  const currentState = MOBILE_CREATI_STATES[seqIndex];

  return (
    <div
      className={`relative mx-auto w-full max-w-[356px] sm:max-w-[420px] select-none ${className}`}
    >
      {/* Contained editorial sand card keeping all elements strictly inside viewport width */}
      <div className="relative overflow-hidden rounded-[24px] bg-[#EFE5D8] border border-[#E2D5C4]/70 px-3 pt-7 pb-4 sm:px-4 sm:pt-8 sm:pb-5 animate-hero-stage">
        {/* Built by us micro-label */}
        <span className="absolute left-4 top-2.5 text-[10px] font-bold uppercase tracking-[0.18em] text-[#635F59]">
          Built by us
        </span>

        {/* Subtle Blueprint Spark Accent (top-right) */}
        <svg
          aria-hidden="true"
          viewBox="0 0 36 36"
          fill="none"
          className="pointer-events-none absolute right-3 top-2.5 h-5 w-5 animate-hero-spark"
        >
          <path
            d="M18 1.5C19.35 11.6 24.4 16.65 34.5 18C24.4 19.35 19.35 24.4 18 34.5C16.65 24.4 11.6 19.35 1.5 18C11.6 16.65 16.65 11.6 18 1.5Z"
            fill="#064EF5"
          />
        </svg>

        {/* Layered 3-Element Showcase */}
        <div className="relative flex items-end justify-center pt-1 pb-1">
          {/* Center-Left Primary Focal Point: CB Studio / Creati AI Product Studio Laptop */}
          <div className="relative z-10 w-[78%] max-w-[292px] mr-[8%] shrink-0">
            <div className="relative mx-auto w-[95%] rounded-t-[10px] border-[4px] border-[#17171B] bg-[#0B0B0D] pt-2 px-[2px] pb-[2px] shadow-[0_16px_36px_rgba(10,12,20,0.28)]">
              <div
                aria-hidden="true"
                className="absolute top-[3px] left-1/2 -translate-x-1/2 h-1 w-1 rounded-full bg-[#2C2C34]"
              />
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[4px] bg-[#FAF8F5]">
                <Image
                  src="/projects/creati-ai/creati-studio-create-desktop.png"
                  alt="CB Studio and Creati AI digital product creation workspace"
                  fill
                  preload
                  quality={95}
                  sizes="(max-width: 640px) 80vw, 360px"
                  className="object-cover object-top"
                />
              </div>
            </div>
            {/* Slim aluminum laptop deck */}
            <div className="relative mx-auto h-[7px] w-full rounded-b-[7px] bg-gradient-to-b from-[#E5E5EA] via-[#D4D4DC] to-[#A6A6B0] shadow-[0_6px_14px_rgba(17,17,17,0.16)]">
              <div
                aria-hidden="true"
                className="mx-auto h-[2px] w-[16%] rounded-b-full bg-[#B4B4BE]"
              />
            </div>
          </div>

          {/* Right Foreground Accent: Asim Swati Executive Mobile Website */}
          <div className="absolute right-1 sm:right-1.5 bottom-0.5 z-20 w-[24.5%] min-w-[68px] max-w-[92px] rotate-2 overflow-hidden rounded-[15px] border-[3px] border-[#17171B] bg-[#0B0B0D] p-[2px] shadow-[0_14px_30px_rgba(10,12,20,0.34)]">
            <div
              aria-hidden="true"
              className="mx-auto mt-[1px] mb-[2px] h-[3px] w-[26%] rounded-full bg-[#24242C]"
            />
            <div className="relative aspect-[390/760] w-full overflow-hidden rounded-[11px] bg-[#0A0A0A]">
              <Image
                src="/projects/asim-swati/after/hero-mobile.webp"
                alt="Asim Swati obsidian and gold advisory mobile website"
                fill
                preload
                quality={95}
                sizes="130px"
                className="object-cover object-top"
              />
            </div>
          </div>

          {/* Left Standalone Companion: Animated Creati AI Avatar */}
          <button
            type="button"
            data-track-action="hero_creati_cycle_mobile"
            data-track-label={`Mobile Hero Creati State (${currentState})`}
            onClick={() =>
              setSeqIndex((prev) => (prev + 1) % MOBILE_CREATI_STATES.length)
            }
            title="Tap to cycle Creati AI reaction"
            className="absolute left-0.5 sm:left-1 bottom-0.5 z-30 flex flex-col items-center cursor-pointer transition-transform duration-150 active:scale-95"
          >
            <span className="flex h-[62px] w-[62px] sm:h-[68px] sm:w-[68px] items-center justify-center rounded-[18px] bg-[#FFFFFF] shadow-[0_12px_26px_rgba(6,78,245,0.16),0_2px_8px_rgba(17,17,17,0.08)] ring-1 ring-[#064EF5]/15">
              <CreatiCharacter
                state={currentState}
                size={52}
                fillFace={true}
                ariaLabel={`Animated Creati AI mascot in ${currentState} state`}
              />
            </span>
            <span className="-mt-2 rounded-full bg-[#111111] px-2 py-[2px] text-[9px] font-bold tracking-[0.04em] text-[#FFFFFF] shadow-sm">
              Creati AI
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
