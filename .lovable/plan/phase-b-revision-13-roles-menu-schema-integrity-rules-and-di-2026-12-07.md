# Phase B (revision 13): roles, menu schema, integrity rules and dish photos

Nothing in this plan is applied until you approve it. Each migration is a separate, reviewable step and I stop after each one for the verification queries.

## 0. Current state differs from your read-only checks

Verified today by read-only queries. Before plan mode was switched on, yesterday's build request had already applied the following:

| Item | State now |
| --- | --- |
| Tables | `user_roles`, `menu_items` (0 rows), `site_settings` (1 row, order number blank) |
| Enum / functions | `app_role('admin')`, `has_role()`, `set_updated_at()` |
| Storage | bucket `menu-photos` (private, 0 objects) + 4 policies on `storage.objects` scoped to it |
| Auth | 1 account (your email, confirmed, no password) holding role `admin`; email sign-in ON; public sign-up OFF |
| Code (already in the repo) | `/menu` rebuilt with basket and WhatsApp message; old `/admin` preview page removed; "Thamel" removed beside the header logo |
| Backup bucket `database_export_30_11_26` | unchanged: private, 1 object, no policy references it |

Also verified: default privileges are **open** on this backend. Tables created by migrations are owned by `postgres` and automatically receive ALL for `anon` and `authenticated` (all three current tables do; RLS is what protects them). Your default-deny requirement therefore changes real behaviour.

## M0. Remove yesterday's backend objects (destructive, needs your yes)

```sql
drop policy "Anyone can view menu photos" on storage.objects;
drop policy "Admins can upload menu photos" on storage.objects;
drop policy "Admins can replace menu photos" on storage.objects;
drop policy "Admins can delete menu photos" on storage.objects;
drop table public.menu_items;
drop table public.site_settings;
drop table public.user_roles;
drop function public.has_role(uuid, public.app_role);
drop function public.set_updated_at();
drop type public.app_role;
```

Outside the migration (bucket rows cannot be changed in migrations): `delete from storage.buckets where id = 'menu-photos';` (empty bucket).

Consequences and choices:
- The `/menu` page reads `menu_items` and `site_settings`. In the same step its data reader (`src/lib/menu.functions.ts`, `src/lib/menu.server.ts`) is repointed to the new tables, so the page keeps showing the same "menu is coming soon" state. Yesterday's unused admin write functions in that file are removed. No page, route or style file changes.
- The order WhatsApp number setting is dropped with `site_settings` and returns in Phase C; until then the send button stays disabled, as now.
- The existing account is kept as the future first Owner (step S1). Say so if you prefer it deleted.

## M1. Default-deny, enum, user_roles, helpers, last-owner guard

```sql
-- Default-deny first, so every later object starts closed.
alter default privileges for role postgres in schema public revoke all on tables from anon, authenticated;
alter default privileges for role postgres in schema public revoke all on sequences from anon, authenticated;
alter default privileges for role postgres in schema public revoke all on functions from anon, authenticated;

create type public.app_role as enum ('owner', 'staff');

create table public.user_roles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  role public.app_role not null,
  created_at timestamptz not null default now(),
  created_by uuid
);
revoke all on public.user_roles from public, anon, authenticated;
alter table public.user_roles enable row level security;

create function public.is_owner() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.user_roles
                 where user_id = (select auth.uid()) and role = 'owner'::public.app_role)
$$;
create function public.is_staff_or_owner() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.user_roles where user_id = (select auth.uid()))
$$;
revoke all on function public.is_owner(), public.is_staff_or_owner() from public, anon, authenticated;
grant execute on function public.is_owner(), public.is_staff_or_owner() to authenticated, service_role;

grant select on public.user_roles to authenticated;
create policy "Read own role" on public.user_roles
  for select to authenticated using (user_id = (select auth.uid()));
create policy "Owners read all roles" on public.user_roles
  for select to authenticated using ((select public.is_owner()));
-- No INSERT/UPDATE/DELETE grant or policy: role rows are written by service_role only.

create function public.guard_last_owner() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  if old.role = 'owner'::public.app_role then
    if tg_op = 'UPDATE' and new.role = 'owner'::public.app_role and new.user_id = old.user_id then
      return new;
    end if;
    perform pg_advisory_xact_lock(hashtext('public.user_roles.owner'));
    if not exists (select 1 from public.user_roles
                   where role = 'owner'::public.app_role and user_id <> old.user_id) then
      raise exception 'The last owner cannot be removed or demoted' using errcode = '23514';
    end if;
  end if;
  if tg_op = 'DELETE' then return old; end if;
  return new;
end $$;
revoke all on function public.guard_last_owner() from public, anon, authenticated;
create trigger user_roles_guard_last_owner before update or delete on public.user_roles
  for each row execute function public.guard_last_owner();
```

