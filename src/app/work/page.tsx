import React from "react";
import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { getPublishedProjects } from "@/data/projects";
import { WorkArchiveClient } from "@/components/portfolio/WorkArchiveClient";
import { FinalCta } from "@/components/sections/FinalCta";

export const metadata: Metadata = {
  title: "Our Work | Case Studies Across Studio & Technologies",
  description:
    "Explore verified client websites, custom software prototypes, mobile applications, SaaS platforms, and AI systems engineered by Daydream.",
  alternates: { canonical: "/work/" },
  openGraph: {
    title: "Our Work | Daydream by CreatorsBlueprint",
    description:
      "Verified case studies across Daydream Studio and Daydream Technologies.",
    url: "/work/",
    type: "website",
    images: [{ url: siteConfig.ogImage, width: 1200, height: 630 }],
  },
};

export default function WorkPage() {
  const published = getPublishedProjects();

  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${siteConfig.siteUrl}/` },
      { "@type": "ListItem", position: 2, name: "Our Work", item: `${siteConfig.siteUrl}/work/` },
    ],
  };

  return (
    <>
      <section className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10 pt-10 pb-14 lg:pt-14 lg:pb-20 space-y-10">
        <div className="max-w-3xl space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#064EF5]">
            Our Work
          </p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-[56px] font-extrabold tracking-[-0.035em] leading-[1.04] text-[#111111]">
            Products, platforms &amp; client builds<span className="text-[#064EF5]">.</span>
          </h1>
          <p className="text-base sm:text-lg leading-relaxed text-[#3A3835]">
            Filter across Daydream&apos;s divisions and engineering categories to
            inspect live builds, beta systems, and interactive prototypes.
          </p>
        </div>

        <WorkArchiveClient projects={published} />
      </section>

      <FinalCta />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
    </>
  );
}
