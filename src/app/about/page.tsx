import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { divisions } from "@/config/divisions";
import { Reveal } from "@/components/interactive/Reveal";
import { FinalCta } from "@/components/sections/FinalCta";

export const metadata: Metadata = {
  title: "About Daydream | Technology & Innovation Company",
  description:
    "Daydream by CreatorsBlueprint is a technology and innovation company based in Dubai, UAE, operating across Studio, Technologies, and Labs.",
  alternates: { canonical: "/about/" },
  openGraph: {
    title: "About Daydream by CreatorsBlueprint",
    description:
      "Three divisions operating across commercial engineering, original software, and emerging technology research.",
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
    <div
      className="bg-[#060911] text-white"
      style={{
        backgroundImage:
          "radial-gradient(85% 40% at 88% 0%, rgba(6, 78, 245, 0.24) 0%, rgba(37, 99, 235, 0.08) 40%, rgba(6, 9, 17, 0) 72%)",
      }}
    >
      {/* 1. Manifesto Opener with COLLINS-style contrast shift */}
      <section className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10 pt-28 pb-16 lg:pt-36 lg:pb-24">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-3">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#60A5FA]">
              About Daydream
            </p>
          </div>
          <div className="lg:col-span-9 space-y-6">
            <h1 className="font-display text-3xl sm:text-5xl lg:text-[54px] font-extrabold tracking-[-0.035em] leading-[1.07]">
              <span className="text-[#9CA3AF]">
                A senior-led engineering and design team built to imagine,
                architect, and ship systems that endure,
              </span>{" "}
              <span className="text-white">
                taking ambitious ideas from whiteboard to production.
              </span>
            </h1>
            <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-[#B6BAC2]">
              Daydream by CreatorsBlueprint operates from Dubai across the UAE
              and worldwide. We pair focused principal engineering with design
              discipline that rivals multi-department agencies, without the
              handoff bloat.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Uniswap-style Open Ruled Division Strip */}
      <section className="border-t border-white/10 bg-[#080C17] py-14 lg:py-20">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10 space-y-10">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-1.5">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#9CA3AF]">
                Structure
              </p>
              <h2 className="font-display text-2xl sm:text-4xl font-extrabold tracking-[-0.03em] text-white">
                Three divisions. One vision.
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 border-t border-white/10 pt-8 md:grid-cols-3 md:gap-10">
            {divisions.map((div, idx) => (
              <Reveal
                key={div.id}
                delayMs={idx * 70}
                className="flex flex-col justify-between space-y-5 border-b border-white/10 pb-8 md:border-b-0 md:border-r md:pb-0 md:pr-8 last:border-b-0 last:border-r-0"
              >
                <div className="space-y-3">
                  <div className="flex items-center gap-2.5">
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: div.accent }}
                      aria-hidden="true"
                    />
                    <span
                      className="text-[11px] font-bold uppercase tracking-[0.18em]"
                      style={{ color: div.accent }}
                    >
                      {div.shortName}
                    </span>
                  </div>
                  <h3 className="font-display text-2xl font-extrabold text-white">
                    {div.name}
                  </h3>
                  <p className="text-sm font-semibold text-white">
                    {div.tagline}
                  </p>
                  <p className="text-[14.5px] leading-relaxed text-[#9CA3AF]">
                    {div.description}
                  </p>
                </div>
                <Link
                  href={div.href}
                  className="group inline-flex items-center gap-1.5 text-sm font-semibold text-white hover:text-[#60A5FA] transition-colors"
                >
                  <span>{div.ctaLabel}</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Resend-style Sticky Left Column + Hairline Rows */}
      <section className="border-t border-white/10 bg-[#060911] py-14 lg:py-24">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-3">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#60A5FA]">
              How We Operate
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] text-white">
              Senior depth. End-to-end execution. Zero agency bloat.
            </h2>
            <p className="text-[15px] leading-relaxed text-[#9CA3AF] max-w-md">
              Built in Dubai for founders, executives, and enterprises that need
              strategy, design, and shipping code working as a single unit.
            </p>
          </div>

          <div className="lg:col-span-7 divide-y divide-white/10 border-y border-white/10">
            <Reveal delayMs={40} className="py-7 space-y-2">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#60A5FA]">
                Architecture
              </p>
              <h3 className="font-display text-xl font-bold text-white">
                Enterprise-grade engineering
              </h3>
              <p className="text-[15px] leading-relaxed text-[#B6BAC2]">
                A focused senior team with the systems rigour to deliver
                large-scale corporate platforms, SaaS infrastructure, and AI
                workflows without layers of handoffs.
              </p>
            </Reveal>

            <Reveal delayMs={100} className="py-7 space-y-2">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#34D399]">
                Lifecycle
              </p>
              <h3 className="font-display text-xl font-bold text-white">
                From ideation to execution
              </h3>
              <p className="text-[15px] leading-relaxed text-[#B6BAC2]">
                We own the full cycle under one roof: product strategy,
                interface systems, full-stack build, technical SEO/AEO, and
                post-launch iteration.
              </p>
            </Reveal>

            {siteConfig.philosophy.map((pillar, idx) => (
              <Reveal key={pillar.title} delayMs={(idx + 2) * 50} className="py-7 space-y-2">
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#9CA3AF]">
                  Principle 0{idx + 1}
                </p>
                <h3 className="font-display text-xl font-bold text-white">
                  {pillar.title}
                </h3>
                <p className="text-[15px] leading-relaxed text-[#B6BAC2]">
                  {pillar.detail}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <FinalCta />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
    </div>
  );
}
