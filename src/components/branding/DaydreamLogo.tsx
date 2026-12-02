import React from "react";

interface DoubleDMarkProps {
  className?: string;
  strokeColor?: string;
  size?: number;
}

export function DoubleDMark({
  className = "",
  strokeColor = "currentColor",
  size = 36,
}: DoubleDMarkProps) {
  const height = Math.round((size * 64) / 88);
  return (
    <svg
      width={size}
      height={height}
      viewBox="0 0 88 64"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M 45 53 L 28 53 C 16 53 11 46.5 11 39 C 11 31.5 16 25 28 25 C 39 25 46.5 27.5 49 32.5"
        stroke={strokeColor}
        strokeWidth="8.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M 43 11 L 60 11 C 72 11 77 17.5 77 25 C 77 32.5 72 39 60 39 L 39 39"
        stroke={strokeColor}
        strokeWidth="8.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

interface DaydreamLogoProps {
  variant?: "primary" | "endorsed" | "mark";
  tone?: "dark" | "light";
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function DaydreamLogo({
  variant = "primary",
  tone = "dark",
  size = "md",
  className = "",
}: DaydreamLogoProps) {
  const colorClass = tone === "light" ? "text-[#F7F1E7]" : "text-[#111111]";
  const subColorClass =
    tone === "light" ? "text-[#B8B0A6]" : "text-[#3A3835]";

  const markSize = size === "sm" ? 28 : size === "lg" ? 44 : 34;
  const wordmarkSize =
    size === "sm"
      ? "text-[20px]"
      : size === "lg"
        ? "text-[30px]"
        : "text-[24px]";

  if (variant === "mark") {
    return (
      <span className={`inline-flex items-center ${colorClass} ${className}`}>
        <DoubleDMark size={markSize} />
        <span className="sr-only">Daydream</span>
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center gap-2.5 select-none ${colorClass} ${className}`}
    >
      <DoubleDMark size={markSize} className="shrink-0" />
      <span className="flex flex-col leading-none">
        <span
          className={`font-display font-extrabold tracking-[-0.035em] lowercase ${wordmarkSize}`}
        >
          daydream<span className="text-[#064EF5]">.</span>
        </span>
        {variant === "endorsed" && (
          <span
            className={`mt-1 text-[9.5px] font-semibold uppercase tracking-[0.28em] ${subColorClass}`}
          >
            BY CREATORSBLUEPRINT
          </span>
        )}
      </span>
    </span>
  );
}
