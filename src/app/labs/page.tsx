import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { LabsAmbientOrb } from "@/components/branding/LabsAmbientOrb";
import { Reveal } from "@/components/interactive/Reveal";

export const metadata: Metadata = {
  title: "Daydream Labs | Emerging Technology & Research Initiatives",
  description:
    "Daydream Labs explores emerging technologies across human-computer interaction, neural computing, immersive computing, artificial intelligence, autonomous systems, and human augmentation.",
  keywords: [
    "emerging technology research",
    "human-computer interaction",
    "immersive computing",
    "artificial intelligence research",
    "neural computing research",
  ],
  alternates: { canonical: "/labs/" },
  openGraph: {
    title: "Daydream Labs | Exploring What's Possible",
    description:
      "Research interests and long-term exploration across HCI, neural computing, immersive systems, AI, and autonomous systems.",
    url: "/labs/",
    type: "website",
    images: [{ url: siteConfig.ogImage, width: 1200, height: 630 }],
  },
};

const RESEARCH_INTERESTS = [
  {
    code: "01",
    title: "Human-Computer Interaction",
    summary:
      "Natural, low-friction interfaces blending voice, gesture, gaze, and spatial software.",
  },
  {
    code: "02",
    title: "Neural Computing & BCIs",
    summary:
      "Following foundational advances in brain-computer interfaces and neuro-adaptive digital tools.",
  },
  {
    code: "03",
    title: "Immersive Computing",
    summary:
      "Spatial computing, mixed reality, and persistent virtual environments for work and learning.",
  },
  {
    code: "04",
    title: "Artificial Intelligence",
    summary:
      "Applied reasoning, reliable agentic workflows, and human-centred AI creative systems.",
  },
  {
    code: "05",
    title: "Intelligent Autonomous Systems",
    summary:
      "Context-aware software systems capable of orchestrating multi-step operational goals safely.",
  },
  {
    code: "06",
    title: "Human Augmentation",
    summary:
      "Tools that amplify clarity, memory, creativity, and everyday capability rather than replacing judgement.",
  },
] as const;

const MATURITY_STAGES = [
  {
    label: "Research Interests",
    count: "6 Focus Areas",
    status: "Open exploration",
    active: true,
    note: "Curated domains guiding reading, technical evaluation, and future experimentation.",
  },
  {
    label: "Active Research",
    count: "None published yet",
    status: "Upcoming",
    active: false,
    note: "Reserved for formal internal study tracks once initiated and documented.",
  },
  {
    label: "Experimental Prototypes",
    count: "Internal only",
    status: "Upcoming",
    active: false,
    note: "Interactive proofs of concept will appear here only when ready for public review.",
  },
  {
    label: "Published Research",
    count: "0 papers",
    status: "Upcoming",
    active: false,
    note: "No peer-reviewed papers or external publications claimed at this stage.",
  },
  {
    label: "Commercialised Technology",
    count: "Graduates to Technologies",
    status: "Pathway",
    active: false,
    note: "Validated software ideas graduate into Daydream Technologies products.",
  },
] as const;