Note: the guard also blocks deleting the last owner's account, because that delete cascades to `user_roles`.

**S1 (supervised, B-8, not a migration, nothing written to the repo):** after M1, with your approval, one statement run directly against the database gives the existing account the `owner` role, looked up by email at run time. No app path can do this.

## M2. categories, dishes, dish_status, grants, RLS

```sql
create table public.categories (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and char_length(slug) <= 80),
  sort_order integer not null default 0,
  is_visible boolean not null default false,
  archived_at timestamptz,
  created_at timestamptz not null default now()
);
create table public.dishes (
  id uuid primary key default gen_random_uuid(),
  category_id uuid not null references public.categories(id),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and char_length(slug) <= 80),
  price_mode text not null check (price_mode in ('fixed', 'portions')),
  base_price integer check (base_price >= 0),
  is_featured boolean not null default false,
  featured_order integer not null default 0,
  sort_order integer not null default 0,
  image_path text,
  archived_at timestamptz,
  created_at timestamptz not null default now(),
  constraint dishes_price_mode_base_price check (
    (price_mode = 'fixed' and base_price is not null) or
    (price_mode = 'portions' and base_price is null))
);
create index dishes_category_id_idx on public.dishes (category_id);
create table public.dish_status (
  dish_id uuid primary key references public.dishes(id),
  is_available boolean not null default false,
  is_visible boolean not null default false,
  updated_by uuid,
  updated_at timestamptz not null default now()
);

-- Row checks that cross tables go through definer helpers: direct subqueries between
-- dishes and dish_status policies would recurse. They return only a boolean.
create function public.dish_is_active(_id uuid) returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.dishes where id = _id and archived_at is null)
$$;
create function public.dish_is_published(_id uuid) returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (
    select 1 from public.dishes d
    join public.dish_status s on s.dish_id = d.id
    join public.categories c on c.id = d.category_id
    where d.id = _id and d.archived_at is null and s.is_visible
      and c.is_visible and c.archived_at is null)
$$;
revoke all on function public.dish_is_active(uuid), public.dish_is_published(uuid) from public, anon, authenticated;
grant execute on function public.dish_is_published(uuid) to anon, authenticated, service_role;
grant execute on function public.dish_is_active(uuid) to authenticated, service_role;

revoke all on public.categories, public.dishes, public.dish_status from public, anon, authenticated;
alter table public.categories enable row level security;
alter table public.dishes enable row level security;
alter table public.dish_status enable row level security;

-- anon: column-limited, no internal fields
grant select (id, slug, sort_order) on public.categories to anon;
grant select (id, category_id, slug, price_mode, base_price, is_featured, featured_order, sort_order, image_path)
  on public.dishes to anon;
grant select (dish_id, is_available) on public.dish_status to anon;
-- authenticated: rows decided by role in RLS. No DELETE anywhere. updated_by is readable by nobody via the API.
grant select, insert, update on public.categories, public.dishes to authenticated;
grant select (dish_id, is_available, is_visible, updated_at) on public.dish_status to authenticated;
grant update (is_available, is_visible) on public.dish_status to authenticated;

create policy "Public reads published categories" on public.categories
  for select to anon, authenticated using (is_visible and archived_at is null);
create policy "Staff read non-archived categories" on public.categories
  for select to authenticated using (archived_at is null and (select public.is_staff_or_owner()));
create policy "Owners read all categories" on public.categories
  for select to authenticated using ((select public.is_owner()));
create policy "Owners add categories" on public.categories
  for insert to authenticated with check ((select public.is_owner()));
create policy "Owners edit categories" on public.categories
  for update to authenticated using ((select public.is_owner())) with check ((select public.is_owner()));

create policy "Public reads published dishes" on public.dishes
  for select to anon, authenticated using (public.dish_is_published(id));
create policy "Staff read non-archived dishes" on public.dishes
  for select to authenticated using (archived_at is null and (select public.is_staff_or_owner()));
create policy "Owners read all dishes" on public.dishes
  for select to authenticated using ((select public.is_owner()));
create policy "Owners add dishes" on public.dishes
  for insert to authenticated with check ((select public.is_owner()));
create policy "Owners edit dishes" on public.dishes
  for update to authenticated using ((select public.is_owner())) with check ((select public.is_owner()));

create policy "Public reads status of published dishes" on public.dish_status
  for select to anon, authenticated using (public.dish_is_published(dish_id));
create policy "Staff read status of non-archived dishes" on public.dish_status
  for select to authenticated using ((select public.is_staff_or_owner()) and public.dish_is_active(dish_id));
create policy "Owners read all status" on public.dish_status
  for select to authenticated using ((select public.is_owner()));
create policy "Staff and owners change status" on public.dish_status
  for update to authenticated
  using ((select public.is_owner()) or ((select public.is_staff_or_owner()) and public.dish_is_active(dish_id)))
  with check ((select public.is_owner()) or ((select public.is_staff_or_owner()) and public.dish_is_active(dish_id)));

-- Featured showcase: runs with the caller's rights, so the published-only rules above apply to visitors.
create view public.featured_dishes with (security_invoker = true) as
  select d.id, d.category_id, d.slug, d.price_mode, d.base_price, d.featured_order, d.image_path
  from public.dishes d join public.dish_status s on s.dish_id = d.id
  where d.is_featured and s.is_visible and s.is_available and d.archived_at is null;
revoke all on public.featured_dishes from public, anon, authenticated;
grant select on public.featured_dishes to anon, authenticated;
```

