-- Supabase > SQL Editor mein ye poora paste karke "Run" dabao (ek hi baar).

create table if not exists public.tributes (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 80),
  relation text check (char_length(relation) <= 80),
  text text not null check (char_length(text) between 1 and 1500),
  approved boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.photos (
  id uuid primary key default gen_random_uuid(),
  path text not null check (char_length(path) <= 200),
  caption text check (char_length(caption) <= 200),
  uploader text check (char_length(uploader) <= 80),
  approved boolean not null default true,
  created_at timestamptz not null default now()
);

alter table public.tributes enable row level security;
alter table public.photos enable row level security;

drop policy if exists "read approved tributes" on public.tributes;
drop policy if exists "anyone can post tribute" on public.tributes;
drop policy if exists "read approved photos" on public.photos;
drop policy if exists "anyone can add photo" on public.photos;

create policy "read approved tributes" on public.tributes for select using (approved = true);
create policy "anyone can post tribute" on public.tributes for insert with check (approved = true);
create policy "read approved photos" on public.photos for select using (approved = true);
create policy "anyone can add photo" on public.photos for insert with check (approved = true);

-- Photos ki storage (max 3 MB, sirf images)
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('gallery', 'gallery', true, 3145728, array['image/jpeg','image/png','image/webp'])
on conflict (id) do nothing;

drop policy if exists "anyone can upload gallery photos" on storage.objects;
drop policy if exists "gallery photos are public" on storage.objects;
create policy "anyone can upload gallery photos" on storage.objects for insert to anon, authenticated with check (bucket_id = 'gallery');
create policy "gallery photos are public" on storage.objects for select using (bucket_id = 'gallery');

-- Kuch galat ya buri photo/tribute ho to: Table Editor > photos/tributes > us row ko delete karo
-- ya "approved" ko false kar do. Wo site se turant hat jayegi.
