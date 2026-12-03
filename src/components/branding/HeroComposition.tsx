"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { DoubleDMark } from "@/components/branding/DaydreamLogo";
import { LaptopMockup, PhoneMockup } from "@/components/ui/DeviceMockups";
import {
  CreatiCharacter,
  type CreatiStateId,
} from "@/components/branding/CreatiCharacter";

const HERO_CREATI_SEQUENCE: { state: CreatiStateId; label: string }[] = [
  { state: "idle", label: "Creati AI · Ready" },
  { state: "creating", label: "Creati AI · Ideating" },
  { state: "designing", label: "Creati AI · Designing" },
  { state: "success", label: "Creati AI · Launch ready" },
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
      <div className="relative mx-auto w-full max-w-[600px] pt-2 pb-4 sm:pb-6">
        {/* Organic warm cream backing shape */}
        <div
          aria-hidden="true"
          className="absolute left-2 top-0 h-[74%] w-[72%] rounded-[32px] bg-[#EFE5D8] animate-hero-stage"
        />

        {/* Interlocking Blueprint Blue + Dream Black quarter-arches */}
        <svg
          aria-hidden="true"
          viewBox="0 0 280 140"
          fill="none"
          className="pointer-events-none absolute bottom-0 left-[22%] w-[46%] max-w-[260px] animate-hero-stage"
        >
          <path
            d="M140 140H0C0 62.6801 62.6801 0 140 0V140Z"
            fill="#064EF5"
          />
          <path
            d="M140 140H280C280 62.6801 217.32 0 140 0V140Z"
            fill="#111111"
          />
        </svg>

        {/* Blueprint Spark Accent */}
        <svg
          aria-hidden="true"
          viewBox="0 0 48 48"
          fill="none"
          className="pointer-events-none absolute -top-1 right-2 sm:right-6 w-9 h-9 sm:w-11 sm:h-11 animate-hero-spark"
        >
          <path
            d="M24 2C25.8 15.5 32.5 22.2 46 24C32.5 25.8 25.8 32.5 24 46C22.2 32.5 15.5 25.8 2 24C15.5 22.2 22.2 15.5 24 2Z"
            fill="#064EF5"
          />
        </svg>

        {/* Top-left Living Creati AI Avatar Studio Pill */}
        <button
          type="button"
          onClick={() =>
            setSeqIndex((prev) => (prev + 1) % HERO_CREATI_SEQUENCE.length)
          }
          title="Click to cycle Creati AI reaction"
          className="relative z-30 ml-2 sm:ml-4 -mb-4 inline-flex items-center gap-2.5 rounded-2xl border-[2.5px] border-[#111111] bg-[#FFFFFF] px-3 py-1.5 shadow-[4px_4px_0_#111111] transition-transform duration-150 hover:-translate-y-0.5 cursor-pointer animate-hero-stage"
        >
          <CreatiCharacter
            state={currentCreati.state}
            size={44}
            trackCursor
            fillFace={false}
            ariaLabel={`Animated Creati AI mascot in ${currentCreati.state} state`}
          />
          <span className="flex flex-col text-left pr-1">
            <span className="inline-flex items-center gap-1.5 font-display text-xs font-extrabold tracking-tight text-[#111111]">
              <DoubleDMark size={16} strokeColor="#064EF5" />
              <span>{currentCreati.label}</span>
            </span>
            <span className="text-[10px] font-medium text-[#635F59]">
              Interactive product AI
            </span>
          </span>
        </button>

        {/* Main Hardware Laptop Mockup featuring cbstudio.me Product Creation Desktop */}
        <div className="relative z-10 w-[92%] sm:w-[90%] animate-hero-stage">
          <LaptopMockup>
            <div className="relative aspect-[16/10] w-full bg-[#FAF8F5]">
              <Image
                src="/projects/creati-ai/creati-studio-create-desktop.png"
                alt="CB Studio digital product creation workspace"
                fill
                priority
                quality={95}
                sizes="(max-width: 1024px) 92vw, 960px"
                className="object-cover object-top"
              />
            </div>
          </LaptopMockup>
        </div>

        {/* Overlapping Mobile Frame featuring Asim Swati Website */}
        <div className="relative z-20 -mt-20 sm:-mt-32 ml-auto mr-1 sm:mr-0 w-[35%] min-w-[132px] max-w-[178px] animate-hero-stage">
          <PhoneMockup>
            <div className="relative aspect-[390/760] w-full bg-[#0A0A0A]">
              <Image
                src="/projects/asim-swati/after/hero-mobile.webp"
                alt="Asim Swati executive mobile website"
                fill
                priority
                quality={95}
                sizes="(max-width: 640px) 180px, 340px"
                className="object-cover object-top"
              />
            </div>
          </PhoneMockup>
        </div>

        {/* Floating Brand Badge positioned clear of arches */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-0 sm:-left-2 bottom-9 z-30 hidden sm:flex items-center gap-2 rounded-xl border-[2.5px] border-[#111111] bg-[#FAF6F0] px-3 py-2 shadow-[3px_3px_0_#111111] animate-hero-stage"
        >
          <span className="h-3.5 w-3.5 rounded-sm bg-[#064EF5] border border-[#111111]" />
          <span className="h-3.5 w-3.5 rounded-sm bg-[#111111]" />
          <span className="h-3.5 w-3.5 rounded-sm bg-[#D4AF6A] border border-[#111111]" />
          <span className="ml-1 text-[11px] font-bold tracking-tight text-[#111111]">
            SaaS · AI · Web
          </span>
        </div>
      </div>
    </div>
  );
}