Deviations to confirm:
- `dish_status` gets no INSERT grant for anyone signed in, Owners included: its row is created by a trigger (M4), so `updated_by` can never be supplied by a client.
- A signed-in user with no role is the `authenticated` database role, so column limits for them are the Owner's column list; RLS still limits them to published rows, where `archived_at` is always null and `is_visible` always true. Public pages always read as `anon`.
- `dish_is_published` must be executable by `anon` (it backs the public policies).

## M3. Translations, portions, add-ons, dietary labels, RLS

Addition for your approval (A-1): since nothing may be deleted, `dish_portions`, `dish_addons`, `dietary_labels` and `dish_dietary_labels` get `archived_at`; without it a wrong portion, add-on or label link could never be retired.

```sql
create table public.category_translations (
  category_id uuid not null references public.categories(id),
  lang text not null check (lang in ('en', 'ne')),
  name text not null check (char_length(btrim(name)) between 1 and 120),
  primary key (category_id, lang));
create table public.dish_translations (
  dish_id uuid not null references public.dishes(id),
  lang text not null check (lang in ('en', 'ne')),
  name text not null check (char_length(btrim(name)) between 1 and 120),
  description text not null default '' check (char_length(description) <= 1000),
  primary key (dish_id, lang));
create table public.dish_portions (
  id uuid primary key default gen_random_uuid(),
  dish_id uuid not null references public.dishes(id),
  price integer not null check (price >= 0),
  sort_order integer not null default 0,
  is_default boolean not null default false,
  archived_at timestamptz);
create index dish_portions_dish_id_idx on public.dish_portions (dish_id);
create unique index dish_portions_one_default on public.dish_portions (dish_id) where is_default;
create table public.dish_portion_translations (
  portion_id uuid not null references public.dish_portions(id),
  lang text not null check (lang in ('en', 'ne')),
  name text not null check (char_length(btrim(name)) between 1 and 120),
  primary key (portion_id, lang));
create table public.dish_addons (
  id uuid primary key default gen_random_uuid(),
  dish_id uuid not null references public.dishes(id),
  price integer not null check (price >= 0),
  sort_order integer not null default 0,
  archived_at timestamptz);
create index dish_addons_dish_id_idx on public.dish_addons (dish_id);
create table public.dish_addon_translations (
  addon_id uuid not null references public.dish_addons(id),
  lang text not null check (lang in ('en', 'ne')),
  name text not null check (char_length(btrim(name)) between 1 and 120),
  primary key (addon_id, lang));
create table public.dietary_labels (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and char_length(slug) <= 80),
  sort_order integer not null default 0,
  archived_at timestamptz);
create table public.dietary_label_translations (
  label_id uuid not null references public.dietary_labels(id),
  lang text not null check (lang in ('en', 'ne')),
  name text not null check (char_length(btrim(name)) between 1 and 120),
  primary key (label_id, lang));
create table public.dish_dietary_labels (
  dish_id uuid not null references public.dishes(id),
  label_id uuid not null references public.dietary_labels(id),
  archived_at timestamptz,
  primary key (dish_id, label_id));
create index dish_dietary_labels_label_id_idx on public.dish_dietary_labels (label_id);

-- Parent lookups for policies (null when the row is archived, so every check on it fails).
create function public.portion_dish(_id uuid) returns uuid
language sql stable security definer set search_path = '' as $$
  select dish_id from public.dish_portions where id = _id and archived_at is null
$$;
create function public.addon_dish(_id uuid) returns uuid
language sql stable security definer set search_path = '' as $$
  select dish_id from public.dish_addons where id = _id and archived_at is null
$$;
create function public.label_is_active(_id uuid) returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.dietary_labels where id = _id and archived_at is null)
$$;
create function public.category_is_published(_id uuid) returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.categories where id = _id and is_visible and archived_at is null)
$$;
create function public.category_is_active(_id uuid) returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.categories where id = _id and archived_at is null)
$$;
revoke all on function public.portion_dish(uuid), public.addon_dish(uuid), public.label_is_active(uuid),
  public.category_is_published(uuid), public.category_is_active(uuid) from public, anon, authenticated;
grant execute on function public.portion_dish(uuid), public.addon_dish(uuid), public.label_is_active(uuid),
  public.category_is_published(uuid) to anon, authenticated, service_role;
grant execute on function public.category_is_active(uuid) to authenticated, service_role;

-- Same closed baseline and Owner policies on all nine tables. No DELETE.
do $$
declare t text;
begin
  foreach t in array array['category_translations','dish_translations','dish_portions',
    'dish_portion_translations','dish_addons','dish_addon_translations','dietary_labels',
    'dietary_label_translations','dish_dietary_labels'] loop
    execute format('revoke all on public.%I from public, anon, authenticated', t);
    execute format('alter table public.%I enable row level security', t);
    execute format('grant select, insert, update on public.%I to authenticated', t);
    execute format('create policy "Owners read all" on public.%I for select to authenticated using ((select public.is_owner()))', t);
    execute format('create policy "Owners add" on public.%I for insert to authenticated with check ((select public.is_owner()))', t);
    execute format('create policy "Owners edit" on public.%I for update to authenticated using ((select public.is_owner())) with check ((select public.is_owner()))', t);
  end loop;
end $$;

grant select on public.category_translations, public.dish_translations, public.dish_portion_translations,
  public.dish_addon_translations, public.dietary_label_translations to anon;
grant select (id, dish_id, price, sort_order, is_default) on public.dish_portions to anon;
grant select (id, dish_id, price, sort_order) on public.dish_addons to anon;
grant select (id, slug, sort_order) on public.dietary_labels to anon;
grant select (dish_id, label_id) on public.dish_dietary_labels to anon;

-- Public = published only. Staff = non-archived, including hidden dishes.
create policy "Public read" on public.category_translations for select to anon, authenticated
  using (public.category_is_published(category_id));
create policy "Staff read" on public.category_translations for select to authenticated
  using ((select public.is_staff_or_owner()) and public.category_is_active(category_id));
create policy "Public read" on public.dish_translations for select to anon, authenticated
  using (public.dish_is_published(dish_id));
create policy "Staff read" on public.dish_translations for select to authenticated
  using ((select public.is_staff_or_owner()) and public.dish_is_active(dish_id));
create policy "Public read" on public.dish_portions for select to anon, authenticated
  using (archived_at is null and public.dish_is_published(dish_id));
create policy "Staff read" on public.dish_portions for select to authenticated
  using (archived_at is null and (select public.is_staff_or_owner()) and public.dish_is_active(dish_id));
create policy "Public read" on public.dish_portion_translations for select to anon, authenticated
  using (public.dish_is_published(public.portion_dish(portion_id)));
create policy "Staff read" on public.dish_portion_translations for select to authenticated
  using ((select public.is_staff_or_owner()) and public.dish_is_active(public.portion_dish(portion_id)));
create policy "Public read" on public.dish_addons for select to anon, authenticated
  using (archived_at is null and public.dish_is_published(dish_id));
create policy "Staff read" on public.dish_addons for select to authenticated
  using (archived_at is null and (select public.is_staff_or_owner()) and public.dish_is_active(dish_id));
create policy "Public read" on public.dish_addon_translations for select to anon, authenticated
  using (public.dish_is_published(public.addon_dish(addon_id)));
create policy "Staff read" on public.dish_addon_translations for select to authenticated
  using ((select public.is_staff_or_owner()) and public.dish_is_active(public.addon_dish(addon_id)));
create policy "Public read" on public.dietary_labels for select to anon, authenticated
  using (archived_at is null);
create policy "Public read" on public.dietary_label_translations for select to anon, authenticated
  using (public.label_is_active(label_id));
create policy "Public read" on public.dish_dietary_labels for select to anon, authenticated
  using (archived_at is null and public.label_is_active(label_id) and public.dish_is_published(dish_id));
create policy "Staff read" on public.dish_dietary_labels for select to authenticated
  using (archived_at is null and (select public.is_staff_or_owner()) and public.dish_is_active(dish_id));
```

