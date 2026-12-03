-- Restech: directory (exhibitors, products), media hub (articles), RFQ inquiries,
-- and extra exhibitor-lead fields from the PRD.
-- Writes happen only from the server (service role) or the PenguinX Event back office.
-- Public reads are allowed only for published rows (policies below), so the site could later
-- read with the anon key as well.

-- Events -------------------------------------------------------------------------
create table if not exists public.events (
  id            uuid primary key default gen_random_uuid(),
  slug          text not null unique,               -- e.g. restech-2027
  name          text not null,
  edition_year  int  not null,
  start_date    date not null,
  end_date      date not null,
  venue         text,
  site_domain   text                                -- restechexpo.com, cafcon…, damn…
);
insert into public.events (slug, name, edition_year, start_date, end_date, venue, site_domain)
values
  ('restech-2026', 'Restech 2026', 2026, '2026-08-27', '2026-08-29', 'IMPACT Exhibition Center, Muang Thong Thani', 'restechexpo.com'),
  ('restech-2027', 'Restech 2027', 2027, '2027-08-26', '2027-08-28', 'IMPACT Exhibition Center, Muang Thong Thani', 'restechexpo.com')
on conflict (slug) do nothing;
alter table public.events enable row level security;
create policy "events are public" on public.events for select using (true);

-- Organizations (one row per company, shared across events) -----------------------
create table if not exists public.organizations (
  id              uuid primary key default gen_random_uuid(),
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now(),
  slug            text not null unique,
  name            text not null,
  name_th         text,
  country         text,
  website         text,
  logo_url        text,
  description     text,
  description_th  text,
  category_slugs  text[] not null default '{}',     -- see src/lib/directory.ts categories
  published       boolean not null default false     -- quality gate: description ≥150 words, ≥3 images
);
create index if not exists organizations_categories_idx on public.organizations using gin (category_slugs);
alter table public.organizations enable row level security;
create policy "published organizations are public" on public.organizations for select using (published);

-- Participation per event (booth, pavilion) --------------------------------------
create table if not exists public.event_exhibitors (
  event_id         uuid not null references public.events(id) on delete cascade,
  organization_id  uuid not null references public.organizations(id) on delete cascade,
  booth_no         text,
  zone             text,
  pavilion         text,                            -- 'Japan Pavilion', 'Global Pavilion'
  package          text,
  published        boolean not null default false,
  primary key (event_id, organization_id)
);
alter table public.event_exhibitors enable row level security;
create policy "published participations are public" on public.event_exhibitors for select using (published);

-- Products ----------------------------------------------------------------------
create table if not exists public.products (
  id                 uuid primary key default gen_random_uuid(),
  created_at         timestamptz not null default now(),
  updated_at         timestamptz not null default now(),
  organization_id    uuid not null references public.organizations(id) on delete cascade,
  organization_slug  text not null,                 -- denormalised for simple filtering
  slug               text not null unique,
  name               text not null,
  category_slug      text,
  description        text,
  images             text[] not null default '{}',  -- R2 / Cloudflare Images URLs (max 6)
  specs              jsonb  not null default '{}',  -- {"Capacity": "20 L", ...}
  price_range        text,
  published          boolean not null default false
);
create index if not exists products_org_idx on public.products (organization_slug);
alter table public.products enable row level security;
create policy "published products are public" on public.products for select using (published);

-- Request-for-quotation from directory pages ---------------------------------------
create table if not exists public.rfq_inquiries (
  id                 uuid primary key default gen_random_uuid(),
  created_at         timestamptz not null default now(),
  organization_slug  text not null,
  product_slug       text,
  name               text not null,
  company            text not null,
  email              text not null,
  phone              text,
  branches           text,
  message            text not null,
  consent_share      boolean not null default false,  -- consent to forward details to the exhibitor
  delivered_at       timestamptz                      -- set when the email to the exhibitor is sent
);
alter table public.rfq_inquiries enable row level security;  -- no public policies

-- Media hub ---------------------------------------------------------------------
create table if not exists public.authors (
  id      uuid primary key default gen_random_uuid(),
  slug    text not null unique,
  name    text not null,
  title   text,
  bio     text,
  photo_url text
);
alter table public.authors enable row level security;
create policy "authors are public" on public.authors for select using (true);

create table if not exists public.articles (
  id                     uuid primary key default gen_random_uuid(),
  created_at             timestamptz not null default now(),
  updated_at             timestamptz not null default now(),
  pillar                 text not null check (pillar in ('news','guides','case-studies','reports')),
  slug                   text not null,
  title                  text not null,
  excerpt                text,                       -- answer-first summary, 2–3 sentences
  body_md                text not null default '',
  cover_url              text,
  author_id              uuid references public.authors(id),
  reviewer_id            uuid references public.authors(id),
  status                 text not null default 'idea'
                         check (status in ('idea','draft','in_review','approved','scheduled','published','archived')),
  published_at           timestamptz,
  faq                    jsonb not null default '[]', -- [{"q": "...", "a": "..."}]
  sources                jsonb not null default '[]', -- [{"title": "...", "url": "..."}] — every figure must have one
  related_category_slugs text[] not null default '{}',
  related_org_slugs      text[] not null default '{}',
  sponsor_name           text,                       -- shown as "Sponsored by …"; outbound links get rel=sponsored
  sponsored_until        date,
  unique (pillar, slug)
);
create index if not exists articles_published_idx on public.articles (status, published_at desc);
alter table public.articles enable row level security;
create policy "published articles are public" on public.articles for select
  using (status = 'published' and published_at <= now());

-- Exhibitor leads: fields added by the PRD ----------------------------------------
alter table public.exhibitor_leads add column if not exists goals          text[] not null default '{}';
alter table public.exhibitor_leads add column if not exists booth_interest text;     -- booth no. from "Inquire this booth"
alter table public.exhibitor_leads add column if not exists messaging_id   text;     -- LINE / WeChat / KakaoTalk
alter table public.exhibitor_leads add column if not exists score          text check (score in ('hot','warm','cold'));
alter table public.exhibitor_leads add column if not exists sync_status    text not null default 'pending';  -- sales platform sync
alter table public.exhibitor_leads add column if not exists external_id    text;
