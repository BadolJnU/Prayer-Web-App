-- ============================================================
-- Prayer-Web-App schema for Supabase
-- Run this once in: Supabase Dashboard -> SQL Editor -> New query
-- ============================================================

-- ---------- Tables ----------

create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  name text not null default '',
  department text not null default '',
  is_outside boolean not null default false,
  study_level text not null default 'OTHER'
    check (study_level in ('UNDERGRADUATE','POSTGRADUATE','PHD','STAFF','OTHER')),
  contact text not null default '',
  role text not null default 'PENDING'
    check (role in ('PENDING','USER','ADMIN','SUPERADMIN')),
  created_at timestamptz not null default now()
);

create table if not exists public.site_content (
  key text primary key,
  title text not null default '',
  body text not null default '',
  updated_at timestamptz not null default now()
);

create table if not exists public.hadith_posts (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  content text not null,
  source text not null,
  status text not null default 'PENDING'
    check (status in ('PENDING','APPROVED','REJECTED')),
  author_id uuid not null references public.profiles (id) on delete cascade,
  created_at timestamptz not null default now()
);

create table if not exists public.events (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null,
  place text not null,
  start_time timestamptz not null,
  end_time timestamptz,
  is_published boolean not null default true,
  created_by uuid references public.profiles (id) on delete set null,
  created_at timestamptz not null default now()
);

create table if not exists public.restaurants (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  address text not null,
  description text,
  phone text,
  image_url text,
  is_published boolean not null default true,
  created_by uuid references public.profiles (id) on delete set null,
  created_at timestamptz not null default now()
);

create table if not exists public.offers (
  id uuid primary key default gen_random_uuid(),
  store text not null check (store in ('WOOLWORTHS','PAK_N_SAVE')),
  title text not null,
  description text,
  image_url text,
  valid_from date,
  valid_to date,
  is_published boolean not null default true,
  created_by uuid references public.profiles (id) on delete set null,
  created_at timestamptz not null default now()
);

-- ---------- Auto-create a profile row when someone signs up ----------

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, name, department, is_outside, study_level, contact, role)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'name', ''),
    coalesce(new.raw_user_meta_data->>'department', ''),
    coalesce((new.raw_user_meta_data->>'is_outside')::boolean, false),
    coalesce(new.raw_user_meta_data->>'study_level', 'OTHER'),
    coalesce(new.raw_user_meta_data->>'contact', ''),
    'PENDING'
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ---------- Helper to read the current user's role without RLS recursion ----------

create or replace function public.current_user_role()
returns text
language sql
security definer set search_path = public
stable
as $$
  select role from public.profiles where id = auth.uid();
$$;

create or replace function public.is_admin()
returns boolean
language sql
security definer set search_path = public
stable
as $$
  select coalesce(public.current_user_role() in ('ADMIN', 'SUPERADMIN'), false);
$$;

-- ---------- Base table grants ----------
-- RLS policies only govern which rows are visible; Postgres still requires
-- the underlying GRANT before any access is allowed, including via
-- Supabase's PostgREST API using the anon/authenticated roles.

grant usage on schema public to anon, authenticated;

grant select, insert, update, delete on
  public.profiles,
  public.site_content,
  public.hadith_posts,
  public.events,
  public.restaurants,
  public.offers
to authenticated;

grant select on
  public.site_content,
  public.hadith_posts,
  public.events,
  public.restaurants,
  public.offers
to anon;

-- ---------- RLS ----------

alter table public.profiles enable row level security;
alter table public.site_content enable row level security;
alter table public.hadith_posts enable row level security;
alter table public.events enable row level security;
alter table public.restaurants enable row level security;
alter table public.offers enable row level security;

-- profiles: see your own row, or any row if you're an admin
drop policy if exists "profiles_select" on public.profiles;
create policy "profiles_select" on public.profiles
  for select using (auth.uid() = id or public.is_admin());

-- site_content: readable by everyone, writable by admins only
drop policy if exists "site_content_select" on public.site_content;
create policy "site_content_select" on public.site_content
  for select using (true);
drop policy if exists "site_content_write" on public.site_content;
create policy "site_content_write" on public.site_content
  for all using (public.is_admin()) with check (public.is_admin());