## M4. Integrity triggers

All are definer functions with `search_path = ''`, fire for every role including service_role, and have EXECUTE revoked from everyone (triggers do not need it).

```sql
-- 4.1 Links and keys cannot change after creation.
create function public.forbid_column_change() returns trigger
language plpgsql set search_path = '' as $$
declare col text;
begin
  foreach col in array tg_argv loop
    if to_jsonb(new) -> col is distinct from to_jsonb(old) -> col then
      raise exception '%.% cannot be changed after creation', tg_table_name, col using errcode = '23514';
    end if;
  end loop;
  return new;
end $$;
create trigger lock_keys before update on public.categories for each row execute function public.forbid_column_change('id');
create trigger lock_keys before update on public.dishes for each row execute function public.forbid_column_change('id');
create trigger lock_keys before update on public.dish_status for each row execute function public.forbid_column_change('dish_id');
create trigger lock_keys before update on public.category_translations for each row execute function public.forbid_column_change('category_id', 'lang');
create trigger lock_keys before update on public.dish_translations for each row execute function public.forbid_column_change('dish_id', 'lang');
create trigger lock_keys before update on public.dish_portions for each row execute function public.forbid_column_change('id', 'dish_id');
create trigger lock_keys before update on public.dish_portion_translations for each row execute function public.forbid_column_change('portion_id', 'lang');
create trigger lock_keys before update on public.dish_addons for each row execute function public.forbid_column_change('id', 'dish_id');
create trigger lock_keys before update on public.dish_addon_translations for each row execute function public.forbid_column_change('addon_id', 'lang');
create trigger lock_keys before update on public.dietary_label_translations for each row execute function public.forbid_column_change('label_id', 'lang');
create trigger lock_keys before update on public.dish_dietary_labels for each row execute function public.forbid_column_change('dish_id', 'label_id');

-- 4.2 What a dish needs before it can be shown (B-10 and "visible dish" rule).
create function public.assert_dish_publishable(_dish uuid) returns void
language plpgsql security definer set search_path = '' as $$
declare d public.dishes;
begin
  select * into d from public.dishes where id = _dish;
  if d.archived_at is not null then
    raise exception 'An archived dish cannot be shown' using errcode = '23514';
  end if;
  if not exists (select 1 from public.dish_translations where dish_id = _dish and lang = 'en') then
    raise exception 'A dish needs an English name before it can be shown' using errcode = '23514';
  end if;
  if d.price_mode = 'portions' and (select count(*) from public.dish_portions
       where dish_id = _dish and is_default and archived_at is null) <> 1 then
    raise exception 'A portion-priced dish needs exactly one default portion before it can be shown' using errcode = '23514';
  end if;
end $$;

-- 4.3 dish_status: server-side stamp, archived dishes stay hidden and unavailable.
create function public.dish_status_guard() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  new.updated_by := (select auth.uid());
  new.updated_at := now();
  if (new.is_visible or new.is_available)
     and exists (select 1 from public.dishes where id = new.dish_id and archived_at is not null) then
    raise exception 'An archived dish cannot be shown or made available' using errcode = '23514';
  end if;
  if new.is_visible and (tg_op = 'INSERT' or not old.is_visible) then
    perform public.assert_dish_publishable(new.dish_id);
  end if;
  return new;
end $$;
create trigger dish_status_guard before insert or update on public.dish_status
  for each row execute function public.dish_status_guard();

-- 4.4 dishes: category, image folder, featured (B-9), price mode.
create function public.dishes_guard() returns trigger
language plpgsql security definer set search_path = '' as $$
declare cat_archived timestamptz;
begin
  if tg_op = 'INSERT' or new.category_id is distinct from old.category_id
     or (old.archived_at is not null and new.archived_at is null) then
    select archived_at into cat_archived from public.categories where id = new.category_id for share;
    if cat_archived is not null then
      raise exception 'A dish cannot be placed in an archived category' using errcode = '23514';
    end if;
  end if;
  if new.image_path is not null and new.image_path !~ ('^' || new.id::text ||
     '/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.(jpg|png|webp)$') then
    raise exception 'image_path must be a file in this dish''s own folder' using errcode = '23514';
  end if;
  if new.is_featured and (tg_op = 'INSERT' or not old.is_featured) then
    if new.archived_at is not null or not exists (select 1 from public.dish_status
         where dish_id = new.id and is_visible and is_available) then
      raise exception 'Only a visible, available, non-archived dish can be featured' using errcode = '23514';
    end if;
  end if;
  if new.price_mode = 'fixed' and exists (select 1 from public.dish_portions
       where dish_id = new.id and archived_at is null) then
    raise exception 'Archive the portions before switching this dish to a fixed price' using errcode = '23514';
  end if;
  return new;
end $$;
create trigger dishes_guard before insert or update on public.dishes
  for each row execute function public.dishes_guard();

-- 4.5 New dish gets its status row (hidden, unavailable); archiving hides it. Restoring does not republish.
create function public.dishes_sync_status() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  if tg_op = 'INSERT' then
    insert into public.dish_status (dish_id) values (new.id);
  elsif old.archived_at is null and new.archived_at is not null then
    update public.dish_status set is_visible = false, is_available = false where dish_id = new.id;
  end if;
  return null;
end $$;
create trigger dishes_sync_status after insert or update on public.dishes
  for each row execute function public.dishes_sync_status();

-- 4.6 Portions: only on portion-priced dishes; choosing a new default clears the old one.
create function public.dish_portions_guard() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  if new.archived_at is not null then
    new.is_default := false;
  elsif not exists (select 1 from public.dishes where id = new.dish_id and price_mode = 'portions') then
    raise exception 'Portions can only belong to a portion-priced dish' using errcode = '23514';
  end if;
  if new.is_default and (tg_op = 'INSERT' or not old.is_default) then
    update public.dish_portions set is_default = false
      where dish_id = new.dish_id and id <> new.id and is_default;
  end if;
  return new;
end $$;
create trigger dish_portions_guard before insert or update on public.dish_portions
  for each row execute function public.dish_portions_guard();

-- 4.7 A shown dish must stay publishable: checked at commit, so a default swap is one statement.
create function public.recheck_dish_publishable() returns trigger
language plpgsql security definer set search_path = '' as $$
declare _dish uuid := (to_jsonb(new) ->> tg_argv[0])::uuid;
begin
  if exists (select 1 from public.dish_status where dish_id = _dish and is_visible) then
    perform public.assert_dish_publishable(_dish);
  end if;
  return null;
end $$;
create constraint trigger dishes_publish_recheck after update on public.dishes
  deferrable initially deferred for each row execute function public.recheck_dish_publishable('id');
create constraint trigger dish_portions_publish_recheck after insert or update on public.dish_portions
  deferrable initially deferred for each row execute function public.recheck_dish_publishable('dish_id');

-- 4.8 Categories (B-11). An archived category is also hidden.
create function public.categories_guard() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  if old.archived_at is null and new.archived_at is not null then
    if exists (select 1 from public.dishes where category_id = new.id and archived_at is null) then
      raise exception 'Archive or move this category''s dishes first' using errcode = '23514';
    end if;
    new.is_visible := false;
  elsif new.archived_at is not null and new.is_visible then
    raise exception 'An archived category cannot be shown' using errcode = '23514';
  end if;
  return new;
end $$;
create trigger categories_guard before update on public.categories
  for each row execute function public.categories_guard();

-- 4.9 Close every function, then re-open only the policy helpers.
revoke execute on all functions in schema public from public, anon, authenticated;
grant execute on function public.is_owner(), public.is_staff_or_owner(), public.dish_is_active(uuid),
  public.category_is_active(uuid) to authenticated;
grant execute on function public.dish_is_published(uuid), public.category_is_published(uuid),
  public.portion_dish(uuid), public.addon_dish(uuid), public.label_is_active(uuid) to anon, authenticated;
```

