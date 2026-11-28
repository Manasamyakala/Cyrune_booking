-- ============================================================================
-- Cyrune Website Leads Schema for Supabase (Docker / Self-Hosted / Cloud)
-- ============================================================================

create extension if not exists "pgcrypto";

create table if not exists public.website_leads (
  id uuid primary key default gen_random_uuid(),
  booking_ref text default null check (booking_ref is null or char_length(booking_ref) <= 32),
  lead_type text not null default 'contact' check (lead_type in ('contact', 'demo')),
  name text not null check (char_length(name) between 1 and 120),
  business_name text not null check (char_length(business_name) between 1 and 160),
  industry text not null check (char_length(industry) between 1 and 80),
  phone text not null check (char_length(phone) between 5 and 40),
  email text not null check (char_length(email) between 3 and 160),
  message text default '' check (char_length(message) <= 2000),
  preferred_slot_ist text default null check (preferred_slot_ist is null or char_length(preferred_slot_ist) <= 120),
  consent boolean not null default false,
  email_status text default 'pending' check (char_length(email_status) <= 80),
  source_page text default '/book-demo',
  created_at timestamptz not null default now()
);

-- Safe upgrade if table already existed before booking_ref / email_status were added
alter table public.website_leads
  add column if not exists booking_ref text default null,
  add column if not exists email_status text default 'pending';

-- Enable Row Level Security so browser anon key cannot read or dump leads.
-- Only the server route (/api/contact) using SUPABASE_SERVICE_KEY writes rows.
alter table public.website_leads enable row level security;

drop policy if exists "Service role full access on website_leads" on public.website_leads;
create policy "Service role full access on website_leads"
  on public.website_leads
  for all
  to service_role
  using (true)
  with check (true);

create index if not exists idx_website_leads_created_at
  on public.website_leads (created_at desc);

create index if not exists idx_website_leads_demo_slot
  on public.website_leads (preferred_slot_ist)
  where lead_type = 'demo';
