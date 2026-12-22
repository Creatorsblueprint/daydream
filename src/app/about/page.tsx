import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { divisions } from "@/config/divisions";
import { FinalCta } from "@/components/sections/FinalCta";

export const metadata: Metadata = {
  title: "About Daydream | Technology & Innovation Company",
  description:
    "Daydream by CreatorsBlueprint is a technology and innovation company based in Dubai, UAE, operating across Studio, Technologies, and Labs.",
  alternates: { canonical: "/about/" },
  openGraph: {
    title: "About Daydream by CreatorsBlueprint",
    description:
      "Studio funds the future. Technologies builds the future. Labs explores the future.",
    url: "/about/",
    type: "website",
    images: [{ url: siteConfig.ogImage, width: 1200, height: 630 }],
  },
};

export default function AboutPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${siteConfig.siteUrl}/` },
      { "@type": "ListItem", position: 2, name: "About", item: `${siteConfig.siteUrl}/about/` },
    ],
  };

  return (
    <>
      <section className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10 pt-10 pb-12 lg:pt-16 lg:pb-20">
        <div className="max-w-3xl space-y-5">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#064EF5]">
            About Daydream
          </p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-[60px] font-extrabold tracking-[-0.036em] leading-[1.03] text-[#111111]">
            Built to imagine, engineer, and endure<span className="text-[#064EF5]">.</span>
          </h1>
          <p className="text-base sm:text-xl leading-relaxed text-[#3A3835]">
            Daydream by CreatorsBlueprint is a forward-thinking technology and
            innovation company operating out of Dubai, United Arab Emirates.
            We combine a focused, senior-level team with architectural depth
            that rivals large multi-department agencies — taking complex
            enterprise and commercial products from initial ideation all the way
            to production execution.
          </p>
        </div>
      </section>

      <section className="border-t border-[#E2D5C4] bg-[#FFFFFF] py-12 lg:py-20">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10 space-y-10">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#635F59]">
              Our Model
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] text-[#111111]">
              {siteConfig.divisionMotto}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {divisions.map((div) => (
              <div
                key={div.id}
                className="flex flex-col justify-between rounded-3xl border border-[#E2D5C4] bg-[#FAF6F0] p-7 space-y-5"
              >
                <div className="space-y-3">
                  <span
                    className="inline-block h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: div.accent }}
                    aria-hidden="true"
                  />
                  <h3 className="font-display text-2xl font-bold text-[#111111]">
                    {div.name}
                  </h3>
                  <p className="text-sm font-semibold" style={{ color: div.accent }}>
                    {div.tagline}
                  </p>
                  <p className="text-[14.5px] leading-relaxed text-[#3A3835]">
                    {div.description}
                  </p>
                </div>
                <Link
                  href={div.href}
                  className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#111111] hover:text-[#064EF5] transition-colors"
                >
                  <span>{div.ctaLabel}</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-[#E2D5C4] bg-[#FAF6F0] py-12 lg:py-16">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5 space-y-2.5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#064EF5]">
              How We Operate
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-[-0.03em] text-[#111111]">
              Senior depth. End-to-end execution. Zero agency bloat.
            </h2>
          </div>
          <div className="lg:col-span-7 grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div className="rounded-2xl border border-[#E2D5C4] bg-[#FFFFFF] p-6 space-y-2">
              <h3 className="font-display text-lg font-bold text-[#111111]">
                Enterprise-grade expertise
              </h3>
              <p className="text-[14px] leading-relaxed text-[#3A3835]">
                A lean, senior team with the engineering, design, and systems
                rigour to deliver large-scale corporate platforms, SaaS
                infrastructure, and AI systems without layers of handoffs.
              </p>
            </div>
            <div className="rounded-2xl border border-[#E2D5C4] bg-[#FFFFFF] p-6 space-y-2">
              <h3 className="font-display text-lg font-bold text-[#111111]">
                From ideation to execution
              </h3>
              <p className="text-[14px] leading-relaxed text-[#3A3835]">
                We own the full lifecycle under one roof — product strategy,
                architecture, interface design, full-stack build, technical
                SEO/AEO, and continuous post-launch iteration.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-[#E2D5C4] bg-[#111111] py-12 lg:py-20 text-white">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {siteConfig.philosophy.map((pillar, idx) => (
            <div key={pillar.title} className="space-y-2.5">
              <span className="text-xs font-bold tracking-[0.18em] text-[#064EF5]">
                0{idx + 1}
              </span>
              <h3 className="font-display text-2xl font-extrabold text-white">
                {pillar.title}
              </h3>
              <p className="text-[15px] leading-relaxed text-[#C7BFB4]">
                {pillar.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      <FinalCta />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
    </>
  );
}
