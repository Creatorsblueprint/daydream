import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Clock } from "lucide-react";
import { siteConfig } from "@/config/site";
import { getProjectsByDivision } from "@/data/projects";
import { CbStudioShowcase } from "@/components/portfolio/showcases/CbStudioShowcase";
import { CreatiAiShowcase } from "@/components/portfolio/showcases/CreatiAiShowcase";
import { SmartVideo } from "@/components/media/SmartVideo";
import { FinalCta } from "@/components/sections/FinalCta";

export const metadata: Metadata = {
  title: "Daydream Technologies | Proprietary Software, SaaS & AI Products",
  description:
    "Daydream Technologies engineers proprietary software, creator monetisation platforms, and AI-powered creator tools including CB Studio by CreatorsBlueprint and Creati AI.",
  keywords: [
    "proprietary software development",
    "creator economy technology",
    "creator monetisation platforms",
    "AI-powered creator tools",
    "SaaS technology UAE",
  ],
  alternates: { canonical: "/technologies/" },
  openGraph: {
    title: "Daydream Technologies | Building What Comes Next",
    description:
      "Flagship software products including CB Studio by CreatorsBlueprint and Creati AI.",
    url: "/technologies/",
    type: "website",
    images: [{ url: siteConfig.ogImage, width: 1200, height: 630 }],
  },
};

const PRODUCT_CAPABILITIES: ReadonlyArray<{
  name: string;
  status: "live" | "beta" | "development";
  detail?: string;
}> = [
  { name: "Mini-Site Tools", status: "live" },
  { name: "Email Marketing", status: "live" },
  { name: "1:1 Bookings & Scheduling", status: "live" },
  { name: "Digital Product Storefront", status: "live" },
  { name: "Creator Business Analytics", status: "live" },
  {
    name: "Creati AI System",
    status: "live",
    detail: "In production for guided product ideation & drafting.",
  },
  {
    name: "Product Studio",
    status: "beta",
    detail: "Built-in manual digital product builder & visual page editor.",
  },
  {
    name: "Goals",
    status: "development",
    detail:
      "Creator goal-setting and milestone tracking workspace for launches, audience targets, and business growth.",
  },
];

