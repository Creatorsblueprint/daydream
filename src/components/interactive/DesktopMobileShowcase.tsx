"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Monitor, Smartphone, Layers } from "lucide-react";
import type { MediaAsset, ProjectTheme } from "@/data/projects";
import { LaptopMockup, PhoneMockup } from "@/components/ui/DeviceMockups";

interface DesktopMobileShowcaseProps {
  projectName: string;
  desktopImage: MediaAsset;
  mobileImage?: MediaAsset;
  domainLabel?: string;
  theme?: ProjectTheme;
}

type ViewMode = "stage" | "desktop" | "mobile";

export function DesktopMobileShowcase({
  projectName,
  desktopImage,
  mobileImage,
  domainLabel,
  theme,
}: DesktopMobileShowcaseProps) {
  const [mode, setMode] = useState<ViewMode>(mobileImage ? "stage" : "desktop");
  const isDark = theme?.isDark ?? false;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#635F59]">
          Desktop &amp; mobile
          {domainLabel ? ` · ${domainLabel}` : ""}
        </p>

        {mobileImage && (
          <div
            role="group"
            aria-label={`${projectName} view selector`}
            className="inline-flex items-center gap-1 rounded-full border border-[#E2D5C4] bg-[#FAF6F0] p-1"
          >
            <button
              type="button"
              onClick={() => setMode("stage")}
              aria-pressed={mode === "stage"}
              className={`inline-flex items-center gap-1.5 rounded-full px-2.5 sm:px-3.5 py-1.5 text-[11px] sm:text-xs font-semibold transition-colors duration-150 cursor-pointer min-h-[36px] ${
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
              className={`inline-flex items-center gap-1.5 rounded-full px-2.5 sm:px-3.5 py-1.5 text-[11px] sm:text-xs font-semibold transition-colors duration-150 cursor-pointer min-h-[36px] ${
                mode === "desktop"
                  ? "bg-[#111111] text-[#FFFFFF]"
                  : "text-[#3A3835] hover:text-[#111111]"
              }`}
            >
              <Monitor className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Laptop</span>
            </button>
            <button
              type="button"
              onClick={() => setMode("mobile")}
              aria-pressed={mode === "mobile"}
              className={`inline-flex items-center gap-1.5 rounded-full px-2.5 sm:px-3.5 py-1.5 text-[11px] sm:text-xs font-semibold transition-colors duration-150 cursor-pointer min-h-[36px] ${
                mode === "mobile"
                  ? "bg-[#111111] text-[#FFFFFF]"
                  : "text-[#3A3835] hover:text-[#111111]"
              }`}
            >
              <Smartphone className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Mobile</span>
            </button>
          </div>
        )}
      </div>

      <div
        className="rounded-2xl sm:rounded-3xl p-3.5 sm:p-8 lg:p-10"
        style={{ backgroundColor: theme?.surfaceBg ?? "#FAF6F0" }}
      >
        {mode === "stage" && mobileImage && (
          <div className="relative flex items-end lg:grid lg:grid-cols-12 lg:gap-6">
            <div className="w-[86%] lg:w-full lg:col-span-9">
              <LaptopMockup tone={isDark ? "dark" : "light"}>
                <div className="relative aspect-[16/10] w-full">
                  <Image
                    src={desktopImage.src}
                    alt={desktopImage.alt}
                    fill
                    preload
                    quality={95}
                    sizes="(max-width: 1024px) 100vw, 1280px"
                    className="object-cover object-top"
                  />
                </div>
              </LaptopMockup>
            </div>

            <div className="absolute right-0 bottom-0 z-20 w-[25%] min-w-[74px] max-w-[116px] lg:static lg:col-span-3 lg:mx-auto lg:w-full lg:max-w-none">
              <PhoneMockup tone={isDark ? "dark" : "light"}>
                <div className="relative aspect-[390/760] lg:aspect-[390/820] w-full">
                  <Image
                    src={mobileImage.src}
                    alt={mobileImage.alt}
                    fill
                    quality={95}
                    sizes="(max-width: 1024px) 160px, 380px"
                    className="object-cover object-top"
                  />
                </div>
              </PhoneMockup>
            </div>
          </div>
        )}

        {mode === "desktop" && (
          <div className="mx-auto max-w-[1040px]">
            <LaptopMockup tone={isDark ? "dark" : "light"}>
              <div className="relative aspect-[16/10] w-full">
                <Image
                  src={desktopImage.src}
                  alt={desktopImage.alt}
                  fill
                  quality={95}
                  sizes="(max-width: 1200px) 100vw, 1320px"
                  className="object-cover object-top"
                />
              </div>
            </LaptopMockup>
          </div>
        )}

        {mode === "mobile" && mobileImage && (
          <div className="flex justify-center py-2">
            <PhoneMockup
              className="w-full max-w-[320px]"
              tone={isDark ? "dark" : "light"}
            >
              <div className="relative aspect-[390/820] w-full">
                <Image
                  src={mobileImage.src}
                  alt={mobileImage.alt}
                  fill
                  quality={95}
                  sizes="420px"
                  className="object-cover object-top"
                />
              </div>
            </PhoneMockup>
          </div>
        )}
      </div>
    </div>
  );
}
