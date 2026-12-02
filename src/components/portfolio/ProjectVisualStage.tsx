import React from "react";
import Image from "next/image";
import type { Project } from "@/data/projects";
import { ServiceIcon } from "@/components/branding/ServiceIcons";

interface ProjectVisualStageProps {
  project: Project;
  priority?: boolean;
  variant?: "featured" | "card" | "hero";
}

export function ProjectVisualStage({
  project,
  priority = false,
  variant = "card",
}: ProjectVisualStageProps) {
  const desktop = project.media.heroDesktop;
  const mobile = project.media.heroMobile;
  const placeholder = project.media.placeholderSpec;

  if (desktop) {
    const showMobileInset = Boolean(mobile) && variant !== "card";

    return (
      <div className="relative overflow-hidden rounded-2xl border border-[#E2D5C4] bg-[#FAF6F0] p-4 sm:p-5 lg:p-6">
        <div className="relative">
          {/* Desktop browser frame */}
          <div className="overflow-hidden rounded-xl border border-[#E2D5C4] bg-[#FFFFFF]">
            <div className="flex items-center justify-between border-b border-[#E2D5C4] bg-[#FAF6F0] px-3.5 py-2">
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-[#111111]/25" />
                <span className="h-2 w-2 rounded-full bg-[#111111]/25" />
                <span className="h-2 w-2 rounded-full bg-[#064EF5]" />
              </div>
              {project.liveDomainLabel && (
                <span className="text-[11px] font-medium tracking-wide text-[#635F59]">
                  {project.liveDomainLabel}
                </span>
              )}
            </div>
            <div className="relative aspect-[1440/1000] w-full bg-[#FFFFFF]">
              <Image
                src={desktop.src}
                alt={desktop.alt}
                fill
                priority={priority}
                sizes={
                  variant === "card"
                    ? "(max-width: 768px) 100vw, 600px"
                    : "(max-width: 1024px) 100vw, 760px"
                }
                className="object-cover object-top"
              />
            </div>
          </div>

          {/* Floating mobile frame for lead/hero showcases */}
          {showMobileInset && mobile && (
            <div className="hidden sm:block absolute -bottom-2 right-3 w-[24%] min-w-[116px] max-w-[165px] overflow-hidden rounded-[18px] border-2 border-[#111111] bg-[#FFFFFF] p-1 shadow-lg">
              <div className="mx-auto mb-1 h-1 w-7 rounded-full bg-[#111111]/20" />
              <div className="relative aspect-[390/844] w-full overflow-hidden rounded-[12px] border border-[#E2D5C4]">
                <Image
                  src={mobile.src}
                  alt={mobile.alt}
                  fill
                  sizes="170px"
                  className="object-cover object-top"
                />
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  // Honest architectural blueprint placeholder for Beta / In-Audit / Pending-Approval projects
  const isMobileBlueprint = placeholder?.device === "mobile";
  const iconKey =
    project.slug === "creati-ai"
      ? "ai"
      : project.slug === "curiousme"
        ? "apps"
        : "websites";

  return (
    <div className="relative overflow-hidden rounded-2xl border border-[#E2D5C4] bg-[#FAF6F0] p-5 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2D5C4] pb-4">
        <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#635F59]">
          {placeholder?.label ?? "Asset Slot"}
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#111111]/15 bg-[#FFFFFF] px-2.5 py-0.5 text-[11px] font-semibold text-[#111111]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#064EF5]" />
          {project.statusLabel}
        </span>
      </div>

      <div
        className={`mt-5 grid gap-5 ${
          isMobileBlueprint ? "sm:grid-cols-12 items-center" : "grid-cols-1"
        }`}
      >
        <div
          className={`${
            isMobileBlueprint ? "sm:col-span-7" : ""
          } rounded-xl border border-[#E2D5C4] bg-[#FFFFFF] p-5`}
        >
          <div className="flex items-start gap-4">
            <ServiceIcon name={iconKey} className="w-14 h-14 shrink-0" />
            <div className="space-y-1.5">
              <p className="font-display text-base font-bold text-[#111111]">
                {project.name} — Architecture Preview
              </p>
              <p className="text-xs leading-relaxed text-[#635F59]">
                {placeholder?.note}
              </p>
            </div>
          </div>

          {placeholder?.modules && (
            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {placeholder.modules.map((mod, idx) => (
                <div
                  key={mod}
                  className="flex items-center gap-2.5 rounded-lg border border-[#E2D5C4] bg-[#FAF6F0] px-3 py-2.5"
                >
                  <span className="text-[11px] font-bold text-[#064EF5]">
                    0{idx + 1}
                  </span>
                  <span className="text-xs font-medium text-[#111111]">
                    {mod}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {isMobileBlueprint && (
          <div className="sm:col-span-5 flex justify-center">
            <div className="w-[180px] rounded-[24px] border-2 border-[#111111] bg-[#FFFFFF] p-3">
              <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-[#111111]/20" />
              <div className="space-y-2.5">
                <div className="h-24 rounded-xl border border-[#E2D5C4] bg-[#EFE5D8]/60 flex items-center justify-center">
                  <svg viewBox="0 0 48 64" className="w-10 h-12" fill="none" aria-hidden="true">
                    <circle cx="24" cy="12" r="6" stroke="#111111" strokeWidth="2" fill="#FFFFFF" />
                    <path d="M14 28C14 23.5817 17.5817 20 22 20H26C30.4183 20 34 23.5817 34 28V42H14V28Z" stroke="#111111" strokeWidth="2" fill="#FFFFFF" />
                    <circle cx="24" cy="30" r="4" fill="#064EF5" />
                    <path d="M18 42V58M30 42V58" stroke="#111111" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </div>
                <div className="h-3 w-4/5 rounded bg-[#111111]/15" />
                <div className="h-2.5 w-3/5 rounded bg-[#E2D5C4]" />
                <div className="grid grid-cols-2 gap-1.5 pt-1">
                  <div className="h-8 rounded-lg bg-[#064EF5]/15 border border-[#064EF5]/30" />
                  <div className="h-8 rounded-lg bg-[#FAF6F0] border border-[#E2D5C4]" />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
