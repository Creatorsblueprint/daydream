import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { getConceptProjects, getPublishedProjects } from "@/data/projects";
import { WorkArchiveClient } from "@/components/portfolio/WorkArchiveClient";
import { FinalCta } from "@/components/sections/FinalCta";

export const metadata: Metadata = {
  title: "Selected Work",
  description:
    "Explore websites, SaaS platforms, AI systems, and digital products built by Daydream by CreatorsBlueprint.",
  alternates: {
    canonical: "/work/",
  },
  openGraph: {
    title: `Selected Work | ${siteConfig.fullName}`,
    description:
      "Explore websites, SaaS platforms, AI systems, and digital products built by Daydream by CreatorsBlueprint.",
    url: "/work/",
    type: "website",
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: "Selected Work — Daydream by CreatorsBlueprint",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Selected Work | ${siteConfig.fullName}`,
    description:
      "Explore websites, SaaS platforms, AI systems, and digital products built by Daydream by CreatorsBlueprint.",
    images: [siteConfig.ogImage],
  },
};

export default function WorkPage() {
  const allProjects = getPublishedProjects();
  const hasConcepts = getConceptProjects().length > 0;

  return (
    <>
      <section
        data-track-section="work_archive"
        data-track-label="Work Archive"
        className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10 pt-10 pb-16 lg:pt-14 lg:pb-24"
      >
        <div className="max-w-2xl space-y-4 pb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#064EF5]">
            Portfolio Archive
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-[-0.035em] leading-[1.04] text-[#111111]">
            Work that speaks for itself.
          </h1>
          <p className="text-base sm:text-lg leading-relaxed text-[#3A3835]">
            Flagship platforms, client websites, and product engineering builds
            from Daydream by CreatorsBlueprint.
          </p>
        </div>

        <WorkArchiveClient projects={allProjects} hasConcepts={hasConcepts} />
      </section>

      <FinalCta />
    </>
  );
}
