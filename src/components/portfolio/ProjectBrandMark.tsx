import React from "react";
import Image from "next/image";
import { CreatiCharacter } from "@/components/branding/CreatiCharacter";

interface ProjectBrandMarkProps {
  slug: string;
  compact?: boolean;
  tone?: "light" | "dark";
}

/**
 * Renders each project's real brand mark with clean legibility on either
 * light cream/white cards (`tone="dark"` ink) or obsidian surfaces (`tone="light"`).
 */
export function ProjectBrandMark({
  slug,
  compact = false,
  tone = "dark",
}: ProjectBrandMarkProps) {
  const isLightInk = tone === "light";
  const heightCls = compact ? "h-5 sm:h-6" : "h-6 sm:h-7";

  switch (slug) {
    case "cb-studio":
      return (
        <Image
          src={
            isLightInk
              ? "/projects/cb-studio/cb-studio-logo-white.svg"
              : "/projects/cb-studio/cb-studio-logo-black.svg"
          }
          alt="CB Studio"
          width={148}
          height={34}
          className={`${heightCls} w-auto object-contain`}
        />
      );
    case "creati-ai":
      return (
        <span className="inline-flex items-center gap-2.5">
          <span
            className={`inline-flex items-center justify-center rounded-xl border ${
              isLightInk
                ? "bg-white/10 border-white/15"
                : "bg-[#EEF2FF] border-[#C7D2FE]"
            } ${compact ? "h-7 w-7" : "h-8 w-8"}`}
          >
            <CreatiCharacter state="creating" size={compact ? 22 : 26} />
          </span>
          <span
            className={`font-display font-extrabold tracking-[-0.025em] ${
              isLightInk ? "text-white" : "text-[#111111]"
            } ${compact ? "text-sm" : "text-[17px]"}`}
          >
            Creati AI
          </span>
        </span>
      );
    case "curiousme":
      return (
        <span className="inline-flex items-center gap-2">
          <Image
            src="/projects/curiousme/curious-icon-blue.svg"
            alt=""
            width={28}
            height={28}
            className={`${compact ? "h-5 w-5" : "h-6 w-6"} object-contain`}
          />
          <Image
            src="/projects/curiousme/curious-wordmark-white.svg"
            alt="CuriousMe"
            width={126}
            height={26}
            className={`${compact ? "h-4" : "h-5"} w-auto object-contain ${
              isLightInk ? "" : "brightness-0 opacity-95"
            }`}
          />
        </span>
      );
    case "vlegal":
      return (
        <Image
          src="/projects/vlegal/vlegal-logo.png"
          alt="VLegal"
          width={128}
          height={42}
          className={`${compact ? "h-5 sm:h-6" : "h-7"} w-auto object-contain ${
            isLightInk ? "" : "brightness-0 opacity-90"
          }`}
        />
      );
    case "adam-global":
      return (
        <Image
          src="/projects/adam-global/adam-global-logo-white.svg"
          alt="ADAM Global"
          width={146}
          height={34}
          className={`${heightCls} w-auto object-contain ${
            isLightInk ? "" : "brightness-0 opacity-90"
          }`}
        />
      );
    case "asim-swati":
      return (
        <Image
          src="/projects/asim-swati/asim-signature.svg"
          alt="Asim Swati"
          width={150}
          height={38}
          className={`${heightCls} w-auto object-contain ${
            isLightInk ? "opacity-95" : "brightness-0 opacity-90"
          }`}
        />
      );
    case "dr-anuraag":
      return (
        <Image
          src="/projects/dr-anuraag/dr-anuraag-logo-white.png"
          alt="Dr. Anuraag Guglaani"
          width={142}
          height={44}
          className={`${compact ? "h-5 sm:h-6" : "h-7"} w-auto object-contain ${
            isLightInk ? "" : "brightness-0 opacity-90"
          }`}
        />
      );
    case "busy-avocado":
      return (
        <Image
          src="/projects/busy-avocado/busyavocado-logo.svg"
          alt="Busy Avocado"
          width={154}
          height={34}
          className={`${compact ? "h-5" : "h-6"} w-auto object-contain ${
            isLightInk ? "brightness-0 invert opacity-95" : "opacity-95"
          }`}
        />
      );
    case "padel-masters-league":
      return (
        <span
          className={`font-display font-extrabold uppercase tracking-[0.18em] ${
            isLightInk ? "text-white/95" : "text-[#111111]"
          } ${compact ? "text-[11px]" : "text-[12px] sm:text-[13px]"}`}
        >
          Padel Masters League
        </span>
      );
    default:
      return null;
  }
}
