"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Moon, Sun } from "lucide-react";
import type { Project } from "@/data/projects";
import { LaptopMockup, PhoneMockup } from "@/components/ui/DeviceMockups";

export function DrAnuraagShowcase({ project }: { project: Project }) {
  const [themeMode, setThemeMode] = useState<"dark" | "light">("dark");

  const darkImg = project.media.dualTheme?.darkImage ?? project.media.heroDesktop;
  const lightImg = project.media.dualTheme?.lightImage;
  const bookImg = project.media.gallery?.[1];
  const mobile = project.media.heroMobile;

  const activeImg = themeMode === "light" && lightImg ? lightImg : darkImg;

  return (
    <>
      {/* Dedicated Compact Mobile Card (< lg) */}
      <article
        className={`lg:hidden relative overflow-hidden rounded-[24px] p-4 sm:p-5 transition-colors duration-300 ${
          themeMode === "dark"
            ? "bg-[#0E1216] text-[#F5F5F1]"
            : "bg-[#F5F2EA] text-[#151714] border border-[#E0D9C9]"
        }`}
      >
        <div className="space-y-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span
              className={`text-[11px] font-bold uppercase tracking-[0.16em] ${
                themeMode === "dark" ? "text-[#C7A967]" : "text-[#8A6722]"
              }`}
            >
              06 / Executive Flagship
            </span>
            <div
              role="group"
              aria-label="Dr. Anuraag theme preview"
              className={`inline-flex items-center gap-1 rounded-full border p-0.5 ${
                themeMode === "dark"
                  ? "border-[#28303A] bg-[#141920]"
                  : "border-[#DCD5C4] bg-[#FFFFFF]"
              }`}
            >
              <button
                type="button"
                onClick={() => setThemeMode("dark")}
                aria-pressed={themeMode === "dark"}
                className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors cursor-pointer min-h-[28px] ${
                  themeMode === "dark"
                    ? "bg-[#C7A967] text-[#090C0E]"
                    : "text-[#363932]"
                }`}
              >
                Dark
              </button>
              <button
                type="button"
                onClick={() => setThemeMode("light")}
                aria-pressed={themeMode === "light"}
                className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors cursor-pointer min-h-[28px] ${
                  themeMode === "light"
                    ? "bg-[#9E7A33] text-[#FFFFFF]"
                    : "text-[#ABB0A4]"
                }`}
              >
                Light
              </button>
            </div>
          </div>

          <div className="relative flex items-end pt-1 pb-1">
            {activeImg && (
              <div className="relative z-10 w-[86%]">
                <LaptopMockup tone={themeMode}>
                  <div className="relative aspect-[16/10] w-full">
                    <Image
                      src={activeImg.src}
                      alt={activeImg.alt}
                      fill
                      quality={95}
                      sizes="(max-width: 640px) 90vw, 560px"
                      className="object-cover object-top"
                    />
                  </div>
                </LaptopMockup>
              </div>
            )}
            {mobile && (
              <div className="absolute right-0.5 bottom-0 z-20 w-[24.5%] min-w-[68px] max-w-[96px]">
                <PhoneMockup tone={themeMode}>
                  <div className="relative aspect-[390/760] w-full bg-[#F9F8F4]">
                    <Image
                      src={mobile.src}
                      alt={mobile.alt}
                      fill
                      quality={95}
                      sizes="140px"
                      className="object-cover object-top"
                    />
                  </div>
                </PhoneMockup>
              </div>
            )}
          </div>

          <div className="space-y-1.5">
            <h3 className="font-display text-[24px] font-extrabold tracking-[-0.025em] leading-[1.12]">
              {project.name}
            </h3>
            <p
              className={`text-[14px] leading-[1.48] ${
                themeMode === "dark" ? "text-[#DCDED7]" : "text-[#363932]"
              }`}
            >
              A professional digital presence connecting thought leadership,
              speaking opportunities, publications and events.
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {["Executive flagship", "Author platform", "SEO"].map((tag) => (
              <span
                key={tag}
                className={`rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${
                  themeMode === "dark"
                    ? "border-[#28303A] bg-[#141920] text-[#DCDED7]"
                    : "border-[#DCD5C4] bg-[#FFFFFF] text-[#363932]"
                }`}
              >
                {tag}
              </span>
            ))}
          </div>

          <div
            className={`border-t pt-2.5 ${
              themeMode === "dark" ? "border-[#252C36]" : "border-[#DCD5C4]"
            }`}
          >
            <Link
              href={`/work/${project.slug}`}
              className={`flex w-full items-center justify-between text-[14px] font-semibold transition-colors min-h-[44px] ${
                themeMode === "dark"
                  ? "text-[#E1C68E] hover:text-[#FFFFFF]"
                  : "text-[#8A6722] hover:text-[#151714]"
              }`}
            >
              <span>Explore Dr. Anuraag</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </article>

      {/* Desktop Showcase (>= lg, unchanged) */}
      <article
        className={`hidden lg:block group/anuraag relative overflow-hidden rounded-[28px] p-6 sm:p-8 lg:p-12 transition-colors duration-300 ${
          themeMode === "dark"
            ? "bg-[#0E1216] text-[#F5F5F1]"
            : "bg-[#F5F2EA] text-[#151714] border border-[#E0D9C9]"
        }`}
      >
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
        {/* Dominant Dual-Theme Stage (~68%) */}
        <div className="lg:col-span-8 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div
              role="group"
              aria-label="Dr. Anuraag Guglaani editorial theme preview"
              className={`inline-flex items-center gap-1 rounded-full border p-1 ${
                themeMode === "dark"
                  ? "border-[#28303A] bg-[#141920]"
                  : "border-[#DCD5C4] bg-[#FFFFFF]"
              }`}
            >
              <button
                type="button"
                onClick={() => setThemeMode("dark")}
                aria-pressed={themeMode === "dark"}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors duration-150 cursor-pointer min-h-[36px] ${
                  themeMode === "dark"
                    ? "bg-[#C7A967] text-[#090C0E]"
                    : "text-[#363932] hover:text-[#151714]"
                }`}
              >
                <Moon className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Dark Edition</span>
              </button>
              <button
                type="button"
                onClick={() => setThemeMode("light")}
                aria-pressed={themeMode === "light"}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors duration-150 cursor-pointer min-h-[36px] ${
                  themeMode === "light"
                    ? "bg-[#9E7A33] text-[#FFFFFF]"
                    : "text-[#ABB0A4] hover:text-[#F5F5F1]"
                }`}
              >
                <Sun className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Light Edition</span>
              </button>
            </div>
          </div>

          <div className="relative pb-4 sm:pb-6">
            {bookImg && (
              <div
                className={`hidden md:block ml-auto w-[54%] -mb-14 mr-4 overflow-hidden rounded-xl border shadow-2xl transition-transform duration-500 ease-out group-hover/anuraag:-translate-y-1 ${
                  themeMode === "dark"
                    ? "border-[#C7A967]/25 bg-[#141920]"
                    : "border-[#9E7A33]/25 bg-[#FFFFFF]"
                }`}
              >
                <div className="relative aspect-[1440/900] w-full">
                  <Image
                    src={bookImg.src}
                    alt={bookImg.alt}
                    fill
                    quality={95}
                    sizes="640px"
                    className="object-cover object-top"
                  />
                </div>
              </div>
            )}

            {activeImg && (
              <div className="relative z-10 w-[94%] sm:w-[90%]">
                <LaptopMockup
                  tone={themeMode}
                  className="transition-transform duration-500 ease-out group-hover/anuraag:scale-[1.01]"
                >
                  <div className="relative aspect-[16/10] w-full">
                    <Image
                      src={activeImg.src}
                      alt={activeImg.alt}
                      fill
                      quality={95}
                      sizes="(max-width: 1024px) 100vw, 1080px"
                      className="object-cover object-top"
                    />
                  </div>
                </LaptopMockup>
              </div>
            )}

            {mobile && (
              <div className="relative z-20 -mt-20 sm:-mt-32 ml-auto mr-1 sm:mr-2 w-[30%] min-w-[116px] max-w-[156px]">
                <PhoneMockup
                  tone={themeMode}
                  className="transition-transform duration-500 ease-out group-hover/anuraag:-translate-y-1"
                >
                  <div className="relative aspect-[390/780] w-full bg-[#F9F8F4]">
                    <Image
                      src={mobile.src}
                      alt={mobile.alt}
                      fill
                      quality={95}
                      sizes="260px"
                      className="object-cover object-top"
                    />
                  </div>
                </PhoneMockup>
              </div>
            )}
          </div>
        </div>

        {/* Copy & Metrics (~32%) */}
        <div className="lg:col-span-4 space-y-6">
          <div className="space-y-3">
            <span
              className={`inline-block text-xs font-semibold uppercase tracking-[0.15em] ${
                themeMode === "dark" ? "text-[#C7A967]" : "text-[#8A6722]"
              }`}
            >
              {project.category}
            </span>

            <h3 className="font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.03em]">
              {project.name}
            </h3>
          </div>

          <p
            className={`text-base sm:text-[17px] leading-relaxed ${
              themeMode === "dark" ? "text-[#DCDED7]" : "text-[#363932]"
            }`}
          >
            {project.summary}
          </p>

          {project.metrics && project.metrics.length > 0 && (
            <dl
              className={`grid grid-cols-3 gap-4 border-y py-4 ${
                themeMode === "dark" ? "border-[#252C36]" : "border-[#DCD5C4]"
              }`}
            >
              {project.metrics.map((metric) => (
                <div key={metric.label} className="space-y-0.5">
                  <dt
                    className={`text-[11px] font-medium ${
                      themeMode === "dark" ? "text-[#ABB0A4]" : "text-[#5C6055]"
                    }`}
                  >
                    {metric.label}
                  </dt>
                  <dd
                    className={`font-display text-xl sm:text-2xl font-extrabold ${
                      themeMode === "dark" ? "text-[#E1C68E]" : "text-[#8A6722]"
                    }`}
                  >
                    {metric.value}
                  </dd>
                </div>
              ))}
            </dl>
          )}

          <div className="flex flex-wrap items-center gap-4 pt-1">
            <Link
              href={`/work/${project.slug}`}
              className={`group/btn inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-colors duration-200 min-h-[44px] ${
                themeMode === "dark"
                  ? "bg-[#C7A967] text-[#090C0E] hover:bg-[#E1C68E]"
                  : "bg-[#151714] text-[#FFFFFF] hover:bg-[#8A6722]"
              }`}
            >
              <span>Explore case study</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-200 group-hover/btn:translate-x-1"
                aria-hidden="true"
              />
            </Link>

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-1.5 text-sm font-semibold transition-colors duration-200 ${
                  themeMode === "dark"
                    ? "text-[#DCDED7] hover:text-[#C7A967]"
                    : "text-[#363932] hover:text-[#151714]"
                }`}
              >
                <span>{project.liveDomainLabel}</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </div>
      </article>
    </>
  );
}
