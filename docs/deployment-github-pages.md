# GitHub Pages Deployment & Hostinger DNS Guide (`daydream.ae`)

This project builds cleanly as a static Next.js export (`output: "export"`, `trailingSlash: true`) and deploys automatically to GitHub Pages via `.github/workflows/deploy.yml`.

---

## 1. Hostinger DNS Records (`daydream.ae`)

Log in to **Hostinger hPanel → Domains → `daydream.ae` → DNS / Nameservers → Manage DNS Records**.

First, remove any existing default Hostinger parking `A`, `AAAA`, or `CNAME` records on `@` or `www` so they do not conflict with GitHub Pages.

Add the following DNS records:

| Type | Name / Host | Value / Points To | TTL | Purpose |
| --- | --- | --- | --- | --- |
| `A` | `@` | `185.199.108.153` | `3600` (or Auto) | GitHub Pages apex IPv4 |
| `A` | `@` | `185.199.109.153` | `3600` | GitHub Pages apex IPv4 |
| `A` | `@` | `185.199.110.153` | `3600` | GitHub Pages apex IPv4 |
| `A` | `@` | `185.199.111.153` | `3600` | GitHub Pages apex IPv4 |
| `AAAA` | `@` | `2606:50c0:8000::153` | `3600` | GitHub Pages apex IPv6 |
| `AAAA` | `@` | `2606:50c0:8001::153` | `3600` | GitHub Pages apex IPv6 |
| `AAAA` | `@` | `2606:50c0:8002::153` | `3600` | GitHub Pages apex IPv6 |
| `AAAA` | `@` | `2606:50c0:8003::153` | `3600` | GitHub Pages apex IPv6 |
| `CNAME` | `www` | `creatorsblueprint.github.io` | `3600` | Redirect `www.daydream.ae` → `daydream.ae` |

> **Important**: Keep existing `MX`, `TXT` (SPF/DKIM/DMARC), or email records untouched if email is hosted on `daydream.ae`.

---

## 2. GitHub Repository Pages Configuration

1. Push the repository changes (`.github/workflows/deploy.yml`, `public/CNAME`, `public/.nojekyll`) to `master` (or `main`) on `Creatorsblueprint/daydream`.
2. In GitHub, open **Settings → Pages**:
   - Under **Build and deployment → Source**, select **GitHub Actions**.
3. Wait for the **Deploy Next.js site to GitHub Pages** action in the **Actions** tab to finish green.
4. Back in **Settings → Pages → Custom domain**:
   - Enter `daydream.ae` and click **Save** (this also aligns with `public/CNAME` included in `out/`).
   - Once Hostinger DNS propagates and GitHub completes the TLS certificate check, enable **Enforce HTTPS**.

---

## 3. Post-Launch SEO & Share Preview Checklist

- **Sitemap & Robots**:
  - Verify `https://daydream.ae/robots.txt` points to `https://daydream.ae/sitemap.xml`.
  - Submit `https://daydream.ae/sitemap.xml` in **Google Search Console** (verify domain ownership via DNS `TXT` record in Hostinger).
- **Social Share Cards (`og:image` / `twitter:image`)**:
  - Main site share card: `https://daydream.ae/og-image.png` (`1200×630` PNG)
  - Case studies share cards: `https://daydream.ae/og/<slug>.png` (`cb-studio`, `creati-ai`, `asim-swati`, `hajira-khan`, `busy-avocado`, `dr-anuraag`, `curiousme`)
  - Validate live previews after launch using Facebook Sharing Debugger, LinkedIn Post Inspector, and X/OpenGraph checkers.
