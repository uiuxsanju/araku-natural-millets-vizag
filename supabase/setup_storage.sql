-- Create the 'products' storage bucket if it doesn't exist
insert into storage.buckets (id, name, public)
values ('products', 'products', true)
on conflict (id) do nothing;

-- Set up Row Level Security (RLS) for the 'products' bucket

-- 1. Allow public read access to all files in the bucket
create policy "Public Access"
on storage.objects for select
using ( bucket_id = 'products' );

-- 2. Allow authenticated admin users to insert files
create policy "Admin Upload"
on storage.objects for insert
with check (
  bucket_id = 'products'
  and auth.role() = 'authenticated'
);

-- 3. Allow authenticated admin users to update/delete files
create policy "Admin Update Delete"
on storage.objects for update
using (
  bucket_id = 'products'
  and auth.role() = 'authenticated'
);

create policy "Admin Delete"
on storage.objects for delete
using (
  bucket_id = 'products'
  and auth.role() = 'authenticated'
);
