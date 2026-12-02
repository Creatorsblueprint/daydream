"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Monitor, Smartphone, Layers } from "lucide-react";
import type { MediaAsset } from "@/data/projects";

interface DesktopMobileShowcaseProps {
  projectName: string;
  desktopImage: MediaAsset;
  mobileImage?: MediaAsset;
  domainLabel?: string;
}

type ViewMode = "stage" | "desktop" | "mobile";

export function DesktopMobileShowcase({
  projectName,
  desktopImage,
  mobileImage,
  domainLabel,
}: DesktopMobileShowcaseProps) {
  const [mode, setMode] = useState<ViewMode>(mobileImage ? "stage" : "desktop");

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#635F59]">
          Interactive Viewport Inspection
          {domainLabel ? ` · ${domainLabel}` : ""}
        </p>

        {mobileImage && (
          <div
            role="group"
            aria-label={`${projectName} viewport selector`}
            className="inline-flex items-center gap-1 rounded-full border border-[#E2D5C4] bg-[#FAF6F0] p-1"
          >
            <button
              type="button"
              onClick={() => setMode("stage")}
              aria-pressed={mode === "stage"}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer min-h-[36px] ${
                mode === "stage"
                  ? "bg-[#111111] text-[#FFFFFF]"
                  : "text-[#3A3835] hover:text-[#111111]"
              }`}
            >
              <Layers className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Combined</span>
            </button>
            <button
              type="button"
              onClick={() => setMode("desktop")}
              aria-pressed={mode === "desktop"}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer min-h-[36px] ${
                mode === "desktop"
                  ? "bg-[#111111] text-[#FFFFFF]"
                  : "text-[#3A3835] hover:text-[#111111]"
              }`}
            >
              <Monitor className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Desktop 1440px</span>
            </button>
            <button
              type="button"
              onClick={() => setMode("mobile")}
              aria-pressed={mode === "mobile"}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer min-h-[36px] ${
                mode === "mobile"
                  ? "bg-[#111111] text-[#FFFFFF]"
                  : "text-[#3A3835] hover:text-[#111111]"
              }`}
            >
              <Smartphone className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Mobile 390px</span>
            </button>
          </div>
        )}
      </div>

      <div className="rounded-2xl border border-[#E2D5C4] bg-[#FAF6F0] p-4 sm:p-6 lg:p-8">
        {mode === "stage" && mobileImage && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-9 overflow-hidden rounded-xl border border-[#E2D5C4] bg-[#FFFFFF]">
              <div className="flex items-center gap-1.5 border-b border-[#E2D5C4] bg-[#FAF6F0] px-3.5 py-2.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#111111]/25" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#111111]/25" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#064EF5]" />
                {domainLabel && (
                  <span className="ml-2 text-[11px] font-medium text-[#635F59]">
                    {domainLabel}
                  </span>
                )}
              </div>
              <div className="relative aspect-[1440/1000] w-full">
                <Image
                  src={desktopImage.src}
                  alt={desktopImage.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 840px"
                  className="object-cover object-top"
                />
              </div>
            </div>

            <div className="lg:col-span-3 mx-auto w-full max-w-[240px] lg:max-w-none overflow-hidden rounded-[22px] border-2 border-[#111111] bg-[#FFFFFF] p-1.5">
              <div className="mx-auto mb-1.5 h-1 w-10 rounded-full bg-[#111111]/20" />
              <div className="relative aspect-[390/844] w-full overflow-hidden rounded-[16px] border border-[#E2D5C4]">
                <Image
                  src={mobileImage.src}
                  alt={mobileImage.alt}
                  fill
                  sizes="(max-width: 1024px) 240px, 260px"
                  className="object-cover object-top"
                />
              </div>
            </div>
          </div>
        )}

        {mode === "desktop" && (
          <div className="overflow-hidden rounded-xl border border-[#E2D5C4] bg-[#FFFFFF]">
            <div className="flex items-center gap-1.5 border-b border-[#E2D5C4] bg-[#FAF6F0] px-3.5 py-2.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#111111]/25" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#111111]/25" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#064EF5]" />
              {domainLabel && (
                <span className="ml-2 text-[11px] font-medium text-[#635F59]">
                  {domainLabel} — 1440 × 1000
                </span>
              )}
            </div>
            <div className="relative aspect-[1440/1000] w-full">
              <Image
                src={desktopImage.src}
                alt={desktopImage.alt}
                fill
                sizes="(max-width: 1200px) 100vw, 1160px"
                className="object-cover object-top"
              />
            </div>
          </div>
        )}

        {mode === "mobile" && mobileImage && (
          <div className="flex justify-center py-2">
            <div className="w-full max-w-[340px] overflow-hidden rounded-[28px] border-2 border-[#111111] bg-[#FFFFFF] p-2">
              <div className="mx-auto mb-2 h-1.5 w-14 rounded-full bg-[#111111]/20" />
              <div className="relative aspect-[390/844] w-full overflow-hidden rounded-[20px] border border-[#E2D5C4]">
                <Image
                  src={mobileImage.src}
                  alt={mobileImage.alt}
                  fill
                  sizes="340px"
                  className="object-cover object-top"
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
