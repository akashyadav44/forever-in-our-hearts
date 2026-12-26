-- Ye SQL ek baar chalao (pehle wala setup.sql chal chuka ho to bhi theek hai).
-- Sabse pehle neeche 'ADMIN_EMAIL_HERE' ko apne admin email se badal do (quotes rehne do).

create or replace function public.is_admin() returns boolean
language sql stable as $$
  select coalesce((auth.jwt() ->> 'email') = 'ADMIN_EMAIL_HERE', false)
$$;

alter table public.photos   add column if not exists owner uuid default auth.uid();
alter table public.tributes add column if not exists owner uuid default auth.uid();

-- Guest (anonymous sign-in) users bhi photo upload kar sakein
drop policy if exists "anyone can upload gallery photos" on storage.objects;
create policy "anyone can upload gallery photos" on storage.objects
  for insert to anon, authenticated with check (bucket_id = 'gallery');

-- Apni upload ki hui photo ya tribute khud delete kar sake, admin sab delete kar sake
drop policy if exists "delete own or admin photos" on public.photos;
create policy "delete own or admin photos" on public.photos
  for delete to authenticated using (owner = auth.uid() or public.is_admin());

drop policy if exists "delete own or admin tributes" on public.tributes;
create policy "delete own or admin tributes" on public.tributes
  for delete to authenticated using (owner = auth.uid() or public.is_admin());

drop policy if exists "delete own or admin files" on storage.objects;
create policy "delete own or admin files" on storage.objects
  for delete to authenticated using (
    bucket_id = 'gallery' and (owner_id = (select auth.uid())::text or public.is_admin())
  );
