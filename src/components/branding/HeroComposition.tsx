"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { LaptopMockup, PhoneMockup } from "@/components/ui/DeviceMockups";
import {
  CreatiCharacter,
  type CreatiStateId,
} from "@/components/branding/CreatiCharacter";

const HERO_CREATI_SEQUENCE: {
  state: CreatiStateId;
  stage: string;
  caption: string;
}[] = [
  {
    state: "idle",
    stage: "Ready",
    caption: "What are we building next?",
  },
  {
    state: "creating",
    stage: "Ideating",
    caption: "Turning ideas into products...",
  },
  {
    state: "designing",
    stage: "Designing",
    caption: "Crafting layouts & visuals...",
  },
  {
    state: "success",
    stage: "Launch ready",
    caption: "Your launch is ready.",
  },
];

export function HeroComposition({ className = "" }: { className?: string }) {
  const [seqIndex, setSeqIndex] = useState(0);

  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const timer = setInterval(() => {
      setSeqIndex((prev) => (prev + 1) % HERO_CREATI_SEQUENCE.length);
    }, 3400);
    return () => clearInterval(timer);
  }, []);

  const currentCreati = HERO_CREATI_SEQUENCE[seqIndex];

  return (
    <div className={`relative w-full select-none ${className}`}>
      <div className="relative mx-auto w-full max-w-[590px] pb-6">
        {/* Compact Warm Sand Showcase Stage */}
        <div className="relative rounded-[28px] bg-[#EFE5D8] border border-[#E2D5C4]/80 px-5 pt-9 pb-7 animate-hero-stage">
          {/* Top-left Micro-label */}
          <span className="absolute left-5 top-3.5 text-[10px] font-bold uppercase tracking-[0.18em] text-[#635F59]">
            Built by us
          </span>

          {/* Blueprint Spark Accent */}
          <svg
            aria-hidden="true"
            viewBox="0 0 36 36"
            fill="none"
            className="pointer-events-none absolute right-4 top-3.5 h-7 w-7 animate-hero-spark"
          >
            <path
              d="M18 1.5C19.35 11.6 24.4 16.65 34.5 18C24.4 19.35 19.35 24.4 18 34.5C16.65 24.4 11.6 19.35 1.5 18C11.6 16.65 16.65 11.6 18 1.5Z"
              fill="#064EF5"
            />
          </svg>

          {/* Primary Hardware Laptop Mockup featuring cbstudio.me Product Creation Desktop */}
          <div className="relative z-10 w-[86%] mr-auto">
            <LaptopMockup>
              <div className="relative aspect-[16/10] w-full bg-[#FAF8F5]">
                <Image
                  src="/projects/creati-ai/creati-studio-create-desktop.png"
                  alt="CB Studio digital product creation workspace"
                  fill
                  preload
                  quality={95}
                  sizes="(max-width: 1024px) 92vw, 960px"
                  className="object-cover object-top"
                />
              </div>
            </LaptopMockup>
          </div>

          {/* Tight Lower-Right Mobile Frame featuring Asim Swati Website */}
          <div className="absolute right-2 sm:right-3 -bottom-4 z-20 w-[28%] min-w-[140px] max-w-[162px]">
            <PhoneMockup>
              <div className="relative aspect-[390/760] w-full bg-[#0A0A0A]">
                <Image
                  src="/projects/asim-swati/after/hero-mobile.webp"
                  alt="Asim Swati executive mobile website"
                  fill
                  preload
                  quality={95}
                  sizes="(max-width: 640px) 180px, 340px"
                  className="object-cover object-top"
                />
              </div>
            </PhoneMockup>
          </div>

          {/* Bottom-left Interactive Creati AI Companion Dock */}
          <button
            type="button"
            data-track-action="hero_creati_cycle"
            data-track-label={`Hero Creati State (${currentCreati.stage})`}
            onClick={() =>
              setSeqIndex((prev) => (prev + 1) % HERO_CREATI_SEQUENCE.length)
            }
            title="Click to cycle Creati AI reaction"
            className="absolute left-3 sm:left-4 -bottom-5 z-30 flex items-center gap-3 rounded-2xl bg-[#FFFFFF]/95 backdrop-blur-md border border-[#E2D5C4] p-2 pr-3.5 shadow-[0_14px_34px_rgba(17,17,17,0.12),0_2px_8px_rgba(6,78,245,0.08)] transition-transform duration-200 hover:-translate-y-0.5 cursor-pointer"
          >
            <span className="flex h-[56px] w-[56px] shrink-0 items-center justify-center rounded-[14px] bg-[#F4F8FF] ring-1 ring-[#064EF5]/15">
              <CreatiCharacter
                state={currentCreati.state}
                size={52}
                trackCursor
                fillFace={true}
                ariaLabel={`Animated Creati AI mascot in ${currentCreati.state} state`}
              />
            </span>
            <span className="flex flex-col text-left">
              <span className="inline-flex items-center gap-1.5">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-[#064EF5] animate-pulse"
                />
                <span className="font-display text-xs font-extrabold tracking-tight text-[#111111]">
                  Creati AI
                </span>
                <span className="rounded-full bg-[#F4F8FF] px-1.5 py-[1px] text-[10px] font-semibold text-[#064EF5]">
                  {currentCreati.stage}
                </span>
              </span>
              <span className="mt-0.5 text-[11px] font-medium text-[#635F59]">
                {currentCreati.caption}
              </span>
              <span className="mt-1.5 inline-flex items-center gap-1" aria-hidden="true">
                {HERO_CREATI_SEQUENCE.map((item, idx) => (
                  <span
                    key={item.state}
                    className={`h-1 rounded-full transition-all duration-200 ${
                      idx === seqIndex
                        ? "w-3.5 bg-[#064EF5]"
                        : "w-1 bg-[#D9CFC1]"
                    }`}
                  />
                ))}
              </span>
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
