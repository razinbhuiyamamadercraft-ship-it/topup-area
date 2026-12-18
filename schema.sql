-- খসড়া স্কিমা (ভবিষ্যতের জন্য, এখন ব্যবহার হয় না)
create table profiles (id uuid primary key references auth.users, name text, role text not null default 'customer');
create table packages (id text primary key, game text, kind text, label text, quantity int, price int check (price > 0), enabled bool default true);
create table orders (
  id text primary key, idempotency_key text unique not null, customer_id uuid references profiles(id),
  package_id text references packages(id), player_id text, phone text, amount int not null, currency text default 'BDT',
  payment_status text default 'pending', delivery_status text default 'pending', created_at timestamptz default now());
create table payments (id uuid primary key default gen_random_uuid(), order_id text references orders(id), gateway text,
  gateway_ref text unique not null, amount int, currency text, verified_at timestamptz);
alter table orders enable row level security;
create policy "own orders" on orders for select using (customer_id = auth.uid());
