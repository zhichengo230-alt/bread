-- 在 Supabase → SQL Editor 中整段运行。
-- 运行前只需改一处：把下面的 YOUR_EMAIL@example.com 换成你自己的登录邮箱。

-- 1. 谁是烘焙师（只有这个邮箱能发布、编辑、删除）
create or replace function public.is_owner() returns boolean
language sql stable as $$
  select lower(coalesce(auth.jwt() ->> 'email', '')) = lower('YOUR_EMAIL@example.com')
$$;

-- 2. 面包
create table if not exists public.breads (
  id          uuid primary key default gen_random_uuid(),
  name_zh     text check (char_length(name_zh) <= 60),
  name_en     text check (char_length(name_en) <= 60),
  description text check (char_length(description) <= 3000),
  baked_on    date,
  tags        text[] default '{}',
  details     jsonb not null default '{}',   -- 分栏介绍（中英）
  photos      text[] not null default '{}',  -- 多张照片，第一张为封面
  photo_path  text,
  created_at  timestamptz not null default now()
);

-- 3. 评价（朋友无需登录即可写）
create table if not exists public.reviews (
  id         uuid primary key default gen_random_uuid(),
  bread_id   uuid not null references public.breads(id) on delete cascade,
  name       text not null check (char_length(trim(name)) between 1 and 40),
  rating     int  check (rating between 1 and 5),  -- 可为空：店主代录、没有打星的评价
  body       text check (char_length(body) <= 1000),
  created_at timestamptz not null default now()
);
-- 如果你之前已经运行过旧版脚本，下面几行会补上新增的栏位
alter table public.reviews alter column rating drop not null;
alter table public.breads add column if not exists details jsonb  not null default '{}';
alter table public.breads add column if not exists photos  text[] not null default '{}';
alter table public.breads drop constraint if exists breads_photos_max;
alter table public.breads add  constraint breads_photos_max  check (coalesce(array_length(photos, 1), 0) <= 8);
alter table public.breads drop constraint if exists breads_details_size;
alter table public.breads add  constraint breads_details_size check (octet_length(details::text) < 60000);

create index if not exists reviews_bread_idx on public.reviews(bread_id);

-- 4. 访问规则
alter table public.breads  enable row level security;
alter table public.reviews enable row level security;

drop policy if exists "breads readable"  on public.breads;
drop policy if exists "owner writes"     on public.breads;
drop policy if exists "reviews readable" on public.reviews;
drop policy if exists "anyone reviews"   on public.reviews;
drop policy if exists "owner deletes"    on public.reviews;

create policy "breads readable"  on public.breads  for select using (true);
create policy "owner writes"     on public.breads  for all to authenticated using (public.is_owner()) with check (public.is_owner());
create policy "reviews readable" on public.reviews for select using (true);
create policy "anyone reviews"   on public.reviews for insert to anon, authenticated with check (rating is not null or public.is_owner());
create policy "owner deletes"    on public.reviews for delete to authenticated using (public.is_owner());

grant select on public.breads, public.reviews to anon, authenticated;
grant insert on public.reviews to anon, authenticated;
grant insert, update, delete on public.breads to authenticated;
grant delete on public.reviews to authenticated;

-- 5. 照片存储桶（公开可看，只有烘焙师能上传、删除）
insert into storage.buckets (id, name, public)
values ('bread-photos', 'bread-photos', true)
on conflict (id) do update set public = true;

drop policy if exists "owner uploads photos" on storage.objects;
drop policy if exists "owner updates photos" on storage.objects;
drop policy if exists "owner deletes photos" on storage.objects;

create policy "owner uploads photos" on storage.objects for insert to authenticated
  with check (bucket_id = 'bread-photos' and public.is_owner());
create policy "owner updates photos" on storage.objects for update to authenticated
  using (bucket_id = 'bread-photos' and public.is_owner());
create policy "owner deletes photos" on storage.objects for delete to authenticated
  using (bucket_id = 'bread-photos' and public.is_owner());

-- 6. 实时更新（朋友写了评价，你打开的页面会自动刷新）
do $$ begin
  alter publication supabase_realtime add table public.breads, public.reviews;
exception when duplicate_object then null; end $$;
