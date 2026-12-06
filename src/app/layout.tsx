import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Manrope } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/config/site";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AnalyticsSlot } from "@/components/analytics/AnalyticsSlot";
import { MotionProvider } from "@/components/providers/MotionProvider";
import { InstagramDmToast } from "@/components/interactive/InstagramDmToast";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: `${siteConfig.name} | Website, App & AI Software Studio in Dubai, UAE`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.fullName, url: siteConfig.siteUrl }],
  creator: siteConfig.fullName,
  publisher: siteConfig.parentName,
  category: "technology",
  keywords: [
    "Daydream",
    "Daydream UAE",
    "CreatorsBlueprint",
    "creative technology studio Dubai",
    "website development company Dubai",
    "web design agency UAE",
    "mobile app development Dubai",
    "app development company UAE",
    "custom software development UAE",
    "SaaS product studio Dubai",
    "AI software development Dubai",
    "AI infrastructure UAE",
    "AI automation agency Middle East",
  ],
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/icon-48.png", sizes: "48x48", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    shortcut: "/favicon.ico",
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    title: `${siteConfig.fullName}: ${siteConfig.tagline}`,
    description: siteConfig.description,
    url: "/",
    type: "website",
    locale: "en_US",
    siteName: siteConfig.fullName,
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: siteConfig.ogImageAlt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.fullName}: ${siteConfig.tagline}`,
    description: siteConfig.description,
    images: [siteConfig.ogImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        name: siteConfig.fullName,
        alternateName: siteConfig.name,
        url: siteConfig.siteUrl,
        logo: `${siteConfig.siteUrl}/icon-512.png`,
        parentOrganization: {
          "@type": "Organization",
          name: siteConfig.parentName,
          url: siteConfig.parentUrl,
        },
        ...(siteConfig.contactEmail ? { email: siteConfig.contactEmail } : {}),
        ...(siteConfig.instagramUrl ? { sameAs: [siteConfig.instagramUrl] } : {}),
      },
      {
        "@type": "WebSite",
        name: siteConfig.fullName,
        url: siteConfig.siteUrl,
      },
      {
        "@type": "ProfessionalService",
        name: siteConfig.fullName,
        url: siteConfig.siteUrl,
        image: `${siteConfig.siteUrl}${siteConfig.ogImage}`,
        logo: `${siteConfig.siteUrl}/icon-512.png`,
        description: siteConfig.description,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Dubai",
          addressCountry: "AE",
        },
        areaServed: ["Dubai", "United Arab Emirates", "Middle East", "Worldwide"],
        serviceType: [
          "Website Design & Development",
          "Mobile & Web Applications",
          "Custom Software & SaaS Platforms",
          "AI Infrastructure & Intelligent Systems",
          "Business Workflow Automation",
          "SEO & Digital Growth",
        ],
      },
    ],
  };

  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${manrope.variable} h-full antialiased`}
    >
      <body
        suppressHydrationWarning
        className="min-h-full flex flex-col bg-[#F7F1E7] text-[#111111]"
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-[#064EF5] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#FFFFFF]"
        >
          Skip to content
        </a>

        <MotionProvider>
          <Navbar />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
          <InstagramDmToast />
        </MotionProvider>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <AnalyticsSlot />
      </body>
    </html>
  );
}
