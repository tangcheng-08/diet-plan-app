create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  display_name text not null default '成员',
  sex text not null default 'male' check (sex in ('male', 'female')),
  age integer,
  height numeric,
  avatar_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.couples (
  id uuid primary key default gen_random_uuid(),
  name text not null default '小猪养成日记',
  invite_code text not null unique,
  created_by uuid not null references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

create table if not exists public.couple_members (
  couple_id uuid not null references public.couples(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  member_slot text not null check (member_slot in ('a', 'b')),
  joined_at timestamptz not null default now(),
  primary key (couple_id, user_id),
  unique (user_id),
  unique (couple_id, member_slot)
);

create table if not exists public.shared_state (
  couple_id uuid not null references public.couples(id) on delete cascade,
  state_key text not null,
  value jsonb not null default '{}'::jsonb,
  updated_by uuid references auth.users(id),
  updated_at timestamptz not null default now(),
  primary key (couple_id, state_key)
);

create table if not exists public.private_state (
  couple_id uuid not null references public.couples(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  state_key text not null,
  value jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now(),
  primary key (couple_id, user_id, state_key)
);

create or replace function public.touch_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists profiles_touch_updated_at on public.profiles;
create trigger profiles_touch_updated_at
before update on public.profiles
for each row execute function public.touch_updated_at();

drop trigger if exists shared_state_touch_updated_at on public.shared_state;
create trigger shared_state_touch_updated_at
before update on public.shared_state
for each row execute function public.touch_updated_at();

drop trigger if exists private_state_touch_updated_at on public.private_state;
create trigger private_state_touch_updated_at
before update on public.private_state
for each row execute function public.touch_updated_at();

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email, display_name, sex, age, height)
  values (
    new.id,
    new.email,
    coalesce(nullif(new.raw_user_meta_data ->> 'display_name', ''), split_part(new.email, '@', 1)),
    case when new.raw_user_meta_data ->> 'sex' = 'female' then 'female' else 'male' end,
    nullif(new.raw_user_meta_data ->> 'age', '')::integer,
    nullif(new.raw_user_meta_data ->> 'height', '')::numeric
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users
for each row execute function public.handle_new_user();

create or replace function public.is_couple_member(target_couple_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.couple_members
    where couple_id = target_couple_id
      and user_id = auth.uid()
  );
$$;

create or replace function public.shares_couple_with(target_user_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.couple_members mine
    join public.couple_members partner on partner.couple_id = mine.couple_id
    where mine.user_id = auth.uid()
      and partner.user_id = target_user_id
  );
$$;

create or replace function public.create_couple(p_name text default '小猪养成日记')
returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  existing_couple uuid;
  new_couple uuid;
  new_code text;
  attempt integer;
begin
  if auth.uid() is null then
    raise exception '请先登录';
  end if;

  select couple_id into existing_couple
  from public.couple_members
  where user_id = auth.uid()
  limit 1;

  if existing_couple is not null then
    return existing_couple;
  end if;

  for attempt in 1..20 loop
    new_code := upper(substr(encode(gen_random_bytes(5), 'hex'), 1, 6));
    begin
      insert into public.couples (name, invite_code, created_by)
      values (coalesce(nullif(trim(p_name), ''), '小猪养成日记'), new_code, auth.uid())
      returning id into new_couple;
      exit;
    exception when unique_violation then
      new_couple := null;
    end;
  end loop;

  if new_couple is null then
    raise exception '邀请码生成失败，请重试';
  end if;

  insert into public.couple_members (couple_id, user_id, member_slot)
  values (new_couple, auth.uid(), 'a');

  return new_couple;
end;
$$;

create or replace function public.join_couple(p_invite_code text)
returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  existing_couple uuid;
  target_couple uuid;
  next_slot text;
begin
  if auth.uid() is null then
    raise exception '请先登录';
  end if;

  select couple_id into existing_couple
  from public.couple_members
  where user_id = auth.uid()
  limit 1;

  if existing_couple is not null then
    return existing_couple;
  end if;

  select id into target_couple
  from public.couples
  where invite_code = upper(trim(p_invite_code))
  limit 1;

  if target_couple is null then
    raise exception '邀请码无效';
  end if;

  select case
    when exists (
      select 1 from public.couple_members
      where couple_id = target_couple and member_slot = 'a'
    ) then 'b'
    else 'a'
  end into next_slot;

  if exists (
    select 1 from public.couple_members
    where couple_id = target_couple and member_slot = next_slot
  ) then
    raise exception '该情侣空间已有两名成员';
  end if;

  insert into public.couple_members (couple_id, user_id, member_slot)
  values (target_couple, auth.uid(), next_slot);

  return target_couple;
end;
$$;

alter table public.profiles enable row level security;
alter table public.couples enable row level security;
alter table public.couple_members enable row level security;
alter table public.shared_state enable row level security;
alter table public.private_state enable row level security;

drop policy if exists profiles_select_couple on public.profiles;
create policy profiles_select_couple
on public.profiles for select
to authenticated
using (id = auth.uid() or public.shares_couple_with(id));

drop policy if exists profiles_update_own on public.profiles;
create policy profiles_update_own
on public.profiles for update
to authenticated
using (id = auth.uid())
with check (id = auth.uid());

drop policy if exists couples_select_member on public.couples;
create policy couples_select_member
on public.couples for select
to authenticated
using (public.is_couple_member(id));

drop policy if exists couple_members_select_member on public.couple_members;
create policy couple_members_select_member
on public.couple_members for select
to authenticated
using (public.is_couple_member(couple_id));

drop policy if exists shared_state_select_member on public.shared_state;
create policy shared_state_select_member
on public.shared_state for select
to authenticated
using (public.is_couple_member(couple_id));

drop policy if exists shared_state_insert_member on public.shared_state;
create policy shared_state_insert_member
on public.shared_state for insert
to authenticated
with check (
  public.is_couple_member(couple_id)
  and updated_by = auth.uid()
);

drop policy if exists shared_state_update_member on public.shared_state;
create policy shared_state_update_member
on public.shared_state for update
to authenticated
using (public.is_couple_member(couple_id))
with check (
  public.is_couple_member(couple_id)
  and updated_by = auth.uid()
);

drop policy if exists shared_state_delete_member on public.shared_state;
create policy shared_state_delete_member
on public.shared_state for delete
to authenticated
using (public.is_couple_member(couple_id));

drop policy if exists private_state_own on public.private_state;
create policy private_state_own
on public.private_state for all
to authenticated
using (user_id = auth.uid() and public.is_couple_member(couple_id))
with check (user_id = auth.uid() and public.is_couple_member(couple_id));

grant usage on schema public to authenticated;
grant select on public.profiles to authenticated;
grant update on public.profiles to authenticated;
grant select on public.couples to authenticated;
grant select on public.couple_members to authenticated;
grant select, insert, update, delete on public.shared_state to authenticated;
grant select, insert, update, delete on public.private_state to authenticated;
grant execute on function public.create_couple(text) to authenticated;
grant execute on function public.join_couple(text) to authenticated;
grant execute on function public.is_couple_member(uuid) to authenticated;
grant execute on function public.shares_couple_with(uuid) to authenticated;

alter table public.shared_state replica identity full;
alter table public.profiles replica identity full;
alter table public.couple_members replica identity full;

do $$
begin
  if not exists (
    select 1 from pg_publication_tables
    where pubname = 'supabase_realtime'
      and schemaname = 'public'
      and tablename = 'shared_state'
  ) then
    alter publication supabase_realtime add table public.shared_state;
  end if;

  if not exists (
    select 1 from pg_publication_tables
    where pubname = 'supabase_realtime'
      and schemaname = 'public'
      and tablename = 'profiles'
  ) then
    alter publication supabase_realtime add table public.profiles;
  end if;

  if not exists (
    select 1 from pg_publication_tables
    where pubname = 'supabase_realtime'
      and schemaname = 'public'
      and tablename = 'couple_members'
  ) then
    alter publication supabase_realtime add table public.couple_members;
  end if;
end;
$$;
