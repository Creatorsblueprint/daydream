import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { CATEGORY_MAP, DIVISION_MAP } from "@/config/divisions";
import {
  getNextProject,
  getProjectBySlug,
  getPublishedProjects,
  getRelatedProjects,
} from "@/data/projects";
import { DesktopMobileShowcase } from "@/components/interactive/DesktopMobileShowcase";
import { BeforeAfterSlider } from "@/components/interactive/BeforeAfterSlider";
import { TapToExpandImage } from "@/components/interactive/TapToExpandImage";
import { AsimSwatiComparisonsSection } from "@/components/portfolio/showcases/AsimSwatiComparisonsSection";
import { CbStudioShowcase } from "@/components/portfolio/showcases/CbStudioShowcase";
import { CuriousMeIphoneStage } from "@/components/portfolio/showcases/CuriousMeIphoneStage";
import { SmartVideo } from "@/components/media/SmartVideo";
import { ProjectCard } from "@/components/portfolio/ProjectCard";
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
  if (!project) return { title: "Project not found" };

  const ogImageUrl = project.seo?.ogImage ?? `/og/${project.slug}.png`;
  const title = project.seo?.title ?? `${project.name} Case Study`;
  const description = project.seo?.description ?? project.summary;

  return {
    title,
    description,
    keywords: project.seo?.keywords,
    alternates: { canonical: `/work/${project.slug}/` },
    openGraph: {
      title: `${project.name} | ${siteConfig.fullName}`,
      description,
      url: `/work/${project.slug}/`,
      type: "article",
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: `${project.name}: ${project.category} by ${siteConfig.name}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.name} | ${siteConfig.fullName}`,
      description,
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
  if (!project) notFound();

  const division = DIVISION_MAP[project.division];
  const primaryCat = CATEGORY_MAP[project.primaryCategory];
  const nextProject = getNextProject(project.slug);
  const relatedProjects = getRelatedProjects(project.slug, 2);
  const canonicalUrl = `${siteConfig.siteUrl}/work/${project.slug}/`;

  const graphItems: Record<string, unknown>[] = [
    {
      "@type":
        project.division === "technologies" ? "SoftwareApplication" : "CreativeWork",
      name: project.name,
      description: project.summary,
      url: canonicalUrl,
      image: `${siteConfig.siteUrl}/og/${project.slug}.png`,
      ...(project.division === "technologies"
        ? { applicationCategory: "BusinessApplication", operatingSystem: "Web" }
        : {
          creator: {
            "@type": "Organization",
            name: siteConfig.fullName,
            url: siteConfig.siteUrl,
          },
        }),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${siteConfig.siteUrl}/` },
        { "@type": "ListItem", position: 2, name: "Our Work", item: `${siteConfig.siteUrl}/work/` },
        { "@type": "ListItem", position: 3, name: project.name, item: canonicalUrl },
      ],
    },
  ];

  if (project.heroVideo) {
    graphItems.push({
      "@type": "VideoObject",
      name: project.heroVideo.title ?? `${project.name} Showcase`,
      description: project.heroVideo.description ?? project.summary,
      thumbnailUrl: `${siteConfig.siteUrl}${project.heroVideo.poster}`,
      contentUrl: `${siteConfig.siteUrl}${project.heroVideo.src}`,
      uploadDate: "2026-12-22T00:00:00Z",
      duration: `PT${Math.round(project.heroVideo.durationSec)}S`,
    });
  }

  const structuredData = { "@context": "https://schema.org", "@graph": graphItems };

  return (
    <div className="bg-[#F7F1E7] text-[#111111]">
        <article className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10 pt-24 pb-16 lg:pt-32 lg:pb-24 space-y-10 lg:space-y-16">
          {/* 1 & 2. Cinematic Header, Division & Category Tags */}
          <div
            data-track-section="case_study_hero"
            data-track-label={`Case Study Hero: ${project.name}`}
            className="space-y-5 lg:space-y-6"
          >
            <div className="flex flex-wrap items-center gap-3 text-sm">
              <Link
                href="/work"
                className="inline-flex items-center gap-1.5 font-semibold text-[#635F59] hover:text-[#111111] transition-colors"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                <span>Our Work</span>
              </Link>
              <span className="text-[#D1C4B3]" aria-hidden="true">/</span>
              <Link
                href={division.href}
                className="inline-flex items-center gap-1.5 font-semibold hover:opacity-80 transition-opacity"
                style={{ color: division.accent }}
              >
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: division.accent }}
                />
                <span>{division.name}</span>
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-8 space-y-4">
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#635F59]">
                  {[
                    project.statusLabel,
                    primaryCat?.label,
                    ...project.secondaryCategories
                      .map((c) => CATEGORY_MAP[c]?.label)
                      .filter(Boolean),
                  ]
                    .filter(Boolean)
                    .join(" · ")}
                </p>

                <h1 className="font-display text-[34px] sm:text-5xl lg:text-6xl font-extrabold tracking-[-0.035em] leading-[1.04] text-[#111111]">
                  {project.name}
                </h1>

                <p className="max-w-2xl text-[16px] sm:text-xl leading-relaxed text-[#3A3835]">
                  {project.fullDescription}
                </p>
              </div>

              <div className="lg:col-span-4 flex lg:justify-end">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-[#111111] px-6 py-3 text-sm font-semibold text-white hover:bg-[#064EF5] transition-colors min-h-[48px]"
                  >
                    <span>Visit {project.liveDomainLabel ?? "live site"}</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>

            {project.metrics && project.metrics.length > 0 && (
              <dl className="grid grid-cols-3 gap-4 sm:gap-8 border-t border-[#E2D5C4] pt-6 max-w-2xl">
                {project.metrics.map((metric) => (
                  <div key={metric.label} className="space-y-1">
                    <dt className="text-[11px] sm:text-xs font-medium text-[#635F59]">
                      {metric.label}
                    </dt>
                    <dd className="font-display text-xl sm:text-3xl font-extrabold text-[#111111]">
                      {metric.value}
                    </dd>
                  </div>
                ))}
              </dl>
            )}
          </div>

          {/* Hero Video Walkthrough (CuriousMe uses its direct interactive iPhone container instead) */}
          {project.slug === "curiousme" ? (
            <CuriousMeIphoneStage variant="feature" />
          ) : project.heroVideo ? (
            <section aria-label={`${project.name} video demonstration`}>
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[24px] border border-[#E2D5C4] bg-[#FFFFFF] shadow-[0_24px_60px_-28px_rgba(17,17,17,0.18)]">
                <SmartVideo
                  src={project.heroVideo.src}
                  mobileSrc={project.heroVideo.mobileSrc}
                  poster={project.heroVideo.poster}
                  alt={project.heroVideo.alt}
                  projectSlug={project.slug}
                  priority
                  className="h-full w-full"
                />
              </div>
            </section>
          ) : null}

          {/* 3, 4 & 5. About · Challenge · Approach */}
          <section
            data-track-section="case_study_narrative"
            className="grid grid-cols-1 gap-6 md:grid-cols-3 border-y border-[#E2D5C4] py-8 lg:py-12"
          >
            <div className="space-y-2">
              <p className="text-xs font-bold uppercase tracking-[0.18em]" style={{ color: division.accent }}>
                Overview
              </p>
              <h2 className="font-display text-lg font-bold text-[#111111]">
                {project.industry}
              </h2>
              <p className="text-[15px] leading-relaxed text-[#3A3835]">
                {project.pillars.purpose}
              </p>
            </div>
            <div className="space-y-2">
              <p className="text-xs font-bold uppercase tracking-[0.18em]" style={{ color: division.accent }}>
                Challenge
              </p>
              <h2 className="font-display text-lg font-bold text-[#111111]">
                What needed solving
              </h2>
              <p className="text-[15px] leading-relaxed text-[#3A3835]">
                {project.challenge}
              </p>
            </div>
            <div className="space-y-2">
              <p className="text-xs font-bold uppercase tracking-[0.18em]" style={{ color: division.accent }}>
                Approach
              </p>
              <h2 className="font-display text-lg font-bold text-[#111111]">
                How we engineered it
              </h2>
              <p className="text-[15px] leading-relaxed text-[#3A3835]">
                {project.approach}
              </p>
            </div>
          </section>

          {/* Interactive / Desktop & Mobile Showcase */}
          {project.slug === "cb-studio" ? (
            <CbStudioShowcase project={project} hideCaseStudyLink />
          ) : project.slug === "curiousme" ? null : project.media.heroDesktop ? (
            <DesktopMobileShowcase
              projectName={project.name}
              desktopImage={project.media.heroDesktop}
              mobileImage={project.media.heroMobile}
              domainLabel={project.liveDomainLabel}
              theme={project.theme}
            />
          ) : project.media.heroMobile ? (
            <section
              className="rounded-3xl border border-[#E2D5C4] p-5 sm:p-10"
              style={{ backgroundColor: project.theme.surfaceBg }}
            >
              <div className="mx-auto grid max-w-4xl grid-cols-1 gap-5 sm:grid-cols-3 items-center">
                {[
                  project.media.heroMobile,
                  ...(project.media.secondaryScreens?.slice(0, 2) ?? []),
                ].map((screen) => (
                  <figure key={screen.src} className="mx-auto w-full max-w-[260px] space-y-2">
                    <div className="relative aspect-[430/932] w-full overflow-hidden rounded-[1.6rem] border border-white/15 shadow-2xl">
                      <Image
                        src={screen.src}
                        alt={screen.alt}
                        fill
                        sizes="280px"
                        className="object-cover object-top"
                      />
                    </div>
                    <figcaption
                      className="text-center text-xs"
                      style={{ color: project.theme.mutedTextColor }}
                    >
                      {screen.caption}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </section>
          ) : null}

          {/* Before / After Slider */}
          {project.beforeAfter && (
            <section aria-labelledby="comparison-heading" className="space-y-5">
              <div className="space-y-1.5">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#064EF5]">
                  Transformation
                </p>
                <h2
                  id="comparison-heading"
                  className="font-display text-2xl sm:text-3xl font-extrabold text-[#111111]"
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
                tone="light"
              />
            </section>
          )}

          {project.additionalComparisons && project.additionalComparisons.length > 0 && (
            <AsimSwatiComparisonsSection comparisons={project.additionalComparisons} />
          )}

          {/* Interface Gallery */}
          {project.media.gallery && project.media.gallery.length > 0 && (
            <section aria-labelledby="gallery-heading" className="space-y-5">
              <h2 id="gallery-heading" className="font-display text-2xl font-bold text-[#111111]">
                Interface gallery
              </h2>
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                {project.media.gallery.map((item) => {
                  const isPortrait = item.height > item.width;
                  return (
                    <figure
                      key={item.src}
                      className="rounded-2xl border border-[#E2D5C4] bg-[#FFFFFF] p-4 space-y-3"
                    >
                      {isPortrait ? (
                        <div
                          className="relative mx-auto max-w-[280px] aspect-[430/932] w-full overflow-hidden rounded-xl border border-[#E2D5C4]"
                          style={{ backgroundColor: project.theme.surfaceBg }}
                        >
                          <Image
                            src={item.src}
                            alt={item.alt}
                            fill
                            sizes="300px"
                            className="object-cover object-top"
                          />
                        </div>
                      ) : (
                        <TapToExpandImage
                          src={item.src}
                          alt={item.alt}
                          sizes="(max-width: 768px) 100vw, 960px"
                        />
                      )}
                      <figcaption className="text-xs text-[#635F59]">
                        {item.caption}
                      </figcaption>
                    </figure>
                  );
                })}
              </div>
            </section>
          )}

          {/* 6. What We Designed & Engineered + Tech Stack */}
          <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7 rounded-2xl border border-[#E2D5C4] bg-[#FFFFFF] p-6 sm:p-8 space-y-4">
              <h2 className="font-display text-xl font-bold text-[#111111]">
                What we designed &amp; engineered
              </h2>
              <ul className="space-y-3">
                {project.deliverables.map((item, idx) => (
                  <li key={item} className="flex items-start gap-3 text-[15px] text-[#3A3835]">
                    <span className="mt-0.5 text-xs font-bold" style={{ color: division.accent }}>
                      0{idx + 1}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5 rounded-2xl border border-[#E2D5C4] bg-[#FAF6F0] p-6 sm:p-8 space-y-5">
              <h2 className="font-display text-xl font-bold text-[#111111]">
                Highlights &amp; Stack
              </h2>
              <ul className="space-y-2.5 text-[14.5px] text-[#3A3835]">
                {project.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2.5">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                      style={{ backgroundColor: division.accent }}
                    />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
              {project.techStack.length > 0 && (
                <p className="border-t border-[#E2D5C4] pt-4 text-[12.5px] font-medium leading-relaxed text-[#635F59]">
                  {project.techStack.join(" · ")}
                </p>
              )}
            </div>
          </section>

          {/* 10. Related Projects */}
          {relatedProjects.length > 0 && (
            <section className="space-y-6 pt-4">
              <div className="flex items-end justify-between gap-4">
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#111111]">
                  Related projects
                </h2>
                <Link
                  href={`/work/${nextProject.slug}`}
                  className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#111111] hover:text-[#064EF5]"
                >
                  <span>Next: {nextProject.name}</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              </div>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {relatedProjects.map((rel) => (
                  <ProjectCard key={rel.slug} project={rel} darkSurface={false} />
                ))}
              </div>
            </section>
          )}
        </article>

        <FinalCta />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
    </div>
  );
}
