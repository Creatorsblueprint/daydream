import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";
import { LaptopMockup, PhoneMockup } from "@/components/ui/DeviceMockups";

export function BusyAvocadoShowcase({ project }: { project: Project }) {
  const heroBg = project.media.secondaryScreens?.[0];
  const storefront = project.media.heroDesktop;
  const cover = project.media.secondaryScreens?.[1];
  const mobile = project.media.heroMobile;

  return (
    <article className="group/avocado flex h-full flex-col justify-between overflow-hidden rounded-[28px] bg-[#E9F1E7] text-[#1A2419] p-6 sm:p-8">
      <div className="space-y-6">
        {/* Layered Sage Brand Visual Composition */}
        <div className="relative pb-4">
          {heroBg && (
            <div className="hidden sm:block ml-auto w-[64%] -mb-14 mr-2 overflow-hidden rounded-xl border border-[#8AB086]/40 bg-[#FFFFFF] shadow-lg transition-transform duration-500 ease-out group-hover/avocado:-translate-y-1">
              <div className="relative aspect-[1440/900] w-full">
                <Image
                  src={heroBg.src}
                  alt={heroBg.alt}
                  fill
                  quality={95}
                  sizes="(max-width: 1024px) 60vw, 560px"
                  className="object-cover object-top"
                />
              </div>
            </div>
          )}

          {storefront && (
            <div className="relative z-10 w-[94%]">
              <LaptopMockup className="transition-transform duration-500 ease-out group-hover/avocado:scale-[1.01]">
                <div className="relative aspect-[16/10] w-full bg-[#8AB086]">
                  <Image
                    src={storefront.src}
                    alt={storefront.alt}
                    fill
                    quality={95}
                    sizes="(max-width: 1024px) 100vw, 760px"
                    className="object-cover object-top"
                  />
                </div>
              </LaptopMockup>
            </div>
          )}

          <div className="relative z-20 -mt-14 sm:-mt-22 ml-auto flex items-end justify-end gap-2.5 pr-1">
            {cover && (
              <div className="w-[92px] sm:w-[106px] overflow-hidden rounded-xl border-2 border-[#FFFFFF] bg-[#FFFFFF] shadow-xl -rotate-2 transition-transform duration-500 ease-out group-hover/avocado:-rotate-1">
                <div className="relative aspect-[884/1250] w-full">
                  <Image
                    src={cover.src}
                    alt={cover.alt}
                    fill
                    quality={95}
                    sizes="180px"
                    className="object-cover"
                  />
                </div>
              </div>
            )}

            {mobile && (
              <div className="w-[33%] min-w-[100px] max-w-[128px]">
                <PhoneMockup className="transition-transform duration-500 ease-out group-hover/avocado:-translate-y-1">
                  <div className="relative aspect-[390/760] w-full bg-[#FFFFFF]">
                    <Image
                      src={mobile.src}
                      alt={mobile.alt}
                      fill
                      quality={95}
                      sizes="220px"
                      className="object-cover object-top"
                    />
                  </div>
                </PhoneMockup>
              </div>
            )}
          </div>
        </div>

        {/* Project Copy */}
        <div className="space-y-3">
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.15em] text-[#40513E]">
            {project.category}
          </span>

          {project.media.brandLogo ? (
            <div className="flex items-center gap-3">
              <Image
                src={project.media.brandLogo.src}
                alt={project.media.brandLogo.alt}
                width={156}
                height={34}
                className="h-7 w-auto"
              />
              <h3 className="sr-only">{project.name}</h3>
            </div>
          ) : (
            <h3 className="font-display text-2xl sm:text-3xl font-extrabold tracking-[-0.025em] text-[#1A2419]">
              {project.name}
            </h3>
          )}

          <p className="text-[15px] leading-relaxed text-[#2C3B2A]">
            {project.summary}
          </p>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#C5D8C2] pt-5">
        <Link
          href={`/work/${project.slug}`}
          className="group/btn inline-flex items-center gap-1.5 text-sm font-semibold text-[#1A2419] hover:text-[#40513E] transition-colors duration-200"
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
            className="inline-flex items-center gap-1 text-sm font-semibold text-[#40513E] hover:text-[#1A2419] transition-colors duration-200"
          >
            <span>{project.liveDomainLabel}</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        )}
      </div>
    </article>
  );
}
