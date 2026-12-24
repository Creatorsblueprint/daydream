import React from "react";
import Image from "next/image";
import { CreatiCharacter } from "@/components/branding/CreatiCharacter";

interface ProjectBrandMarkProps {
  slug: string;
  compact?: boolean;
}

export function ProjectBrandMark({ slug, compact = false }: ProjectBrandMarkProps) {
  const heightCls = compact ? "h-5 sm:h-6" : "h-7 sm:h-8";

  switch (slug) {
    case "cb-studio":
      return (
        <Image
          src="/projects/cb-studio/cb-studio-logo-white.svg"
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
            className={`inline-flex items-center justify-center rounded-xl bg-white/10 border border-white/15 backdrop-blur-md ${
              compact ? "h-7 w-7" : "h-9 w-9"
            }`}
          >
            <CreatiCharacter state="creating" size={compact ? 22 : 30} />
          </span>
          <span
            className={`font-display font-extrabold tracking-[-0.025em] text-white ${
              compact ? "text-sm" : "text-lg"
            }`}
          >
            Creati AI
          </span>
        </span>
      );
    case "curiousme":
      return (
        <span className="inline-flex items-center gap-2.5">
          <Image
            src="/projects/curiousme/curious-icon-blue.svg"
            alt=""
            width={28}
            height={28}
            className={`${compact ? "h-5 w-5" : "h-7 w-7"} object-contain`}
          />
          <Image
            src="/projects/curiousme/curious-wordmark-white.svg"
            alt="CuriousMe"
            width={126}
            height={26}
            className={`${compact ? "h-4" : "h-5 sm:h-6"} w-auto object-contain`}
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
          className={`${compact ? "h-6" : "h-8 sm:h-9"} w-auto object-contain`}
        />
      );
    case "adam-global":
      return (
        <Image
          src="/projects/adam-global/adam-global-logo-white.svg"
          alt="ADAM Global"
          width={146}
          height={34}
          className={`${heightCls} w-auto object-contain`}
        />
      );
    case "asim-swati":
      return (
        <Image
          src="/projects/asim-swati/asim-signature.svg"
          alt="Asim Swati"
          width={150}
          height={38}
          className={`${heightCls} w-auto object-contain brightness-0 invert opacity-95`}
        />
      );
    case "dr-anuraag":
      return (
        <Image
          src="/projects/dr-anuraag/dr-anuraag-logo-white.png"
          alt="Dr. Anuraag Guglaani"
          width={142}
          height={44}
          className={`${compact ? "h-6" : "h-8 sm:h-9"} w-auto object-contain`}
        />
      );
    case "busy-avocado":
      return (
        <Image
          src="/projects/busy-avocado/busyavocado-logo.svg"
          alt="Busy Avocado"
          width={154}
          height={34}
          className={`${compact ? "h-5" : "h-6 sm:h-7"} w-auto object-contain brightness-0 invert opacity-95`}
        />
      );
    case "padel-masters-league":
      return (
        <span
          className={`font-display font-extrabold uppercase tracking-[0.2em] text-white/95 ${
            compact ? "text-[11px]" : "text-[12px] sm:text-[13px]"
          }`}
        >
          Padel Masters League
        </span>
      );
    default:
      return null;
  }
}
