-- Thai-first site (Dec 2026): Thai at the root URL, English under /en.

-- Articles are written in one language. Thai articles: /insights/<pillar>/<slug>; English: /en/insights/...
alter table public.articles add column if not exists lang text not null default 'th' check (lang in ('th', 'en'));
-- Optional link to the same article in the other language (adds hreflang between the pair).
alter table public.articles add column if not exists translation_slug text;
create index if not exists articles_lang_idx on public.articles (lang, status, published_at desc);

-- Products get a Thai description like organizations already have (organizations.description_th).
alter table public.products add column if not exists description_th text;

-- New directory category "franchise" (restaurant franchise brands). category_slugs is free text[],
-- so no enum change is needed; this keeps the category list documented next to the data.
comment on column public.organizations.category_slugs is
  'pos, robot, marketing-technology, fintech-banking, equipment, food-supplier, packaging, franchise, cafe-solution, oem, waste-solution, service — see src/lib/categories.ts';

-- Language the visitor / lead used on the site, so follow-up emails go out in the same language.
alter table public.visitors add column if not exists lang text check (lang in ('th', 'en'));
alter table public.exhibitor_leads add column if not exists lang text check (lang in ('th', 'en'));
