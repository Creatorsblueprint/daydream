import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { servicesData } from "@/data/services";
import { ServiceIcon, type ServiceIconKey } from "@/components/branding/ServiceIcons";
import { FinalCta } from "@/components/sections/FinalCta";

export const metadata: Metadata = {
  title: "Websites, Apps & AI Software Services in Dubai, UAE",
  description:
    "Daydream by CreatorsBlueprint builds custom websites, iOS & web apps, SaaS platforms, AI infrastructure, and business automation for founders and companies across Dubai, UAE, and worldwide.",
  alternates: {
    canonical: "/services/",
  },
  openGraph: {
    title: `Websites, Apps & AI Software Services | ${siteConfig.fullName}`,
    description:
      "Custom websites, mobile apps, SaaS engineering, and AI infrastructure built in Dubai, UAE.",
    url: "/services/",
    type: "website",
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: "Daydream Services | Websites, Apps & AI Infrastructure in Dubai, UAE",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Websites, Apps & AI Software Services | ${siteConfig.fullName}`,
    description:
      "Custom websites, mobile apps, SaaS engineering, and AI infrastructure built in Dubai, UAE.",
    images: [siteConfig.ogImage],
  },
};

const SERVICE_DETAILS: Record<
  ServiceIconKey,
  {
    headline: string;
    deliverables: string[];
    exampleSlug?: string;
    exampleLabel?: string;
  }
> = {
  websites: {
    headline:
      "Custom editorial websites, founder flagships, and conversion-focused storefronts built from scratch, never generic templates.",
    deliverables: [
      "Bespoke UI/UX design & mobile-first responsive engineering",
      "Technical SEO, structured schema, and sub-second page speed",
      "Digital product storefronts, editorial blogs & booking flows",
    ],
    exampleSlug: "asim-swati",
    exampleLabel: "See Asim Swati redesign",
  },
  apps: {
    headline:
      "Native iOS and cross-platform web applications designed for daily clarity, fluid gestures, and App Store readiness.",
    deliverables: [
      "iOS & mobile app design, prototyping & production builds",
      "Interactive timelines, vaults, health & consumer experiences",
      "App Store submission assets, onboarding & subscription flows",
    ],
    exampleSlug: "curiousme",
    exampleLabel: "See CuriousMe iOS app",
  },
  software: {
    headline:
      "End-to-end SaaS platforms, creator portals, and tailored internal software engineered around how your business operates.",
    deliverables: [
      "Multi-tenant SaaS architecture, authentication & billing",
      "Custom client dashboards, booking engines & analytics",
      "Scalable APIs and clean, maintainable cloud infrastructure",
    ],
    exampleSlug: "cb-studio",
    exampleLabel: "See CB Studio SaaS",
  },
  ai: {
    headline:
      "Production AI infrastructure, custom LLM workflows, and intelligent assistants that turn proprietary knowledge into live products.",
    deliverables: [
      "Custom AI assistants, interactive agents & RAG pipelines",
      "AI-powered content, product & workflow generation engines",
      "Model orchestration, structured outputs & latency optimization",
    ],
    exampleSlug: "creati-ai",
    exampleLabel: "See Creati AI",
  },
  automation: {
    headline:
      "Automated scheduling, email marketing pipelines, CRM integrations, and operational tooling that remove manual busywork.",
    deliverables: [
      "End-to-end email broadcast & subscriber lifecycle workflows",
      "1:1 booking, calendar sync & automated lead capture",
      "Webhook pipelines connecting your site, CRM & analytics",
    ],
    exampleSlug: "cb-studio",
    exampleLabel: "Explore studio automation",
  },
  growth: {
    headline:
      "Search architecture, generative AI visibility, and analytics instrumentation so high-intent clients find and convert.",
    deliverables: [
      "Technical SEO, JSON-LD schema, XML sitemaps & llms.txt",
      "GA4 conversion events, attribution & funnel tracking",
      "Share-ready OpenGraph previews & Core Web Vitals tuning",
    ],
    exampleSlug: "hajira-khan",
    exampleLabel: "See Hajira Khan platform",
  },
};

const FAQ_ITEMS = [
  {
    q: "What does Daydream by CreatorsBlueprint build?",
    a: "We design and engineer custom websites, iOS and web applications, multi-tenant SaaS platforms, AI infrastructure and assistants, and business automation systems, all tailored to your brand and goals.",
  },
  {
    q: "Where is Daydream based and who do you work with?",
    a: "Daydream by CreatorsBlueprint operates out of Dubai, United Arab Emirates, partnering with founders, creators, advisors, and growth-focused companies across the UAE, Middle East, and worldwide.",
  },
  {
    q: "Can you build custom AI infrastructure or integrate AI into our existing product?",
    a: "Yes. From custom AI product creation workflows (like Creati AI) to automated pipelines, structured LLM integrations, and internal knowledge tools, we engineer reliable AI systems built for production use.",
  },
  {
    q: "How do we start a website, app, or software project with Daydream?",
    a: "Click 'DM us to start' anywhere on the site to message @daydream.bycb directly on Instagram. Tell us what you want to build and we'll scope design, engineering, and launch timeline with you.",
  },
];

export default function ServicesPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_ITEMS.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  return (
    <>
      <section
        data-track-section="services_hero"
        data-track-label="Services Hero"
        className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10 pt-10 pb-12 lg:pt-14 lg:pb-16"
      >
        <div className="max-w-3xl space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#064EF5]">
            Capabilities · Dubai, UAE &amp; Worldwide
          </p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-[56px] font-extrabold tracking-[-0.035em] leading-[1.04] text-[#111111]">
            Websites, apps &amp; AI infrastructure built around your vision
            <span className="text-[#064EF5]">.</span>
          </h1>
          <p className="text-base sm:text-lg leading-relaxed text-[#3A3835]">
            Daydream by CreatorsBlueprint combines creative design, full-stack
            product engineering, and intelligent AI systems under one studio roof
            for founders and brands across the UAE, Middle East, and beyond.
          </p>
        </div>
      </section>

      <section
        data-track-section="services_catalog"
        data-track-label="Services Catalog"
        className="border-t border-[#E2D5C4] bg-[#FFFFFF] py-12 lg:py-20"
      >
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {servicesData.map((service) => {
            const detail = SERVICE_DETAILS[service.id];
            return (
              <article
                key={service.id}
                className="flex flex-col justify-between rounded-3xl border border-[#E2D5C4] bg-[#FAF6F0] p-6 sm:p-7 space-y-5"
              >
                <div className="space-y-4">
                  <ServiceIcon name={service.id} className="w-16 h-16" />
                  <div className="space-y-2">
                    <h2 className="font-display text-2xl font-extrabold tracking-[-0.02em] text-[#111111]">
                      {service.title}
                    </h2>
                    <p className="text-[14.5px] leading-relaxed text-[#3A3835]">
                      {detail.headline}
                    </p>
                  </div>
                  <ul className="space-y-2 border-t border-[#E2D5C4] pt-4 text-[13.5px] text-[#3A3835]">
                    {detail.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#064EF5]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {detail.exampleSlug && (
                  <Link
                    href={`/work/${detail.exampleSlug}`}
                    className="group inline-flex items-center gap-1.5 pt-2 text-sm font-semibold text-[#111111] hover:text-[#064EF5] transition-colors"
                  >
                    <span>{detail.exampleLabel}</span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                )}
              </article>
            );
          })}
        </div>
      </section>

      <section
        data-track-section="services_faq"
        data-track-label="Services FAQ"
        className="border-t border-[#E2D5C4] bg-[#F7F1E7] py-12 lg:py-20"
      >
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10 space-y-8">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#064EF5]">
              FAQ
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] text-[#111111]">
              Common questions
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {FAQ_ITEMS.map((item) => (
              <div
                key={item.q}
                className="rounded-2xl border border-[#E2D5C4] bg-[#FFFFFF] p-6 space-y-2"
              >
                <h3 className="font-display text-lg font-bold text-[#111111]">
                  {item.q}
                </h3>
                <p className="text-[14.5px] leading-relaxed text-[#3A3835]">
                  {item.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FinalCta />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </>
  );
}
