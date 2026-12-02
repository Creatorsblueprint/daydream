import Script from "next/script";
import { siteConfig } from "@/config/site";

/**
 * Renders Google Analytics / GA4 only when NEXT_PUBLIC_GA_MEASUREMENT_ID
 * is explicitly configured at build/deploy time.
 */
export function AnalyticsSlot() {
  const id = siteConfig.analytics.measurementId;
  if (!id) return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${id}`}
        strategy="afterInteractive"
      />
      <Script id="daydream-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${id}');
        `}
      </Script>
    </>
  );
}