Rule coverage: Staff cannot touch `is_featured` (no UPDATE policy on `dishes` for them); "English required" is enforced at publish time plus the locked `lang` key and no DELETE; "one default" is the partial unique index plus 4.6; the last-owner guard is in M1.

## M5. dish-images bucket and storage policies

1. Bucket via the storage tool (not SQL): name `dish-images`, public, limit 2 MB, types `image/jpeg`, `image/png`, `image/webp`. Afterwards I read back `file_size_limit` and correct it if it is not exactly 2097152.
2. Migration:

```sql
create policy "Owners upload dish images" on storage.objects for insert to authenticated
  with check (bucket_id = 'dish-images' and (select public.is_owner()));
create policy "Owners replace dish images" on storage.objects for update to authenticated
  using (bucket_id = 'dish-images' and (select public.is_owner()))
  with check (bucket_id = 'dish-images' and (select public.is_owner()));
create policy "Owners delete dish images" on storage.objects for delete to authenticated
  using (bucket_id = 'dish-images' and (select public.is_owner()));
```

Two points for your decision:
- **Public buckets are currently blocked in this workspace** (the tool returned `public_buckets_blocked` yesterday). Either an admin enables public buckets in workspace Settings → Privacy & Security, or the fallback is a private `dish-images` bucket plus one read policy `for select to anon, authenticated using (bucket_id = 'dish-images')`, with photos served through the site's existing photo address.
- Replace and delete through the storage API normally also need the caller to be able to read the object row. If the owner test for replace/delete fails, the fix is one more policy, `for select to authenticated using (bucket_id = 'dish-images' and (select public.is_owner()))`. I will not add it unless the test shows it is needed and you agree.

