import React from "react";
import Image from "next/image";
import type { Project } from "@/data/projects";
import { LaptopMockup, PhoneMockup } from "@/components/ui/DeviceMockups";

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
  const isDark = project.theme.isDark;

  if (!desktop && mobile) {
    const secondScreen = project.media.secondaryScreens?.[0];
    return (
      <div
        className="group/stage relative overflow-hidden rounded-2xl px-6 py-6 sm:px-8 sm:py-7 flex items-center justify-center gap-4"
        style={{ backgroundColor: project.theme.surfaceBg }}
      >
        <div className="relative aspect-[430/932] w-[142px] sm:w-[162px] overflow-hidden rounded-2xl border border-white/15 shadow-xl transition-transform duration-500 ease-out group-hover/stage:-translate-y-1">
          <Image
            src={mobile.src}
            alt={mobile.alt}
            fill
            priority={priority}
            quality={95}
            sizes="240px"
            className="object-cover object-top"
          />
        </div>
        {secondScreen && (
          <div className="hidden sm:block relative aspect-[430/932] w-[142px] sm:w-[154px] translate-y-2 overflow-hidden rounded-2xl border border-white/15 shadow-xl transition-transform duration-500 ease-out group-hover/stage:translate-y-0">
            <Image
              src={secondScreen.src}
              alt={secondScreen.alt}
              fill
              quality={95}
              sizes="240px"
              className="object-cover object-top"
            />
          </div>
        )}
      </div>
    );
  }

  if (!desktop) {
    return null;
  }

  const showMobileInset = Boolean(mobile) && variant !== "card";

  return (
    <div
      className="group/stage relative overflow-hidden rounded-2xl p-4 sm:p-6"
      style={{ backgroundColor: project.theme.surfaceBg }}
    >
      <div className="relative">
        <LaptopMockup
          tone={isDark ? "dark" : "light"}
          className="transition-transform duration-500 ease-out group-hover/stage:scale-[1.01]"
        >
          <div className="relative aspect-[16/10] w-full overflow-hidden">
            <Image
              src={desktop.src}
              alt={desktop.alt}
              fill
              priority={priority}
              quality={95}
              sizes={
                variant === "card"
                  ? "(max-width: 768px) 100vw, 880px"
                  : "(max-width: 1024px) 100vw, 1080px"
              }
              className="object-cover object-top"
            />
          </div>
        </LaptopMockup>

        {showMobileInset && mobile && (
          <div className="hidden sm:block absolute -bottom-2 right-3 w-[23%] min-w-[110px] max-w-[155px]">
            <PhoneMockup tone={isDark ? "dark" : "light"}>
              <div className="relative aspect-[390/820] w-full">
                <Image
                  src={mobile.src}
                  alt={mobile.alt}
                  fill
                  quality={95}
                  sizes="240px"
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