-- hadith_posts: approved posts are public; authors see their own; admins see/manage all
drop policy if exists "hadith_select" on public.hadith_posts;
create policy "hadith_select" on public.hadith_posts
  for select using (status = 'APPROVED' or author_id = auth.uid() or public.is_admin());
drop policy if exists "hadith_insert" on public.hadith_posts;
create policy "hadith_insert" on public.hadith_posts
  for insert with check (
    author_id = auth.uid() and public.current_user_role() not in ('PENDING')
  );
drop policy if exists "hadith_admin_write" on public.hadith_posts;
create policy "hadith_admin_write" on public.hadith_posts
  for update using (public.is_admin()) with check (public.is_admin());
drop policy if exists "hadith_admin_delete" on public.hadith_posts;
create policy "hadith_admin_delete" on public.hadith_posts
  for delete using (public.is_admin());

-- events / restaurants / offers: published rows are public; admins manage everything
drop policy if exists "events_select" on public.events;
create policy "events_select" on public.events
  for select using (is_published or public.is_admin());
drop policy if exists "events_admin_write" on public.events;
create policy "events_admin_write" on public.events
  for all using (public.is_admin()) with check (public.is_admin());

drop policy if exists "restaurants_select" on public.restaurants;
create policy "restaurants_select" on public.restaurants
  for select using (is_published or public.is_admin());
drop policy if exists "restaurants_admin_write" on public.restaurants;
create policy "restaurants_admin_write" on public.restaurants
  for all using (public.is_admin()) with check (public.is_admin());

drop policy if exists "offers_select" on public.offers;
create policy "offers_select" on public.offers
  for select using (is_published or public.is_admin());
drop policy if exists "offers_admin_write" on public.offers;
create policy "offers_admin_write" on public.offers
  for all using (public.is_admin()) with check (public.is_admin());

-- ---------- Admin-only RPC functions (bypass direct table UPDATE policies on profiles) ----------

create or replace function public.approve_user(target_id uuid)
returns void
language plpgsql
security definer set search_path = public
as $$
begin
  if not public.is_admin() then
    raise exception 'not authorized';
  end if;
  update public.profiles set role = 'USER' where id = target_id and role = 'PENDING';
end;
$$;

create or replace function public.reject_user(target_id uuid)
returns void
language plpgsql
security definer set search_path = public
as $$
begin
  if not public.is_admin() then
    raise exception 'not authorized';
  end if;
  delete from public.profiles where id = target_id and role = 'PENDING';
end;
$$;

create or replace function public.set_user_role(target_id uuid, new_role text)
returns void
language plpgsql
security definer set search_path = public
as $$
begin
  if public.current_user_role() <> 'SUPERADMIN' then
    raise exception 'not authorized';
  end if;
  if new_role not in ('USER', 'ADMIN') then
    raise exception 'invalid role';
  end if;
  update public.profiles
    set role = new_role
    where id = target_id and role <> 'SUPERADMIN';
end;
$$;

-- ---------- Seed About page content ----------

insert into public.site_content (key, title, body) values
  ('about_intro', 'About the Waikato Muslim Association',
   'The Waikato Muslim Association (WMA) serves the Muslim community of Hamilton, New Zealand, including students, staff and families from the wider Waikato region.

We provide a welcoming space for daily prayers, Friday Jumu''ah, Islamic education and community events throughout the year.'),
  ('about_motivation', 'Our Motivation',
   'Our motivation is to support the spiritual, social and academic wellbeing of Muslims in Hamilton by providing accessible prayer facilities, authentic Islamic knowledge, and a strong sense of community for students who are often far from home.'),
  ('about_prayer_room', 'Prayer Room Location',
   'Our main prayer room is located in Hamilton, New Zealand, close to the University of Waikato campus. Exact directions and updated opening hours are shared with approved members and on our notice board.'),
  ('about_facilities', 'Our Facilities',
   '- Separate prayer areas for brothers and sisters
- Wudu (ablution) facilities
- Qurans and Islamic literature
- A small library and study space
- Free WiFi
- Regular halaqas and Islamic classes')
on conflict (key) do nothing;

-- ============================================================
-- After running this script, sign up for an account through the
-- website itself (using your own email), then come back here and
-- run ONE more line to make that account the superadmin:
--
--   update public.profiles set role = 'SUPERADMIN'
--   where id = (select id from auth.users where email = 'YOUR_EMAIL_HERE');
-- ============================================================
