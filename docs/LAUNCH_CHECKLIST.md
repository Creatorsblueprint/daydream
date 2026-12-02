# Daydream Website Launch Checklist & Outstanding Dependencies

Items intentionally kept uninvented / configurable prior to production launch:

1. **Booking Calendar Integration (`src/config/booking.ts`)**
   - Set `NEXT_PUBLIC_BOOKING_URL` (e.g. Cal.com or Calendly link) in production environment variables, or wire `/book` form submissions in `src/components/interactive/BookingForm.tsx` to your preferred CRM/webhook.
2. **Production Domain & Canonical Metadata (`src/config/site.ts`)**
   - Set `NEXT_PUBLIC_SITE_URL` to the confirmed Daydream production domain (e.g. `https://daydream.studio` or subdomain) so `metadataBase`, `sitemap.xml`, and `robots.txt` emit final canonical URLs.
3. **Contact Email & Social Links (`src/config/site.ts`)**
   - Populate `contactEmail` and `instagramUrl` once confirmed; `Footer.tsx` renders them automatically when non-null.
4. **Analytics Tracking (`src/config/site.ts` & `src/components/analytics/AnalyticsSlot.tsx`)**
   - Set `NEXT_PUBLIC_GA_MEASUREMENT_ID` when the production analytics property is ready.
5. **Authenticated & Pending Portfolio Assets (`src/data/projects.ts`)**
   - **CB Studio**: Add authenticated dashboard, mini-site editor, product creation, email marketing, and analytics screenshots using demo/anonymised data.
   - **Creati AI**: Add authenticated interface captures and confirm which beta capabilities are ready for launch wording.
   - **Before/After Comparisons**: Supply verified historical screenshots for Asim Swati, Hajira Khan, or Busy Avocado and attach via `project.beforeAfter` (renders `BeforeAfterSlider` automatically).
   - **Busy Avocado**: Mount local repository to confirm brief, deliverables, and screenshots.
   - **CuriousMe**: Confirm client sign-off and supply anonymised mobile screenshots.
   - **Verified Metrics**: Add verified traffic, SEO, or conversion metrics to `verifiedFacts` only after confirming exact numbers.
6. **Master SVG Review**
   - Confirm exported brand SVGs in `public/brand/logos/` match final production vector files from the brand designer if master Illustrator exports become available.
