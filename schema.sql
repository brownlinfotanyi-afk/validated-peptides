-- Run in Supabase SQL Editor after creating your project.
-- Review and adapt policies to your jurisdiction and operational requirements.

create extension if not exists pgcrypto;

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  description text,
  price numeric(12,2),
  currency text not null default 'USD',
  image_url text,
  availability text not null default 'documentation_pending'
    check (availability in ('documentation_pending','unavailable','available')),
  batch_number text,
  purity_claim text,
  documentation_url text,
  is_published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  email text not null unique,
  created_at timestamptz not null default now()
);

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  reference text unique not null,
  customer_name text not null,
  customer_phone text not null,
  delivery_address text not null,
  notes text,
  subtotal numeric(12,2) not null default 0,
  currency text not null default 'USD',
  payment_status text not null default 'awaiting_payment'
    check (payment_status in ('awaiting_payment','paid')),
  created_at timestamptz not null default now()
);

create table if not exists public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  product_id uuid references public.products(id),
  product_name text not null,
  quantity integer not null check (quantity > 0),
  unit_price numeric(12,2) not null check (unit_price >= 0)
);

create table if not exists public.shop_settings (
  id integer primary key default 1 check (id = 1),
  store_name text not null default 'Validated Peptides',
  whatsapp_number text,
  business_email text default 'chargepointplus@gmail.com',
  currency text not null default 'USD',
  updated_at timestamptz not null default now()
);
insert into public.shop_settings(id) values (1) on conflict do nothing;

alter table public.products enable row level security;
alter table public.admin_users enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.shop_settings enable row level security;

-- Public may read published catalog entries only.
create policy "Public reads published products" on public.products
for select using (is_published = true);

-- Admin checks are tied to authenticated user IDs.
create or replace function public.is_admin()
returns boolean language sql stable security definer
set search_path = public
as $$
  select exists(select 1 from public.admin_users a where a.user_id = auth.uid());
$$;

create policy "Admins manage products" on public.products
for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy "Admins read orders" on public.orders
for select to authenticated using (public.is_admin());
create policy "Admins update orders" on public.orders
for update to authenticated using (public.is_admin()) with check (public.is_admin());

create policy "Admins read order items" on public.order_items
for select to authenticated using (public.is_admin());

create policy "Admins manage settings" on public.shop_settings
for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "Public reads basic store settings" on public.shop_settings
for select to anon, authenticated using (true);

-- Intentionally no public INSERT policy for orders.
-- Implement order creation in a server-side Edge Function that validates products,
-- computes totals from database prices, checks authorization/availability, and
-- inserts order + items transactionally. Do not trust client-provided prices.
