"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, SlidersHorizontal, Monitor } from "lucide-react";
import type { Project } from "@/data/projects";
import { BeforeAfterSlider } from "@/components/interactive/BeforeAfterSlider";
import { LaptopMockup, PhoneMockup } from "@/components/ui/DeviceMockups";

export function AsimSwatiShowcase({ project }: { project: Project }) {
  const [view, setView] = useState<"overview" | "compare">("overview");
  const desktop = project.media.heroDesktop;
  const mobile = project.media.heroMobile;
  const consultation = project.media.secondaryScreens?.[0];

  return (
    <>
      {/* Dedicated Compact Mobile Card (< lg) */}
      <article className="lg:hidden relative overflow-hidden rounded-[24px] bg-[#0A0A0A] text-[#FFFFFF] p-4 sm:p-5">
        <div className="space-y-3.5">
          {/* Header row with inline Showcase / Before & After toggle */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#E6C785]">
              03 / Website Redesign
            </span>
            {project.beforeAfter && (
              <div
                role="group"
                aria-label="Asim Swati showcase view"
                className="inline-flex items-center gap-1 rounded-full border border-[#2D2A24] bg-[#141414] p-0.5"
              >
                <button
                  type="button"
                  onClick={() => setView("overview")}
                  aria-pressed={view === "overview"}
                  className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors cursor-pointer min-h-[28px] ${
                    view === "overview"
                      ? "bg-[#D4AF6A] text-[#0A0A0A]"
                      : "text-[#D4CFC5]"
                  }`}
                >
                  Showcase
                </button>
                <button
                  type="button"
                  onClick={() => setView("compare")}
                  aria-pressed={view === "compare"}
                  className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors cursor-pointer min-h-[28px] ${
                    view === "compare"
                      ? "bg-[#D4AF6A] text-[#0A0A0A]"
                      : "text-[#D4CFC5]"
                  }`}
                >
                  Before &amp; After
                </button>
              </div>
            )}
          </div>

          {/* Visual Stage: Compact Desktop+Mobile OR Mobile-Friendly Before/After Slider */}
          {view === "compare" && project.beforeAfter ? (
            <BeforeAfterSlider
              beforeImage={project.beforeAfter.beforeImage}
              afterImage={project.beforeAfter.afterImage}
              beforeLabel="Before"
              afterLabel="After"
              tone="dark"
              compact
            />
          ) : (
            <div className="relative flex items-end pt-1 pb-1">
              {desktop && (
                <div className="relative z-10 w-[86%]">
                  <LaptopMockup tone="dark">
                    <div className="relative aspect-[16/10] w-full bg-[#080808]">
                      <Image
                        src={desktop.src}
                        alt={desktop.alt}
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
                  <PhoneMockup tone="dark">
                    <div className="relative aspect-[390/760] w-full bg-[#0A0A0A]">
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
          )}

          {/* Title & concise copy */}
          <div className="space-y-1.5">
            <h3 className="font-display text-[24px] font-extrabold tracking-[-0.025em] leading-[1.12] text-[#FFFFFF]">
              {project.name}
            </h3>
            <p className="text-[14px] leading-[1.48] text-[#D4CFC5]">
              A premium digital presence built around private advisory and
              consultation bookings.
            </p>
          </div>

          {/* Capability tags */}
          <div className="flex flex-wrap gap-1.5">
            {["Website redesign", "Personal brand", "Bookings"].map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-[#2D2A24] bg-[#141414] px-2.5 py-0.5 text-[11px] font-medium text-[#D4CFC5]"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Single primary action */}
          <div className="border-t border-[#24221D] pt-2.5">
            <Link
              href={`/work/${project.slug}`}
              className="flex w-full items-center justify-between text-[14px] font-semibold text-[#D4AF6A] hover:text-[#E6C785] transition-colors min-h-[44px]"
            >
              <span>Explore Asim Swati</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </article>

      {/* Desktop Showcase (>= lg, unchanged) */}
      <article className="hidden lg:block group/asim relative overflow-hidden rounded-[28px] bg-[#0A0A0A] text-[#FFFFFF] p-6 sm:p-8 lg:p-12">
      {/* Subtle champagne gold ambient accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-[12%] h-72 w-72 rounded-full bg-[#D4AF6A]/10"
      />

      <div className="relative z-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
        {/* Copy & Controls (~30%) */}
        <div className="lg:col-span-4 space-y-6 order-2 lg:order-1">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="rounded-full bg-[#241E14] border border-[#D4AF6A]/35 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#E6C785]">
                Website Redesign
              </span>
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B8B2A6]">
                Dubai · Advisory
              </span>
            </div>

            <div className="flex items-center gap-4 pt-1">
              <h3 className="font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] text-[#FFFFFF]">
                {project.name}
              </h3>
              {project.media.brandLogo && (
                <Image
                  src={project.media.brandLogo.src}
                  alt=""
                  width={96}
                  height={28}
                  className="h-6 w-auto opacity-80"
                  aria-hidden="true"
                />
              )}
            </div>
          </div>

          <p className="text-base sm:text-[17px] leading-relaxed text-[#D4CFC5]">
            {project.summary}
          </p>

          {project.metrics && project.metrics.length > 0 && (
            <dl className="grid grid-cols-3 gap-4 border-y border-[#24221D] py-4">
              {project.metrics.map((metric) => (
                <div key={metric.label} className="space-y-0.5">
                  <dt className="text-[11px] font-medium text-[#B8B2A6]">
                    {metric.label}
                  </dt>
                  <dd className="font-display text-xl sm:text-2xl font-extrabold text-[#D4AF6A]">
                    {metric.value}
                  </dd>
                </div>
              ))}
            </dl>
          )}

          <div className="flex flex-wrap items-center gap-4 pt-1">
            <Link
              href={`/work/${project.slug}`}
              className="group/btn inline-flex items-center gap-2 rounded-full bg-[#D4AF6A] px-6 py-3 text-sm font-semibold text-[#0A0A0A] hover:bg-[#E6C785] transition-colors duration-200 min-h-[44px]"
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
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#D4CFC5] hover:text-[#D4AF6A] transition-colors duration-200"
              >
                <span>{project.liveDomainLabel}</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>

        {/* Dominant Visual Stage (~70%) with Interactive Before & After Switcher */}
        <div className="lg:col-span-8 order-1 lg:order-2 space-y-4">
          {project.beforeAfter && (
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div
                role="group"
                aria-label="Asim Swati showcase view"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#2D2A24] bg-[#141414] p-1"
              >
                <button
                  type="button"
                  onClick={() => setView("overview")}
                  aria-pressed={view === "overview"}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors duration-150 cursor-pointer min-h-[36px] ${
                    view === "overview"
                      ? "bg-[#D4AF6A] text-[#0A0A0A]"
                      : "text-[#D4CFC5] hover:text-[#FFFFFF]"
                  }`}
                >
                  <Monitor className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Showcase</span>
                </button>
                <button
                  type="button"
                  onClick={() => setView("compare")}
                  aria-pressed={view === "compare"}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors duration-150 cursor-pointer min-h-[36px] ${
                    view === "compare"
                      ? "bg-[#D4AF6A] text-[#0A0A0A]"
                      : "text-[#D4CFC5] hover:text-[#FFFFFF]"
                  }`}
                >
                  <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Before &amp; After</span>
                </button>
              </div>
            </div>
          )}

          {view === "compare" && project.beforeAfter ? (
            <BeforeAfterSlider
              beforeImage={project.beforeAfter.beforeImage}
              afterImage={project.beforeAfter.afterImage}
              beforeLabel={project.beforeAfter.beforeLabel}
              afterLabel={project.beforeAfter.afterLabel}
              caption={project.beforeAfter.caption}
              tone="dark"
            />
          ) : (
            <div className="relative pb-4 sm:pb-6">
              {consultation && (
                <div className="hidden md:block ml-auto w-[54%] -mb-14 mr-4 overflow-hidden rounded-xl border border-[#D4AF6A]/25 bg-[#141414] shadow-2xl transition-transform duration-500 ease-out group-hover/asim:-translate-y-1">
                  <div className="relative aspect-[1440/900] w-full">
                  <Image
                    src={consultation.src}
                    alt={consultation.alt}
                    fill
                    quality={95}
                    sizes="640px"
                    className="object-cover object-top"
                  />
                  </div>
                </div>
              )}

              {desktop && (
                <div className="relative z-10 w-[94%] sm:w-[90%]">
                  <LaptopMockup
                    tone="dark"
                    className="transition-transform duration-500 ease-out group-hover/asim:scale-[1.01]"
                  >
                    <div className="relative aspect-[16/10] w-full bg-[#080808]">
                      <Image
                        src={desktop.src}
                        alt={desktop.alt}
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
                <div className="relative z-20 -mt-20 sm:-mt-32 ml-auto mr-1 sm:mr-2 w-[31%] min-w-[118px] max-w-[160px]">
                  <PhoneMockup
                    tone="dark"
                    className="transition-transform duration-500 ease-out group-hover/asim:-translate-y-1"
                  >
                    <div className="relative aspect-[390/800] w-full bg-[#0A0A0A]">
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
          )}
        </div>
      </div>
      </article>
    </>
  );
}