export default function LabsPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${siteConfig.siteUrl}/` },
      { "@type": "ListItem", position: 2, name: "Labs", item: `${siteConfig.siteUrl}/labs/` },
    ],
  };

  return (
    <div
      className="bg-[#07080E] text-white"
      style={{
        backgroundImage:
          "radial-gradient(90% 42% at 80% 0%, rgba(124, 92, 250, 0.2) 0%, rgba(124, 92, 250, 0.06) 38%, rgba(7, 8, 14, 0) 74%)",
      }}
    >
      {/* Experimental Editorial Hero with Restrained 3D Focal Visual */}
      <section
        data-track-section="labs_hero"
        data-track-label="Labs Hero"
        className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10 pt-14 pb-16 lg:pt-20 lg:pb-24"
      >
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7 space-y-6">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#C4B5FD]">
              Daydream Labs · Research Initiative
            </p>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[64px] font-extrabold tracking-[-0.036em] leading-[1.02] text-white">
              Exploring what&apos;s possible<span className="text-[#A78BFA]">.</span>
            </h1>

            <p className="text-base sm:text-xl leading-relaxed text-[#B6BAC2]">
              Daydream Labs is our long-term research and development initiative
              exploring emerging technologies and new ways for humans to interact
              with the digital and physical world.
            </p>

            <p className="max-w-2xl rounded-2xl border border-white/12 bg-white/[0.03] px-5 py-4 text-[13.5px] leading-relaxed text-[#9CA3AF]">
              <strong className="text-white">Transparency note:</strong> Daydream
              Labs is currently in its foundational exploration phase. The areas
              below represent active research interests, not claimed patents,
              clinical hardware, laboratory facilities, or published breakthroughs.
            </p>
          </div>

          <div className="lg:col-span-5 flex justify-center">
            <LabsAmbientOrb />
          </div>
        </div>
      </section>

      {/* 6 Research Interests */}
      <section
        data-track-section="labs_interests"
        data-track-label="Labs Research Interests"
        className="border-t border-white/10 bg-[#0A0C16] py-14 lg:py-22"
      >
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10 space-y-10">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#C4B5FD]">
              Research Interests
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] text-white">
              Six frontiers we study closely.
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {RESEARCH_INTERESTS.map((area, idx) => (
              <Reveal
                key={area.code}
                delayMs={idx * 50}
                className="rounded-3xl border border-white/10 bg-white/[0.03] p-7 space-y-3 transition-colors hover:border-[#7C5CFA]/60"
              >
                <span className="text-xs font-bold tracking-[0.18em] text-[#C4B5FD]">
                  {area.code}
                </span>
                <h3 className="font-display text-xl font-bold text-white">
                  {area.title}
                </h3>
                <p className="text-[14.5px] leading-relaxed text-[#9CA3AF]">
                  {area.summary}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Research Maturity Model */}
      <section
        data-track-section="labs_maturity"
        data-track-label="Labs Maturity Model"
        className="border-t border-white/10 bg-[#07080E] py-14 lg:py-22"
      >
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10 space-y-10">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#C4B5FD]">
              Lifecycle Framework
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] text-white">
              How ideas mature inside Labs.
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-5">
            {MATURITY_STAGES.map((stage, idx) => (
              <div
                key={stage.label}
                className={`rounded-2xl border p-5 space-y-2.5 ${
                  stage.active
                    ? "border-[#7C5CFA]/50 bg-[#0E0B1D] shadow-[0_12px_28px_-18px_rgba(124,92,250,0.45)]"
                    : "border-white/10 bg-white/[0.02]"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold text-[#C4B5FD]">
                    0{idx + 1}
                  </span>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.1em] text-[#9CA3AF]">
                    {stage.status}
                  </span>
                </div>
                <h3 className="font-display text-base font-bold text-white">
                  {stage.label}
                </h3>
                <p className="text-xs font-semibold text-[#A78BFA]">
                  {stage.count}
                </p>
                <p className="text-[12.5px] leading-relaxed text-[#9CA3AF]">
                  {stage.note}
                </p>
              </div>
            ))}
          </div>

          <div className="pt-4 flex flex-wrap items-center gap-4">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 rounded-full bg-[#7C5CFA] px-7 py-3.5 text-[15px] font-semibold text-white hover:bg-[#6B47F5] transition-colors min-h-[50px]"
            >
              <span>Discuss a research collaboration</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              href="/technologies"
              className="inline-flex items-center gap-2 rounded-full border border-white/18 bg-white/[0.04] px-6 py-3.5 text-[15px] font-semibold text-white hover:border-white/35 transition-colors min-h-[50px]"
            >
              <span>View Technologies</span>
            </Link>
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
    </div>
  );
}
