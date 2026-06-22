-- SR Machinary Suppliers — Supabase schema
-- Run this in Supabase Dashboard → SQL Editor

create table if not exists products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  category text not null,
  price numeric not null,
  description text,
  image_url text,
  specs jsonb default '{}'::jsonb,
  stock_status text not null default 'in_stock'
    check (stock_status in ('in_stock', 'out_of_stock')),
  created_at timestamptz not null default now()
);

alter table products enable row level security;

-- Anyone can read products (public website)
create policy "Public read products"
  on products for select
  using (true);

-- Only logged-in users can manage products (admin)
create policy "Authenticated insert products"
  on products for insert
  to authenticated
  with check (true);

create policy "Authenticated update products"
  on products for update
  to authenticated
  using (true)
  with check (true);

create policy "Authenticated delete products"
  on products for delete
  to authenticated
  using (true);

-- Create an admin user in Supabase Dashboard → Authentication → Users → Add user
-- Then sign in at /admin/login

-- ── Storage for product images ──
-- Run this section if you already created the products table earlier

insert into storage.buckets (id, name, public)
values ('product-images', 'product-images', true)
on conflict (id) do update set public = true;

create policy "Public read product images"
  on storage.objects for select
  using (bucket_id = 'product-images');

create policy "Authenticated upload product images"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'product-images');

create policy "Authenticated update product images"
  on storage.objects for update
  to authenticated
  using (bucket_id = 'product-images');

create policy "Authenticated delete product images"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'product-images');
