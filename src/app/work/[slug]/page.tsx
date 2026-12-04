import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import {
  getNextProject,
  getProjectBySlug,
  getPublishedProjects,
} from "@/data/projects";
import { DesktopMobileShowcase } from "@/components/interactive/DesktopMobileShowcase";
import { BeforeAfterSlider } from "@/components/interactive/BeforeAfterSlider";
import { AsimSwatiComparisonsSection } from "@/components/portfolio/showcases/AsimSwatiComparisonsSection";
import { CbStudioShowcase } from "@/components/portfolio/showcases/CbStudioShowcase";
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

  const ogImageUrl = `/og/${project.slug}.png`;
  const ogTitle = `${project.name} | ${siteConfig.fullName}`;

  return {
    title: `${project.name} — Case Study`,
    description: project.summary,
    alternates: {
      canonical: `/work/${project.slug}/`,
    },
    openGraph: {
      title: ogTitle,
      description: project.summary,
      url: `/work/${project.slug}/`,
      type: "article",
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: `${project.name} — ${project.category} by ${siteConfig.name}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description: project.summary,
      images: [ogImageUrl],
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
  const canonicalUrl = `${siteConfig.siteUrl}/work/${project.slug}/`;
  const caseStudySchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        name: project.name,
        headline: `${project.name} — ${project.category}`,
        description: project.summary,
        url: canonicalUrl,
        image: `${siteConfig.siteUrl}/og/${project.slug}.png`,
        creator: {
          "@type": "Organization",
          name: siteConfig.fullName,
          url: siteConfig.siteUrl,
        },
        keywords: project.deliverables.join(", "),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: `${siteConfig.siteUrl}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Work",
            item: `${siteConfig.siteUrl}/work/`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: project.name,
            item: canonicalUrl,
          },
        ],
      },
    ],
  };

  return (
    <>
      <article className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10 pt-8 pb-16 lg:pt-12 lg:pb-20 space-y-12 lg:space-y-16">
        {/* Back link & header */}
        <div className="space-y-6">
          <Link
            href="/work"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#635F59] hover:text-[#111111] transition-colors duration-200"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>All projects</span>
          </Link>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8 space-y-4">
              <div className="flex flex-wrap items-center gap-2.5">
                {project.productBadge && (
                  <span
                    className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold"
                    style={{
                      backgroundColor: project.theme.badgeBg,
                      color: project.theme.badgeText,
                    }}
                  >
                    {project.productBadge}
                  </span>
                )}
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
                  className="group inline-flex items-center gap-2 rounded-full bg-[#111111] px-6 py-3.5 text-sm font-semibold text-[#FFFFFF] hover:bg-[#064EF5] transition-colors duration-200 min-h-[48px]"
                >
                  <span>Visit {project.liveDomainLabel ?? "live website"}</span>
                  <ArrowUpRight
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              )}
            </div>
          </div>

          {project.metrics && project.metrics.length > 0 && (
            <dl className="grid grid-cols-2 sm:grid-cols-3 gap-6 border-t border-[#E2D5C4] pt-6 max-w-2xl">
              {project.metrics.map((metric) => (
                <div key={metric.label} className="space-y-1">
                  <dt className="text-xs font-medium text-[#635F59]">
                    {metric.label}
                  </dt>
                  <dd className="font-display text-2xl sm:text-3xl font-extrabold text-[#111111]">
                    {metric.value}
                  </dd>
                </div>
              ))}
            </dl>
          )}
        </div>

        {/* Hero Visual Showcase */}
        {project.slug === "cb-studio" ? (
          <section aria-label={`${project.name} interactive platform showcase`}>
            <CbStudioShowcase project={project} hideCaseStudyLink />
          </section>
        ) : project.media.heroDesktop ? (
          <section aria-label={`${project.name} primary showcase`}>
            <DesktopMobileShowcase
              projectName={project.name}
              desktopImage={project.media.heroDesktop}
              mobileImage={project.media.heroMobile}
              domainLabel={project.liveDomainLabel}
              theme={project.theme}
            />
          </section>
        ) : (
          project.media.heroMobile && (
            <section
              aria-label={`${project.name} mobile showcase`}
              className="rounded-3xl border border-[#E2D5C4] p-6 sm:p-10 lg:p-12"
              style={{ backgroundColor: project.theme.surfaceBg }}
            >
              <div className="mx-auto grid max-w-4xl grid-cols-1 gap-6 sm:grid-cols-3 sm:items-center">
                {[
                  project.media.heroMobile,
                  ...(project.media.secondaryScreens?.slice(0, 2) ?? []),
                ].map((screen, idx) => (
                  <figure
                    key={screen.src}
                    className={`mx-auto w-full max-w-[260px] space-y-2.5 ${
                      idx === 1 ? "sm:-translate-y-2" : ""
                    }`}
                  >
                    <div className="relative aspect-[430/932] w-full overflow-hidden rounded-[1.6rem] border border-white/15 shadow-[0_20px_50px_-14px_rgba(0,0,0,0.6)]">
                      <Image
                        src={screen.src}
                        alt={screen.alt}
                        fill
                        priority={idx === 0}
                        sizes="(max-width: 640px) 260px, 280px"
                        className="object-cover object-top"
                      />
                    </div>
                    <figcaption
                      className="text-center text-xs"
                      style={{
                        color: project.theme.mutedTextColor,
                      }}
                    >
                      {screen.caption}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </section>
          )
        )}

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
                Before &amp; After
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

        {/* Section-by-Section Transformations (e.g., Asim Swati PDF comparisons) */}
        {project.additionalComparisons &&
          project.additionalComparisons.length > 0 && (
            <AsimSwatiComparisonsSection
              comparisons={project.additionalComparisons}
            />
          )}

        {/* Generated Product Covers (for Creati AI) */}
        {project.media.generatedCovers &&
          project.media.generatedCovers.length > 0 && (
            <section aria-labelledby="covers-heading" className="space-y-5">
              <div className="space-y-1.5">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#064EF5]">
                  Generated Output
                </p>
                <h2
                  id="covers-heading"
                  className="font-display text-2xl font-bold tracking-[-0.02em] text-[#111111]"
                >
                  Digital product covers created by Creati
                </h2>
              </div>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
                {project.media.generatedCovers.map((cover) => (
                  <figure
                    key={cover.src}
                    className="overflow-hidden rounded-2xl border border-[#E2D5C4] bg-[#FFFFFF] p-4 space-y-3"
                  >
                    <div className="relative aspect-[1024/1536] w-full overflow-hidden rounded-xl border border-[#E2D5C4]">
                      <Image
                        src={cover.src}
                        alt={cover.alt}
                        fill
                        quality={95}
                        sizes="(max-width: 640px) 100vw, 480px"
                        className="object-cover"
                      />
                    </div>
                    <figcaption className="text-xs font-medium text-[#3A3835]">
                      {cover.caption}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </section>
          )}

        {/* Additional Screen Gallery */}
        {project.media.gallery &&
          project.media.gallery.length > 0 &&
          (() => {
            const hasPortraitGallery = project.media.gallery.every(
              (item) => item.height > item.width
            );
            return (
              <section aria-labelledby="gallery-heading" className="space-y-5">
                <h2
                  id="gallery-heading"
                  className="font-display text-2xl font-bold tracking-[-0.02em] text-[#111111]"
                >
                  Product &amp; interface gallery
                </h2>
                <div
                  className={
                    hasPortraitGallery
                      ? "grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
                      : "grid grid-cols-1 gap-6 md:grid-cols-2"
                  }
                >
                  {project.media.gallery.map((item) => (
                    <figure
                      key={item.src}
                      className="overflow-hidden rounded-2xl border border-[#E2D5C4] bg-[#FFFFFF] p-4 space-y-3"
                    >
                      <div
                        className={`relative w-full overflow-hidden rounded-xl border border-[#E2D5C4] ${
                          hasPortraitGallery
                            ? "aspect-[430/932]"
                            : "aspect-[16/10] bg-[#FAF6F0]"
                        }`}
                        style={
                          hasPortraitGallery
                            ? { backgroundColor: project.theme.surfaceBg }
                            : undefined
                        }
                      >
                        <Image
                          src={item.src}
                          alt={item.alt}
                          fill
                          loading="eager"
                          quality={95}
                          sizes={
                            hasPortraitGallery
                              ? "(max-width: 640px) 100vw, 420px"
                              : "(max-width: 768px) 100vw, 960px"
                          }
                          className="object-cover object-top"
                        />
                      </div>
                      <figcaption className="text-xs text-[#635F59]">
                        {item.caption}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </section>
            );
          })()}

        {/* Deliverables & Project Highlights */}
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
              Key highlights
            </h2>
            <ul className="space-y-3">
              {project.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="flex items-start gap-2.5 text-[15px] text-[#3A3835]"
                >
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#064EF5]" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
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
            className="group inline-flex items-center gap-2 rounded-full bg-[#111111] px-6 py-3 text-sm font-semibold text-[#FFFFFF] hover:bg-[#064EF5] transition-colors duration-200 self-start sm:self-auto min-h-[44px]"
          >
            <span>Open case study</span>
            <ArrowRight
              className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </section>
      </article>

      <FinalCta />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(caseStudySchema) }}
      />
    </>
  );
}