export default function TechnologiesPage() {
  const techProjects = getProjectsByDivision("technologies");
  const cbStudio = techProjects.find((p) => p.slug === "cb-studio");
  const creatiAi = techProjects.find((p) => p.slug === "creati-ai");

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        name: "CB Studio by CreatorsBlueprint",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        url: "https://cbstudio.me",
        description:
          "All-in-one creator economy SaaS platform for personalised mini-sites, digital product sales, 1:1 bookings, email marketing, and AI-assisted creation.",
        creator: {
          "@type": "Organization",
          name: siteConfig.parentName,
          url: siteConfig.parentUrl,
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${siteConfig.siteUrl}/` },
          { "@type": "ListItem", position: 2, name: "Technologies", item: `${siteConfig.siteUrl}/technologies/` },
        ],
      },
    ],
  };

  return (
    <div
      className="bg-[#070A12] text-white"
      style={{
        backgroundImage:
          "radial-gradient(90% 42% at 80% 0%, rgba(29, 78, 216, 0.24) 0%, rgba(29, 78, 216, 0.09) 36%, rgba(7, 10, 18, 0.01) 66%, rgba(7, 10, 18, 0) 100%)",
      }}
    >
      {/* Hero */}
      <section
        data-track-section="technologies_hero"
        data-track-label="Technologies Hero"
        className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10 pt-14 pb-16 lg:pt-20 lg:pb-24"
      >
        <div className="max-w-3xl space-y-5">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#34D399]">
            Daydream Technologies · Proprietary Software
          </p>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-[60px] font-extrabold tracking-[-0.036em] leading-[1.03] text-white">
            Building what comes next<span className="text-[#0F9D7A]">.</span>
          </h1>

          <p className="text-base sm:text-xl leading-relaxed text-white/75">
            We develop proprietary software, intelligent systems, and scalable
            technology products designed to solve meaningful problems — anchored
            by{" "}
            <strong className="font-semibold text-white">
              CB Studio by CreatorsBlueprint
            </strong>{" "}
            and <strong className="font-semibold text-white">Creati AI</strong>.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href="https://cbstudio.me"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-[#0F9D7A] px-7 py-3.5 text-[15px] font-semibold text-white hover:bg-[#0B7F62] transition-colors min-h-[50px]"
            >
              <span>Visit cbstudio.me</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <Link
              href="/work/cb-studio"
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-white/20 bg-white/5 px-6 py-3.5 text-[15px] font-semibold text-white/90 hover:text-white hover:border-white/40 transition-colors min-h-[50px]"
            >
              <span>CB Studio Case Study</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Flagship Walkthrough Video Pair */}
      <section className="border-t border-white/10 bg-[#090D18] py-12 lg:py-20">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10 space-y-10">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#34D399]">
              Flagship Product Suite
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] text-white">
              CB Studio by CreatorsBlueprint.
            </h2>
            <p className="text-[15px] leading-relaxed text-white/70">
              Ownership of CB Studio remains with CreatorsBlueprint. Daydream
              Technologies engineers and evolves the core product infrastructure
              and integrated intelligence systems.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {cbStudio?.heroVideo && (
              <div className="space-y-3">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[22px] border border-[#1E3A8A]/50 bg-[#0F1B3D]">
                  <SmartVideo
                    src={cbStudio.heroVideo.src}
                    mobileSrc={cbStudio.heroVideo.mobileSrc}
                    poster={cbStudio.heroVideo.poster}
                    alt={cbStudio.heroVideo.alt}
                    projectSlug="cb-studio"
                    priority
                    className="h-full w-full"
                  />
                </div>
                <p className="text-sm font-semibold text-white">
                  CB Studio Platform{" "}
                  <span className="font-normal text-[#34D399]">· Live SaaS</span>
                </p>
              </div>
            )}

            {creatiAi?.heroVideo && (
              <div className="space-y-3">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[22px] border border-white/15 bg-[#F3F6FC]">
                  <SmartVideo
                    src={creatiAi.heroVideo.src}
                    mobileSrc={creatiAi.heroVideo.mobileSrc}
                    poster={creatiAi.heroVideo.poster}
                    alt={creatiAi.heroVideo.alt}
                    projectSlug="creati-ai"
                    className="h-full w-full"
                  />
                </div>
                <p className="text-sm font-semibold text-white">
                  Creati AI System{" "}
                  <span className="font-normal text-[#34D399]">· In Production</span>
                </p>
              </div>
            )}
          </div>

          {/* Transparent Live vs Beta vs In-Development Status Matrix */}
          <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:p-8 space-y-5">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <h3 className="font-display text-xl font-bold text-white">
                Platform capability status
              </h3>
              <span className="text-xs font-medium text-white/55">
                Distinguishing live features from beta &amp; roadmap items
              </span>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {PRODUCT_CAPABILITIES.map((cap) => (
                <div
                  key={cap.name}
                  className="flex items-start gap-2.5 rounded-2xl border border-white/10 bg-[#0B1020] p-4"
                >
                  {cap.status === "live" ? (
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#34D399]"
                      aria-hidden="true"
                    />
                  ) : (
                    <Clock
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#FBBF24]"
                      aria-hidden="true"
                    />
                  )}
                  <div className="space-y-1">
                    <p className="text-[13.5px] font-semibold text-white leading-snug">
                      {cap.name}
                    </p>
                    {cap.detail && (
                      <p className="text-[12px] leading-relaxed text-white/60">
                        {cap.detail}
                      </p>
                    )}
                    <p
                      className={`text-[10.5px] font-bold uppercase tracking-[0.14em] ${
                        cap.status === "live"
                          ? "text-[#34D399]"
                          : cap.status === "beta"
                            ? "text-[#C4B5FD]"
                            : "text-[#FBBF24]"
                      }`}
                    >
                      {cap.status === "live"
                        ? "Live"
                        : cap.status === "beta"
                          ? "Beta"
                          : "In Development"}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Deep Interactive Showcases */}
      <section className="border-t border-white/10 bg-[#070A12] py-12 lg:py-20">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10 space-y-10">
          {cbStudio && <CbStudioShowcase project={cbStudio} />}
          {creatiAi && <CreatiAiShowcase project={creatiAi} />}
        </div>
      </section>

      {/* Extensible Product Pipeline Slot */}
      <section className="border-t border-white/10 bg-[#090D18] py-12 lg:py-16">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
          <div className="rounded-3xl border border-dashed border-white/20 bg-white/[0.03] p-8 sm:p-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1.5 max-w-xl">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#34D399]">
                Multi-Product Architecture
              </p>
              <h3 className="font-display text-2xl font-bold text-white">
                Built for future proprietary products.
              </h3>
              <p className="text-sm text-white/70">
                New internal platforms and intelligent systems slot directly into
                the Daydream Technologies registry as they move from prototype to
                release.
              </p>
            </div>
            <Link
              href="/labs"
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold text-white hover:border-[#7C5CFA] transition-colors shrink-0"
            >
              <span>Explore Daydream Labs</span>
              <ArrowUpRight className="w-4 h-4 text-[#C4B5FD]" aria-hidden="true" />
            </Link>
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