## M6 (documented only, not applied): MFA switch-on for Phase C (B-12)

```sql
create function public.owner_mfa_ok() returns boolean
language sql stable security definer set search_path = '' as $$
  select not public.is_owner() or coalesce((select auth.jwt() ->> 'aal'), '') = 'aal2'
$$;
revoke all on function public.owner_mfa_ok() from public, anon;
grant execute on function public.owner_mfa_ok() to authenticated;
-- then, for every menu table and for dish-images objects, one restrictive policy per write action:
-- create policy "Owner writes need MFA" on public.<table> as restrictive for insert to authenticated
--   with check ((select public.owner_mfa_ok()));   (same for update; for storage add bucket_id = 'dish-images')
```

## Code step (after the schema is verified)

- `src/lib/roles.ts`: `AppRole`, `roleSatisfies(role, required)` (owner satisfies staff), shared error messages.
- `src/lib/roles.server.ts`: `loadRole(supabase, userId)` reads `user_roles` with the caller's own client on every request; nothing is taken from the token.
- `requireRole(required)`: a function middleware that chains the existing `requireSupabaseAuth`, calls `loadRole`, throws `Forbidden` when the role is missing or too low, and adds `role` to the context.
- `src/test/role-guard.test.ts`: no session is rejected as Unauthorized; a session with no role, and staff asking for an owner action, are rejected as Forbidden; staff passes staff; owner passes both.
- `src/lib/menu.functions.ts` / `menu.server.ts`: public reader repointed to the new tables (see M0).
- The service-role client (`supabaseAdmin`) is imported only inside a handler, after `requireRole('owner')` has passed. It is used for role changes that never create an Owner.

