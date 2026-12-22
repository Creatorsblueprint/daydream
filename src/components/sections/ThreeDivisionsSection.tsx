import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { divisions } from "@/config/divisions";
import { siteConfig } from "@/config/site";
import { Reveal } from "@/components/interactive/Reveal";

const DIVISION_SIGNALS = {
  studio: ["Branded Websites", "Custom Software", "AI & Automations", "Mobile Apps"],
  technologies: ["CB Studio SaaS", "Creati AI", "Product Studio (Beta)", "Goals (In Dev)"],
  labs: ["Human-Computer Interaction", "Neural Computing", "Autonomous Systems"],
} as const;

export function ThreeDivisionsSection() {
  return (
    <section
      id="divisions"
      data-track-section="three_divisions"
      data-track-label="Three Divisions"
      aria-labelledby="divisions-heading"
      className="scroll-mt-16 border-t border-[#E2D5C4] bg-[#FAF6F0] py-12 sm:py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10 space-y-10 lg:space-y-14">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-2.5 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#635F59]">
              Architecture
            </p>
            <h2
              id="divisions-heading"
              className="font-display text-[30px] sm:text-4xl lg:text-5xl font-extrabold tracking-[-0.03em] leading-[1.06] text-[#111111]"
            >
              Three divisions. One vision.
            </h2>
          </div>
          <p className="max-w-md text-[15px] leading-relaxed text-[#3A3835]">
            {siteConfig.divisionMotto}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3 lg:gap-7">
          {divisions.map((div, idx) => {
            const isTech = div.id === "technologies";
            const isLabs = div.id === "labs";
            const isDark = Boolean(div.isDarkTheme);
            const cardStyle = isTech
              ? {
                  backgroundColor: "#070A12",
                  backgroundImage:
                    "radial-gradient(120% 90% at 88% 0%, rgba(29, 78, 216, 0.28) 0%, rgba(29, 78, 216, 0.11) 34%, rgba(7, 10, 18, 0.02) 64%, rgba(7, 10, 18, 0) 100%)",
                }
              : isLabs
                ? {
                    backgroundColor: "#07080E",
                    backgroundImage:
                      "radial-gradient(120% 90% at 88% 0%, rgba(124, 92, 250, 0.22) 0%, rgba(124, 92, 250, 0.08) 34%, rgba(7, 8, 14, 0.02) 64%, rgba(7, 8, 14, 0) 100%)",
                  }
                : undefined;

            const darkAccentText = isLabs ? "#C4B5FD" : "#34D399";
            const barColor = div.accent;

            return (
              <Reveal
                key={div.id}
                delayMs={idx * 70}
                style={cardStyle}
                className={`group flex flex-col justify-between rounded-[24px] p-7 sm:p-8 border transition-colors duration-300 ${
                  isTech
                    ? "text-white border-[#1E3A8A]/45 hover:border-[#3B82F6]/70"
                    : isLabs
                      ? "text-white border-white/10 hover:border-[#7C5CFA]/60"
                      : "bg-[#FFFFFF] text-[#111111] border-[#E2D5C4] hover:border-[#064EF5]/40"
                }`}
              >
                <div className="space-y-5">
                  <div className="flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="h-[2px] w-6 shrink-0"
                      style={{ backgroundColor: barColor }}
                    />
                    <span
                      className="text-[11px] font-bold uppercase tracking-[0.18em]"
                      style={{
                        color: isDark ? darkAccentText : div.accent,
                      }}
                    >
                      0{idx + 1} / {div.shortName}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-display text-2xl sm:text-[26px] font-extrabold tracking-[-0.025em]">
                      {div.name}
                    </h3>
                    <p
                      className="text-sm font-semibold"
                      style={{
                        color: isDark ? darkAccentText : div.accent,
                      }}
                    >
                      {div.tagline}
                    </p>
                    <p
                      className={`text-[15px] leading-relaxed pt-1 ${
                        isDark ? "text-white/75" : "text-[#3A3835]"
                      }`}
                    >
                      {div.description}
                    </p>
                  </div>

                  <p
                    className={`text-[12px] font-medium leading-relaxed pt-1 ${
                      isDark ? "text-white/55" : "text-[#635F59]"
                    }`}
                  >
                    {DIVISION_SIGNALS[div.id].join(" · ")}
                  </p>
                </div>

                <div
                  className={`mt-8 border-t pt-5 flex items-center justify-between ${
                    isDark ? "border-white/10" : "border-[#E2D5C4]"
                  }`}
                >
                  <Link
                    href={div.href}
                    className="inline-flex items-center gap-2 text-[14.5px] font-semibold transition-colors"
                    style={{
                      color: isDark ? "#FFFFFF" : "#111111",
                    }}
                  >
                    <span>{div.ctaLabel}</span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                      style={{ color: barColor }}
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
