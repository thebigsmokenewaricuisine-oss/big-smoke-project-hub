create type public.app_role as enum ('admin');

create table public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  role public.app_role not null,
  created_at timestamptz not null default now(),
  unique (user_id, role)
);
grant select on public.user_roles to authenticated;
grant all on public.user_roles to service_role;
alter table public.user_roles enable row level security;
create policy "Users can read their own roles" on public.user_roles
  for select to authenticated using (user_id = auth.uid());

create or replace function public.has_role(_user_id uuid, _role public.app_role)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.user_roles where user_id = _user_id and role = _role
  )
$$;

create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create table public.menu_items (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(btrim(name)) between 1 and 120),
  description text not null default '' check (char_length(description) <= 600),
  category text not null default '' check (char_length(category) <= 60),
  price_npr integer not null check (price_npr >= 0 and price_npr <= 1000000),
  image_path text check (image_path is null or char_length(image_path) <= 300),
  is_available boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index menu_items_order_idx on public.menu_items (category, sort_order, name);
grant select on public.menu_items to anon, authenticated;
grant insert, update, delete on public.menu_items to authenticated;
grant all on public.menu_items to service_role;
alter table public.menu_items enable row level security;
create policy "Anyone can view the menu" on public.menu_items
  for select to anon, authenticated using (true);
create policy "Admins can add dishes" on public.menu_items
  for insert to authenticated with check (public.has_role(auth.uid(), 'admin'));
create policy "Admins can edit dishes" on public.menu_items
  for update to authenticated
  using (public.has_role(auth.uid(), 'admin'))
  with check (public.has_role(auth.uid(), 'admin'));
create policy "Admins can delete dishes" on public.menu_items
  for delete to authenticated using (public.has_role(auth.uid(), 'admin'));
create trigger menu_items_set_updated_at before update on public.menu_items
  for each row execute function public.set_updated_at();

create table public.site_settings (
  id boolean primary key default true check (id),
  order_whatsapp_number text not null default ''
    check (order_whatsapp_number ~ '^(\+[1-9][0-9]{7,14})?$' and order_whatsapp_number <> '+9779869217263'),
  updated_at timestamptz not null default now()
);
grant select on public.site_settings to anon, authenticated;
grant update on public.site_settings to authenticated;
grant all on public.site_settings to service_role;
alter table public.site_settings enable row level security;
create policy "Anyone can read site settings" on public.site_settings
  for select to anon, authenticated using (true);
create policy "Admins can change site settings" on public.site_settings
  for update to authenticated
  using (public.has_role(auth.uid(), 'admin'))
  with check (public.has_role(auth.uid(), 'admin'));
create trigger site_settings_set_updated_at before update on public.site_settings
  for each row execute function public.set_updated_at();
insert into public.site_settings (id, order_whatsapp_number) values (true, '');

create policy "Admins can view menu photos" on storage.objects
  for select to authenticated
  using (bucket_id = 'menu-photos' and public.has_role(auth.uid(), 'admin'));
create policy "Admins can upload menu photos" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'menu-photos' and public.has_role(auth.uid(), 'admin'));
create policy "Admins can replace menu photos" on storage.objects
  for update to authenticated
  using (bucket_id = 'menu-photos' and public.has_role(auth.uid(), 'admin'))
  with check (bucket_id = 'menu-photos' and public.has_role(auth.uid(), 'admin'));
create policy "Admins can delete menu photos" on storage.objects
  for delete to authenticated
  using (bucket_id = 'menu-photos' and public.has_role(auth.uid(), 'admin'));

do $$
begin
  if exists (select 1 from pg_policies where roles && array['public', 'anon']::name[] and concat(qual, ' ', with_check) ~ '(^|[^A-Za-z0-9_.]|public\.)has_role\(') then
    raise exception 'a policy that calls has_role still applies to anon: add to authenticated before this revoke';
  end if;
end $$;
revoke execute on function public.has_role(uuid, public.app_role) from public, anon;
grant execute on function public.has_role(uuid, public.app_role) to authenticated, service_role;
revoke execute on function public.set_updated_at() from public, anon, authenticated;