## Tests (run only after your approval)

SQL tests run as one `do $$ ... $$` block per actor that ends with `raise exception 'ROLLED BACK: <results>'`, so every fixture is undone even if the tool does not accept `begin/rollback`. Inside, the actor is simulated with `set local role` and `set_config('request.jwt.claims', ...)`. Two temporary test accounts are needed so `user_roles` rows can exist; I create them through the auth admin API (not by editing auth tables), give them roles only inside the rolled-back blocks, and remove them afterwards, with your approval.

- **anon / signed-in with no role**: see only published rows; cannot select hidden, archived or non-granted columns (`updated_by`, `archived_at` for anon); every insert/update/delete is refused; featured view shows only featured + visible + available + non-archived.
- **staff**: sees hidden non-archived dishes, never archived ones; can change `is_available` and `is_visible`; is refused or affects 0 rows on price, `is_featured`, `image_path`, slug, category, translations, portions, add-ons, labels, `user_roles`, any insert and any delete; cannot forge `updated_by` or `updated_at`.
- **owner**: insert/select/update on every menu table including archived rows; delete refused everywhere; cannot write `user_roles`.
- **integrity**: each rule in section 4 gets one failing and one passing case (immutable links, default portion swap, publish requirements, archive hides, restore does not republish, featured transition, category archive, archived category reference, image folder, auto status row, last owner).
- **storage**: policy checks as anon, no-role, staff and owner in a rolled-back block; SVG and a 2.1 MB file rejected by the bucket limits through the storage API; before/after snapshot of bucket `database_export_30_11_26` (bucket row, object id, size, updated time) must be identical, and no policy text may mention it.

