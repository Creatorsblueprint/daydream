# Daydream Website Launch Checklist & Remaining Requirements

Items intentionally kept configurable or awaiting final sign-off prior to production launch:

1. **Booking Calendar Integration (`src/config/booking.ts`)**
   - Set `NEXT_PUBLIC_BOOKING_URL` (e.g. Cal.com or Calendly link) in production environment variables, or connect `src/components/interactive/BookingForm.tsx` submissions to your CRM/email webhook.
2. **Production Domain & Canonical Metadata (`src/config/site.ts`)**
   - Set `NEXT_PUBLIC_SITE_URL` to the confirmed Daydream production domain so `metadataBase`, `sitemap.xml`, and `robots.txt` emit final canonical URLs.
3. **Contact Email & Social Links (`src/config/site.ts`)**
   - Populate `contactEmail` and `instagramUrl` once confirmed; `Footer.tsx` renders them automatically when non-null.
4. **Analytics Tracking (`src/config/site.ts` & `src/components/analytics/AnalyticsSlot.tsx`)**
   - Set `NEXT_PUBLIC_GA_MEASUREMENT_ID` when the production analytics property is ready.
5. **Remaining Portfolio Assets & Approval Requirements**
   - **CB Studio Authenticated Dashboard & Analytics**: Interactive 1-on-1 Bookings, Email Marketing, Digital Product Studio, and fanned mini-site previews are live using approved captures and product workflows; optionally add seeded demo captures of live creator analytics if desired.
   - **Verified Client Performance Metrics**: Currently only verified public/site-stated figures are displayed (e.g., Hajira Khan's published reach, Asim Swati's published experience, Dr. Anuraag's published milestones, CB Studio's plan & theme counts, CuriousMe's published iOS features). Add revenue, traffic, or conversion metrics only with written client approval.
   - **What If? by Daydream** (`isPublished: false`): Set `isPublished: true` on future concept entries when ready to launch the speculative concept series.
6. **Master SVG Review**
   - Confirm exported brand SVGs in `public/brand/logos/` match final production master vector files if updated Illustrator exports are supplied.
