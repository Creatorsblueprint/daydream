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
    <div
      className="bg-[#F7F1E7] text-[#111111]"
      style={{
        backgroundImage:
          "radial-gradient(85% 40% at 88% 0%, rgba(6, 78, 245, 0.08) 0%, rgba(37, 99, 235, 0.03) 40%, rgba(247, 241, 231, 0) 72%)",
      }}
    >
      <section className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10 pt-12 pb-20 lg:pt-18 lg:pb-28">
        <WorkArchiveClient projects={published} />
      </section>

      <FinalCta />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
    </div>
  );
}