## Answers

**b) Proving no default grants remain.** After each migration: `select relname, relacl from pg_class where relnamespace = 'public'::regnamespace and relkind in ('r','v','S')`, `select proname, proacl from pg_proc where pronamespace = 'public'::regnamespace`, `has_table_privilege` / `has_function_privilege` for `anon` and `authenticated` on every object, and the `pg_default_acl` rows for `postgres` in `public`. Plus a canary: a throwaway table created and rolled back in a `do` block, whose ACL must show nothing for `anon` or `authenticated`. Two limits: the PUBLIC execute default on functions is global and cannot be removed per schema, so every function is revoked explicitly (4.9) and checked; and objects created by the platform's own `supabase_admin` role keep that role's defaults, which migrations cannot alter and never create objects under.

**c) Service-role key.** Available to server code as `SUPABASE_SERVICE_ROLE_KEY` (already in Secrets, non-VITE, never in the repo; its value cannot be viewed). No fallback function is needed.

**d) Drizzle.** `drizzle/schema.ts` is an intentionally blank placeholder and does not mirror the schema. The migration tool writes each SQL file, journal entry and snapshot under `drizzle/migrations/` and regenerates `src/integrations/supabase/types.ts`; nothing is hand-edited. Applied migrations are recorded in `drizzle.__drizzle_migrations` (that table exists; `supabase_migrations.schema_migrations` does not). The journal currently holds yesterday's two entries; M0 to M5 append after them.

**e) Conflicts.**
- No dry run exists: the migration tool applies on call, so this plan is the review step. DROP statements pause for your yes.
- Bucket rows cannot be created or changed in a migration; M5 is a tool call plus a policy migration.
- Public buckets are blocked by workspace policy (see M5).
- `src/integrations/supabase/` is generated; I recommend `src/lib/role-middleware.ts` instead of `src/integrations/supabase/role-middleware.ts`. Tell me if you still want it in that folder.
- Future tables will need explicit grants once the defaults are closed; AGENTS.md gets one rule saying so.

**f) Auth settings.** Lovable Cloud has no separate dashboard. Nothing below will be changed without your approval.
- I can set, on request: public sign-up on/off (currently off), anonymous sign-ins (off), auto-confirm email (off), leaked-password check, requiring the current password for a password change, the hourly auth-email limit, email sign-in (currently on), social providers (none).
- You set in More → Users → Settings: password minimum length and character rules (Email tab), Site URL and allowed redirect addresses (Advanced).
- Not available or not confirmed: session length and inactivity sign-out cannot be configured; app-user MFA (TOTP) has no documented setting, so I can't confirm from here that it is switched on. Phase C's first step is to test enrolment with a test account before B-5/B-12 rely on it.

**g) UI impact.** No page, route, component, content or style file is touched. The only existing code changed is the menu data reader described in M0, so `/menu` keeps its current look and empty state.

## Order of work after approval

M0 → M1 → S1 → M2 → M3 → M4 → M5, with the verification queries after each, then the test suite, then the code step.
