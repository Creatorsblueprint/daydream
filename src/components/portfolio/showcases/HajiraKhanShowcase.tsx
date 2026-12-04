import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";
import { LaptopMockup, PhoneMockup } from "@/components/ui/DeviceMockups";

export function HajiraKhanShowcase({ project }: { project: Project }) {
  const desktop = project.media.heroDesktop;
  const playlist = project.media.secondaryScreens?.[0];
  const mobile = project.media.heroMobile;

  return (
    <>
      {/* Dedicated Compact Mobile Card (< lg) */}
      <article className="lg:hidden overflow-hidden rounded-[24px] bg-[#FFF2FA] text-[#491636] p-4 sm:p-5">
        <div className="space-y-3.5">
          <div className="flex items-center justify-between gap-2 text-[11px] font-bold uppercase tracking-[0.16em]">
            <span className="text-[#8C1D63]">Hajira Khan</span>
            <span className="text-[#7E3B65]">04 / Creator</span>
          </div>

          <div className="relative flex items-end pt-1 pb-1">
            {desktop && (
              <div className="relative z-10 w-[86%]">
                <LaptopMockup>
                  <div className="relative aspect-[16/10] w-full bg-[#FFFFFF]">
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
                <PhoneMockup>
                  <div className="relative aspect-[390/760] w-full bg-[#FFFFFF]">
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
            <h3 className="font-display text-[24px] font-extrabold tracking-[-0.025em] leading-[1.12] text-[#491636]">
              {project.name}
            </h3>
            <p className="text-[14px] leading-[1.48] text-[#5C2748]">
              A personalised website connecting a creator&apos;s content, brand
              collaborations and digital business.
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {["Creator platform", "Digital commerce"].map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-[#F3D2F7] bg-[#FFFFFF] px-2.5 py-0.5 text-[11px] font-medium text-[#7E3B65]"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="border-t border-[#F3D2F7] pt-2.5">
            <Link
              href={`/work/${project.slug}`}
              className="flex w-full items-center justify-between text-[14px] font-semibold text-[#491636] hover:text-[#B52B82] transition-colors min-h-[44px]"
            >
              <span>Explore Hajira Khan</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </article>

      {/* Desktop Showcase (>= lg, unchanged) */}
      <article className="hidden lg:flex group/hajira h-full flex-col justify-between overflow-hidden rounded-[28px] bg-[#FFF2FA] text-[#491636] p-6 sm:p-8">
      <div className="space-y-6">
        {/* Dominant Layered Sakura Visual Stage */}
        <div className="relative pb-4">
          {playlist && (
            <div className="hidden sm:block ml-auto w-[58%] -mb-14 mr-3 overflow-hidden rounded-xl border border-[#F3D2F7] bg-[#FFFFFF] shadow-lg transition-transform duration-500 ease-out group-hover/hajira:-translate-y-1">
              <div className="relative aspect-[1440/900] w-full">
                <Image
                  src={playlist.src}
                  alt={playlist.alt}
                  fill
                  quality={95}
                  sizes="(max-width: 1024px) 60vw, 640px"
                  className="object-cover object-top"
                />
              </div>
            </div>
          )}

          {desktop && (
            <div className="relative z-10 w-[94%]">
              <LaptopMockup className="transition-transform duration-500 ease-out group-hover/hajira:scale-[1.01]">
                <div className="relative aspect-[16/10] w-full bg-[#FFFFFF]">
                  <Image
                    src={desktop.src}
                    alt={desktop.alt}
                    fill
                    quality={95}
                    sizes="(max-width: 1024px) 100vw, 960px"
                    className="object-cover object-top"
                  />
                </div>
              </LaptopMockup>
            </div>
          )}

          {mobile && (
            <div className="relative z-20 -mt-18 sm:-mt-26 ml-auto mr-1 w-[30%] min-w-[108px] max-w-[140px]">
              <PhoneMockup className="transition-transform duration-500 ease-out group-hover/hajira:-translate-y-1">
                <div className="relative aspect-[390/780] w-full bg-[#FFFFFF]">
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

        {/* Project Copy & Metrics */}
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-semibold uppercase tracking-[0.15em] text-[#7E3B65]">
              {project.category}
            </span>
            {project.metrics && (
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#8C1D63]">
                {project.metrics.map((m) => (
                  <span
                    key={m.label}
                    className="rounded-full bg-[#FFFFFF] border border-[#F3D2F7] px-2.5 py-0.5"
                  >
                    {m.value} {m.label.toLowerCase()}
                  </span>
                ))}
              </div>
            )}
          </div>

          <h3 className="font-display text-2xl sm:text-3xl font-extrabold tracking-[-0.025em] text-[#491636]">
            {project.name}
          </h3>

          <p className="text-[15px] leading-relaxed text-[#5C2748]">
            {project.summary}
          </p>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#F3D2F7] pt-5">
        <Link
          href={`/work/${project.slug}`}
          className="group/btn inline-flex items-center gap-1.5 text-sm font-semibold text-[#491636] hover:text-[#B52B82] transition-colors duration-200"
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
            className="inline-flex items-center gap-1 text-sm font-semibold text-[#7E3B65] hover:text-[#491636] transition-colors duration-200"
          >
            <span>{project.liveDomainLabel}</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        )}
      </div>
      </article>
    </>
  );
}
