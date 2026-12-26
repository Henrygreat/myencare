# myencare.com — EnCare Marketing Website

Public marketing and SEO website for **EnCare** (`https://myencare.com`), connecting UK domiciliary care providers to the live web app at `https://app.myencare.com`.

## Pages Included
- `/` — Home page with interactive 4-tab EnCare Workspace Preview, switching comparison, onboarding flow & `FAQPage` JSON-LD
- `/features/rostering` — Smart Rota & 7-Day Staff Matrix SEO landing page
- `/features/emar` — Digital eMAR & Controlled Drugs SEO landing page
- `/features/call-monitoring` — Live GPS Electronic Call Monitoring (ECM) SEO landing page
- `/features/cqc-compliance` — CQC Compliance, Care Plans & Body Maps SEO landing page
- `/pricing` — Interactive carer-count pricing estimator & annual/monthly toggle
- `/security` — UK GDPR, multi-tenant isolation & RBAC overview
- `/guides` & `/guides/[slug]` — 4 UK domiciliary care SEO guides with `Article` + `BreadcrumbList` JSON-LD
- `/contact` — Book a Demo form (`POST /api/demo-request`, optional Resend email forwarding)
- `/privacy`, `/terms`, `/robots.txt`, `/sitemap.xml`, `/manifest.webmanifest`, `/opengraph-image`, `/twitter-image`

## Environment Variables (Optional)
- `NEXT_PUBLIC_SITE_URL=https://myencare.com`
- `NEXT_PUBLIC_APP_URL=https://app.myencare.com`
- `RESEND_API_KEY` (optional — forwards demo requests by email)
- `DEMO_NOTIFY_EMAIL` (optional — recipient address for demo requests)
- `EMAIL_FROM` (optional — e.g. `EnCare <notifications@myencare.com>`)

## Deploying to Coolify or Vercel
- **Coolify:** Point a new application to this repo/folder using the included `Dockerfile` (port `3000`) and attach domains `myencare.com` and `www.myencare.com`.
- **Vercel:** Import the repo directly — Next.js 16 is auto-detected with zero extra configuration.
