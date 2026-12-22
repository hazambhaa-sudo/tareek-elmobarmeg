create table if not exists public.site_content (
  id integer primary key check (id = 1),
  content jsonb not null,
  updated_at timestamptz not null default now()
);

alter table public.site_content enable row level security;

grant select on public.site_content to anon, authenticated;
grant insert, update on public.site_content to authenticated;

drop policy if exists "Public can read course content" on public.site_content;
create policy "Public can read course content"
  on public.site_content for select
  using (true);

drop policy if exists "Owner can insert course content" on public.site_content;
create policy "Owner can insert course content"
  on public.site_content for insert to authenticated
  with check ((auth.jwt() ->> 'email') = 'REPLACE_WITH_OWNER_EMAIL');

drop policy if exists "Owner can update course content" on public.site_content;
create policy "Owner can update course content"
  on public.site_content for update to authenticated
  using ((auth.jwt() ->> 'email') = 'REPLACE_WITH_OWNER_EMAIL')
  with check ((auth.jwt() ->> 'email') = 'REPLACE_WITH_OWNER_EMAIL');
