-- EASY HOUSE: Supabase схем (ганц бүтээгдэхүүн). SQL editor дээр нэг удаа ажиллуулна.
-- Бүх хүснэгтэд RLS идэвхтэй, олон нийтийн policy байхгүй: зөвхөн серверийн service-role түлхүүрээр хандана.

create table if not exists site_settings (
  key text primary key,           -- 'pricing' | 'contact'
  value jsonb not null,
  updated_at timestamptz not null default now()
);

create table if not exists orders (
  id uuid primary key default gen_random_uuid(),
  ref text unique not null,
  created_at timestamptz not null default now(),
  status text not null default 'new' check (status in ('new','contacted','confirmed','cancelled','done')),
  full_name text not null,
  phone text not null,
  email text,
  region text not null check (region in ('ub','rural')),
  location text not null,
  install_on boolean not null default true,
  options jsonb not null default '[]',
  base_price_mnt bigint not null,
  install_fee_mnt bigint not null,
  delivery_fee_mnt bigint not null default 0,
  estimated_total_mnt bigint not null,
  price_confirmed boolean not null default false,   -- захиалгын үед үнэ баталгаажсан эсэх
  transport_quote_mnt bigint,
  comments text,
  staff_note text
);

create table if not exists contact_messages (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  full_name text not null,
  phone text not null,
  message text not null,
  handled boolean not null default false
);

alter table site_settings enable row level security;
alter table orders enable row level security;
alter table contact_messages enable row level security;

-- Зураг, 3D (GLB) файлын сав (олон нийт уншина, зөвхөн сервер бичнэ)
insert into storage.buckets (id, name, public) values ('product-assets', 'product-assets', true) on conflict do nothing;

-- Хуучин суулгалтад: alter table orders add column if not exists delivery_fee_mnt bigint not null default 0;
