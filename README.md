# Restech — Event Website

Next.js (App Router) + Tailwind CSS v4 + Supabase, deployed on **Cloudflare Workers** (OpenNext).
Spec: "PRD — Restech Expo Platform" (Claude Docs). This repo is Release 1 (event site + lead form + directory + media hub).

## Deploy (Cloudflare)
```bash
npm run preview                                   # build + run on the Workers runtime locally
npx wrangler secret put SUPABASE_SERVICE_ROLE_KEY # once
npm run deploy                                    # build + deploy to Cloudflare
```
Set `SUPABASE_URL` in `wrangler.jsonc` (vars). Before pointing www.restechexpo.com at the Worker:
check Cloudflare → Security → Bots so AI crawlers are not blocked (see `src/app/robots.ts`).

## Release 1 additions
| Area | Routes | Data |
|---|---|---|
| Exhibitor directory | `/exhibitors`, `/exhibitors/category/[slug]`, `/exhibitors/[slug]`, `/products/[slug]` | `organizations`, `event_exhibitors`, `products` |
| RFQ (request a quote) | form on exhibitor/product pages → `POST /api/rfq` | `rfq_inquiries` |
| Media hub | `/insights`, `/insights/[pillar]`, `/insights/[pillar]/[slug]` | `articles`, `authors` |
| Japan Pavilion | `/japan-pavilion` (EN + JA) | — |
| SEO / AI search | `/sitemap.xml`, `/robots.txt`, `/llms.txt`, JSON-LD (Organization, WebSite, ExhibitionEvent, BreadcrumbList, Product, Article, FAQPage) | — |
| Odoo URL redirects | `next.config.ts` | — |

Run `supabase/migrations/0002_directory_media.sql` after `0001`. Directory and article rows are entered
in the back office (PenguinX Event); only `published` rows appear on the site.

The information architecture follows a standard trade-show pattern (5-section mega menu,
dual Register / Book-a-Stand CTAs, gated brochure). All copy, branding and design are original.

## Quick start
```bash
npm install
cp .env.example .env.local   # fill in Supabase URL + service role key
npm run dev
```

## Where to edit
| What | File |
|---|---|
| Event name, dates, venue, stats, menu, segments, FAQ | `src/lib/site.ts` |
| Secondary info pages (about, sponsorship, visa…) | `src/lib/pages.ts` |
| Form dropdown options | `src/lib/options.ts` |
| Homepage | `src/app/page.tsx` |
| Brand colours | `src/app/globals.css` (`@theme`) |

Search the code for `TODO` to find placeholders (dates, venue, stats, testimonials, sponsors, brochure PDF).

## Registration → Supabase
| Form | Route | API | Table |
|---|---|---|---|
| Visitor registration | `/register` | `POST /api/register` | `visitors` |
| Exhibitor enquiry | `/book-a-stand` | `POST /api/exhibitor-lead` | `exhibitor_leads` |
| Brochure download / newsletter | `/brochure`, footer | `POST /api/subscribe` | `subscribers` |

1. Run `supabase/migrations/0001_registrations.sql` in the Supabase SQL editor (or `supabase db push`).
2. Set `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` (server-side only).

Security: inserts happen only on the server with the service-role key. RLS is enabled with no
public policies, so the public anon key cannot read or write any registration data.
Spam: a honeypot field is included; add Cloudflare Turnstile before launch.

## Roadmap
- [ ] Confirmation email + QR badge (Resend) for visitors
- [ ] Sales notification on new exhibitor lead (DB webhook → email/LINE)
- [ ] Staff admin: lists, CSV export, check-in scanner (Supabase Auth)
- [ ] Thai language version
- [ ] Paid tickets (Omise) if required


## Languages (Thai-first, Dec 2026)

- Thai pages live at the root (`/why-visit`), English under `/en` (`/en/why-visit`). Every page is in `src/app/[lang]/`.
- `next.config.ts` rewrites root URLs to `/th/...` internally; `/th/...` 301s to the root, so each page has one Thai URL.
- Copy is bilingual in `src/lib/site.ts`, `src/lib/pages.ts`, `src/lib/categories.ts`; use `t()`, `tt()` and `lp()` from `src/lib/i18n.ts` in server components (call `initLang(params)` first in every page and `generateMetadata`).
- Category hubs (`/exhibitors/category/<slug>`) carry buying-guide copy from `src/content/hubs.ts`; the old `/segments/*` pages 301 to them.
- Articles have one language (`articles.lang`). Run `supabase/migrations/0003_thai_first.sql`.
- Event listing facts for external calendars: `docs/event-listing.md`.
