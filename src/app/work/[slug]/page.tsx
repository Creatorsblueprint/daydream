import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Info } from "lucide-react";
import {
  getNextProject,
  getProjectBySlug,
  getPublishedProjects,
} from "@/data/projects";
import { ProjectVisualStage } from "@/components/portfolio/ProjectVisualStage";
import { DesktopMobileShowcase } from "@/components/interactive/DesktopMobileShowcase";
import { BeforeAfterSlider } from "@/components/interactive/BeforeAfterSlider";
import { FinalCta } from "@/components/sections/FinalCta";

export function generateStaticParams() {
  return getPublishedProjects().map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return { title: "Project not found" };
  }

  return {
    title: `${project.name} — Case Study`,
    description: project.summary,
    openGraph: {
      title: `${project.name} | Daydream by CreatorsBlueprint`,
      description: project.summary,
    },
  };
}

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const nextProject = getNextProject(project.slug);

  return (
    <>
      <article className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10 pt-8 pb-16 lg:pt-12 lg:pb-20 space-y-12 lg:space-y-16">
        {/* Back link & header */}
        <div className="space-y-6">
          <Link
            href="/work"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#635F59] hover:text-[#111111] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>All projects</span>
          </Link>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8 space-y-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E2D5C4] bg-[#FFFFFF] px-3 py-1 text-xs font-semibold text-[#111111]">
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      project.status === "live"
                        ? "bg-[#064EF5]"
                        : "bg-[#635F59]"
                    }`}
                  />
                  {project.statusLabel}
                </span>
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#635F59]">
                  {project.category}
                </span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-[-0.035em] leading-[1.03] text-[#111111]">
                {project.name}
              </h1>

              <p className="max-w-2xl text-base sm:text-xl leading-relaxed text-[#3A3835]">
                {project.summary}
              </p>
            </div>

            <div className="lg:col-span-4 flex lg:justify-end">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#111111] px-6 py-3.5 text-sm font-semibold text-[#FFFFFF] hover:bg-[#064EF5] transition-colors min-h-[48px]"
                >
                  <span>Visit {project.liveDomainLabel ?? "live website"}</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Hero Visual Showcase */}
        <section aria-label={`${project.name} primary showcase`}>
          {project.media.heroDesktop ? (
            <DesktopMobileShowcase
              projectName={project.name}
              desktopImage={project.media.heroDesktop}
              mobileImage={project.media.heroMobile}
              domainLabel={project.liveDomainLabel}
            />
          ) : (
            <ProjectVisualStage project={project} variant="hero" priority />
          )}
        </section>

        {/* Purpose · Design · Engineering */}
        <section
          aria-labelledby="pillars-heading"
          className="grid grid-cols-1 gap-6 md:grid-cols-3 border-y border-[#E2D5C4] py-10"
        >
          <h2 id="pillars-heading" className="sr-only">
            Project Approach
          </h2>
          <div className="space-y-2">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#064EF5]">
              Purpose
            </p>
            <h3 className="font-display text-lg font-bold text-[#111111]">
              What problem it solves
            </h3>
            <p className="text-[15px] leading-relaxed text-[#3A3835]">
              {project.pillars.purpose}
            </p>
          </div>
          <div className="space-y-2">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#064EF5]">
              Design
            </p>
            <h3 className="font-display text-lg font-bold text-[#111111]">
              How it looks and feels
            </h3>
            <p className="text-[15px] leading-relaxed text-[#3A3835]">
              {project.pillars.design}
            </p>
          </div>
          <div className="space-y-2">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#064EF5]">
              Engineering
            </p>
            <h3 className="font-display text-lg font-bold text-[#111111]">
              How the product works
            </h3>
            <p className="text-[15px] leading-relaxed text-[#3A3835]">
              {project.pillars.engineering}
            </p>
          </div>
        </section>

        {/* Genuine Before / After Comparison (only when verified assets exist) */}
        {project.beforeAfter && (
          <section aria-labelledby="comparison-heading" className="space-y-5">
            <div className="space-y-1.5">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#064EF5]">
                Transformation
              </p>
              <h2
                id="comparison-heading"
                className="font-display text-2xl sm:text-3xl font-extrabold tracking-[-0.02em] text-[#111111]"
              >
                Before & After
              </h2>
            </div>
            <BeforeAfterSlider
              beforeImage={project.beforeAfter.beforeImage}
              afterImage={project.beforeAfter.afterImage}
              beforeLabel={project.beforeAfter.beforeLabel}
              afterLabel={project.beforeAfter.afterLabel}
              caption={project.beforeAfter.caption}
            />
          </section>
        )}

        {/* Additional Gallery Captures */}
        {project.media.gallery && project.media.gallery.length > 0 && (
          <section aria-labelledby="gallery-heading" className="space-y-5">
            <h2
              id="gallery-heading"
              className="font-display text-2xl font-bold tracking-[-0.02em] text-[#111111]"
            >
              Additional screen captures
            </h2>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {project.media.gallery.map((item) => (
                <figure
                  key={item.src}
                  className="overflow-hidden rounded-2xl border border-[#E2D5C4] bg-[#FFFFFF] p-4 space-y-3"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#E2D5C4] bg-[#FAF6F0]">
                    <Image
                      src={item.src}
                      alt={item.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 600px"
                      className="object-cover object-top"
                    />
                  </div>
                  <figcaption className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#635F59]">
                    <span>{item.caption}</span>
                    <span className="font-semibold text-[#111111]">
                      {item.viewport}
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>
        )}

        {/* Deliverables & Verified Facts */}
        <section className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6 rounded-2xl border border-[#E2D5C4] bg-[#FFFFFF] p-6 sm:p-8 space-y-4">
            <h2 className="font-display text-xl font-bold text-[#111111]">
              What was built
            </h2>
            <ul className="space-y-3">
              {project.deliverables.map((item, idx) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-[15px] text-[#3A3835]"
                >
                  <span className="mt-0.5 text-xs font-bold text-[#064EF5]">
                    0{idx + 1}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6 rounded-2xl border border-[#E2D5C4] bg-[#FAF6F0] p-6 sm:p-8 space-y-4">
            <h2 className="font-display text-xl font-bold text-[#111111]">
              Verified scope & audit notes
            </h2>
            <ul className="space-y-3">
              {project.verifiedFacts.map((fact) => (
                <li
                  key={fact}
                  className="flex items-start gap-2.5 text-[15px] text-[#3A3835]"
                >
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#111111]" />
                  <span>{fact}</span>
                </li>
              ))}
            </ul>

            {project.assetAuditNote && (
              <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-[#E2D5C4] bg-[#FFFFFF] p-4 text-xs leading-relaxed text-[#635F59]">
                <Info className="w-4 h-4 shrink-0 text-[#064EF5] mt-0.5" aria-hidden="true" />
                <span>{project.assetAuditNote}</span>
              </div>
            )}
          </div>
        </section>

        {/* Next Project Strip */}
        <section
          aria-label="Next project"
          className="rounded-2xl border border-[#E2D5C4] bg-[#FFFFFF] p-6 sm:p-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="space-y-1">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#635F59]">
              Next project
            </p>
            <p className="font-display text-2xl font-bold text-[#111111]">
              {nextProject.name}
            </p>
            <p className="text-sm text-[#3A3835]">{nextProject.category}</p>
          </div>
          <Link
            href={`/work/${nextProject.slug}`}
            className="inline-flex items-center gap-2 rounded-full bg-[#111111] px-6 py-3 text-sm font-semibold text-[#FFFFFF] hover:bg-[#064EF5] transition-colors self-start sm:self-auto min-h-[44px]"
          >
            <span>Open case study</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </section>
      </article>

      <FinalCta />
    </>
  );
}
