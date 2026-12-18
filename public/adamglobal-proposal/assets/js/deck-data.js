/**
 * DAYDREAM × ADAM GLOBAL — Proposal Deck Data & Presenter Notes
 * Zero em dashes; programmatic commercial verification built in.
 */
window.PROPOSAL_DATA = {
  commercial: {
    currency: 'AED',
    standardTotal: 90000,
    partnershipDiscount: 9000,
    partnershipDiscountPercent: 10,
    finalInvestment: 81000,
    deliverables: [
      {
        num: '01',
        title: 'Discovery, Technical Audit & Information Architecture',
        shortSummary: '100+ page audit, competitor benchmark, sitemap & scoping',
        amount: 7000,
        includes: [
          'Comprehensive website audit across structure, performance, SEO and analytics',
          'Full existing page inventory across the reported 100+ WordPress pages',
          'Competitor benchmarking and user journey review',
          'Service categorization and streamlined information architecture',
          'Technical discovery and production requirements validation',
        ],
        note: 'Establishes exact final page counts and redirects before build begins.',
      },
      {
        num: '02',
        title: 'Custom UI/UX Design',
        shortSummary: 'Design system, desktop, tablet & independent mobile UX',
        amount: 13000,
        includes: [
          'Custom ADAM Global visual design system (typography, colour, motion)',
          'Independently designed desktop and dedicated mobile experiences',
          'Tablet viewport adaptations across all key templates',
          'Reusable page patterns for services, free zones and insights',
          'Purposeful motion choreography and interactive user journeys',
        ],
        note: 'Follows approved Daydream direction previewed in the working prototype.',
      },
      {
        num: '03',
        title: 'Complete WordPress Development',
        shortSummary: 'Lightweight custom theme, EN/AR RTL, booking & security',
        amount: 19000,
        includes: [
          'Full WordPress redevelopment keeping your internal team in control',
          'Lightweight block-based custom theme built for speed and maintainability',
          'Reusable service, free zone and resource templates',
          'Interactive homepage pathways, comparison tables and booking system integration',
          'English and Arabic (RTL) bilingual implementation and security hardening',
        ],
        note: 'Retains WordPress familiarity, editor autonomy and full content ownership.',
      },
      {
        num: '04',
        title: 'Content Audit, Restructuring & Migration',
        shortSummary: 'Restructuring existing pages, media explainers & resource hub',
        amount: 11000,
        includes: [
          'Complete inventory, editorial review and restructuring of existing pages',
          'Improved readability with progressive disclosure on dense service pages',
          'Approved content migration preserving valuable information',
          'Homepage brand-led hero video and priority service explainer assets',
          'FAQs, case studies structure and gated downloadable resource hub',
        ],
        note: 'Net-new copy follows agreed brief responsibilities; client supplies source facts.',
      },
      {
        num: '05',
        title: 'Intelligent Advisory Tools & Business Calculators',
        shortSummary: 'All 6 interactive planning & assessment tools connected to leads',
        amount: 13000,
        includes: [
          'Business Setup Cost Calculator (5-step guided flow & breakdown)',
          'Free Zone Recommendation Tool & Business Activity / Licence Finder',
          'Visa & Immigration Cost Estimator & Mainland vs Free Zone Assessment',
          'Corporate Tax & Golden Visa Eligibility Assessments',
          'Tool-specific results and direct calculator-to-enquiry handoff',
        ],
        note: 'All calculation schedules and eligibility logic require ADAM Global fee sign-off.',
      },
      {
        num: '06',
        title: 'ADAM AI',
        shortSummary: 'Brand Intelligence identity, knowledge retrieval & handover',
        amount: 10000,
        includes: [
          'Proprietary ADAM AI Brand Intelligence interface and launcher',
          'Dedicated desktop conversational panel and mobile sheet experience',
          'Integration with an approved, maintainable ADAM Global knowledge base',
          'Context-aware service guidance and calculator recommendations',
          'Direct contextual enquiry and human / WhatsApp advisor handover',
        ],
        note: 'Third-party AI API usage fees are billed separately at cost.',
      },
      {
        num: '07',
        title: 'Zoho CRM & Contextual Lead Management',
        shortSummary: 'Automated lead routing, attribution & WhatsApp connection',
        amount: 6000,
        includes: [
          'Direct Zoho CRM integration across forms, tools, chatbot and bookings',
          'Shared contextual enquiry architecture with zero repeated questions',
          'Automatic carryover of calculator selections into lead records',
          'WhatsApp click-to-chat and structured service classification',
          'Automated lead routing to the designated Dubai advisory desk',
        ],
        note: 'Zoho CRM and WhatsApp Business API subscriptions are not included.',
      },
      {
        num: '08',
        title: 'SEO, AEO, Analytics & Performance Optimization',
        shortSummary: 'Rankings protection, AI search visibility, GA4 & Core Web Vitals',
        amount: 6000,
        includes: [
          'Technical SEO, URL inventory and complete 301 redirect mapping',
          'Metadata review, hreflang (EN/AR) and structured schema markup',
          'Answer Engine Optimization (AEO) for AI search citations',
          'GA4, GTM event conversion tracking and Looker Studio dashboards',
          'Caching, image optimization, CDN and Core Web Vitals tuning',
        ],
        note: 'Search rankings and AI citations depend on market signals and are not guaranteed.',
      },
      {
        num: '09',
        title: 'Quality Assurance, Deployment, Training & Support',
        shortSummary: 'Cross-device QA, team training, handover & 3-month care',
        amount: 5000,
        includes: [
          'Comprehensive desktop, laptop, tablet and mobile functional QA',
          'Accessibility, bilingual RTL layout review and UAT resolution',
          'Controlled go-live deployment and post-launch monitoring',
          'Hands-on WordPress editor training and documentation',
          'Three months of included post-launch maintenance and technical support',
        ],
        note: 'Hosting, domain renewals and optional ongoing retainers beyond 3 months are separate.',
      },
    ],
  },

  slides: [
    { id: 1, title: 'Built for your next move.' },
    { id: 2, title: 'The expertise is already there.' },
    { id: 3, title: 'A smarter customer journey.' },
    { id: 4, title: 'A new digital experience.' },
    { id: 5, title: 'Credibility, brought to life.' },
    { id: 6, title: 'Information without complexity.' },
    { id: 7, title: 'Make your next move.' },
    { id: 8, title: 'Meet ADAM AI.' },
    { id: 9, title: 'Designed to convert.' },
    { id: 10, title: 'What we will deliver.' },
    { id: 11, title: 'From vision to reality.' },
    { id: 12, title: 'Our next chapter.' },
  ],
};

// Programmatic Commercial Integrity Self-Check
(() => {
  const { deliverables, standardTotal, partnershipDiscount, finalInvestment } = window.PROPOSAL_DATA.commercial;
  const computedSum = deliverables.reduce((acc, d) => acc + d.amount, 0);
  if (computedSum !== standardTotal) {
    throw new Error(`Commercial total mismatch: sum=${computedSum} vs expected=${standardTotal}`);
  }
  if (standardTotal - partnershipDiscount !== finalInvestment) {
    throw new Error('Commercial discount calculation mismatch');
  }
  window.PROPOSAL_DATA.commercial.verified = true;
})();
