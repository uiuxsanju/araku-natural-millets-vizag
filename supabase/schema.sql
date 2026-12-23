-- Complete database setup for a new Supabase project.
-- Run the whole file once in the Supabase SQL Editor.

-- Table: profiles
create table if not exists public.profiles (
  id uuid references auth.users on delete cascade primary key,
  first_name text,
  last_name text,
  role text default 'user', -- 'user' or 'admin'
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Table: categories
create table if not exists public.categories (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  slug text unique not null,
  description text,
  image_url text,
  color_code text,
  sort_order integer default 0,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Table: products
create table if not exists public.products (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  slug text unique not null,
  description text,
  benefits text[], -- Array of strings for benefits
  category_id uuid references public.categories on delete set null,
  base_price numeric,
  offer_price numeric,
  sku text,
  weights_sizes text,
  is_organic boolean default false,
  no_preservatives boolean default false,
  is_cold_pressed boolean default false,
  is_authentic boolean default false,
  stock_quantity integer default 0,
  is_active boolean default true,
  is_featured boolean default false,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Table: product_images
create table if not exists public.product_images (
  id uuid default gen_random_uuid() primary key,
  product_id uuid references public.products on delete cascade not null,
  url text not null,
  alt_text text,
  is_primary boolean default false,
  sort_order integer default 0
);

-- Table: product_variants (for sizes like 1/2 lt, 1 lt)
create table if not exists public.product_variants (
  id uuid default gen_random_uuid() primary key,
  product_id uuid references public.products on delete cascade not null,
  size text not null,
  base_price numeric not null,
  offer_price numeric,
  stock_quantity integer default 0
);

-- Set up Row Level Security (RLS)

-- Profiles: users can only read their own profile. There is deliberately no
-- update policy: it would let any signed-in user set their own role to 'admin'.
alter table public.profiles enable row level security;
create policy "Users can view own profile" on public.profiles for select using (auth.uid() = id);

-- Categories: Public read, Admin write
alter table public.categories enable row level security;
create policy "Categories are viewable by everyone" on public.categories for select using (true);
create policy "Admins can insert categories" on public.categories for insert to authenticated with check (exists (select 1 from public.profiles where id = auth.uid() and role = 'admin'));
create policy "Admins can update categories" on public.categories for update to authenticated using (exists (select 1 from public.profiles where id = auth.uid() and role = 'admin'));
create policy "Admins can delete categories" on public.categories for delete to authenticated using (exists (select 1 from public.profiles where id = auth.uid() and role = 'admin'));

-- Products: Public read (if active), Admin write
alter table public.products enable row level security;
create policy "Active products are viewable by everyone" on public.products for select using (is_active = true);
create policy "Admins can view all products" on public.products for select to authenticated using (exists (select 1 from public.profiles where id = auth.uid() and role = 'admin'));
create policy "Admins can insert products" on public.products for insert to authenticated with check (exists (select 1 from public.profiles where id = auth.uid() and role = 'admin'));
create policy "Admins can update products" on public.products for update to authenticated using (exists (select 1 from public.profiles where id = auth.uid() and role = 'admin'));
create policy "Admins can delete products" on public.products for delete to authenticated using (exists (select 1 from public.profiles where id = auth.uid() and role = 'admin'));

-- Product Images: Public read, Admin write
alter table public.product_images enable row level security;
create policy "Product images are viewable by everyone" on public.product_images for select using (true);
create policy "Admins can insert product images" on public.product_images for insert to authenticated with check (exists (select 1 from public.profiles where id = auth.uid() and role = 'admin'));
create policy "Admins can update product images" on public.product_images for update to authenticated using (exists (select 1 from public.profiles where id = auth.uid() and role = 'admin'));
create policy "Admins can delete product images" on public.product_images for delete to authenticated using (exists (select 1 from public.profiles where id = auth.uid() and role = 'admin'));

-- Product Variants: Public read, Admin write
alter table public.product_variants enable row level security;
create policy "Product variants are viewable by everyone" on public.product_variants for select using (true);
create policy "Admins can insert product variants" on public.product_variants for insert to authenticated with check (exists (select 1 from public.profiles where id = auth.uid() and role = 'admin'));
create policy "Admins can update product variants" on public.product_variants for update to authenticated using (exists (select 1 from public.profiles where id = auth.uid() and role = 'admin'));
create policy "Admins can delete product variants" on public.product_variants for delete to authenticated using (exists (select 1 from public.profiles where id = auth.uid() and role = 'admin'));

-- Functions and Triggers for updated_at
create or replace function public.handle_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql set search_path = '';

create trigger on_profile_updated
  before update on public.profiles
  for each row execute procedure public.handle_updated_at();

create trigger on_product_updated
  before update on public.products
  for each row execute procedure public.handle_updated_at();

-- Trigger to create a profile automatically when a new auth user signs up
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, first_name)
  values (new.id, new.raw_user_meta_data->>'first_name');
  return new;
end;
$$ language plpgsql security definer set search_path = '';

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- These only run as triggers, so nobody needs to call them through the API.
revoke execute on function public.handle_updated_at(), public.handle_new_user() from public, anon, authenticated;

-- API access. Row Level Security above still decides which rows each role can touch.
grant usage on schema public to anon, authenticated;
revoke all on public.profiles from anon, authenticated;
grant select on public.profiles to authenticated;
grant select on public.categories, public.products, public.product_images, public.product_variants to anon, authenticated;
grant insert, update, delete on public.categories, public.products, public.product_images, public.product_variants to authenticated;

-- Storage bucket for product photos: public read, admin write
insert into storage.buckets (id, name, public)
values ('products', 'products', true)
on conflict (id) do nothing;

create policy "Product photos are viewable by everyone" on storage.objects for select using (bucket_id = 'products');
create policy "Admins can upload product photos" on storage.objects for insert to authenticated with check (bucket_id = 'products' and exists (select 1 from public.profiles where id = auth.uid() and role = 'admin'));
create policy "Admins can update product photos" on storage.objects for update to authenticated using (bucket_id = 'products' and exists (select 1 from public.profiles where id = auth.uid() and role = 'admin'));
create policy "Admins can delete product photos" on storage.objects for delete to authenticated using (bucket_id = 'products' and exists (select 1 from public.profiles where id = auth.uid() and role = 'admin'));
