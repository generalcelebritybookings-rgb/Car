-- Create profiles table if it doesn't exist
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  full_name text,
  recovery_amount numeric default 0,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

-- Enable RLS on profiles
alter table public.profiles enable row level security;

-- Create RLS policies for profiles
create policy "Users can view their own profile" on public.profiles
  for select using (auth.uid() = id);

create policy "Users can update their own profile" on public.profiles
  for update using (auth.uid() = id);

create policy "Users can insert their own profile" on public.profiles
  for insert with check (auth.uid() = id);

-- Create withdrawals table if it doesn't exist
create table if not exists public.withdrawals (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  amount numeric not null,
  method text not null,
  status text default 'pending',
  wallet_address text,
  bank_name text,
  account_number text,
  routing_number text,
  delivery_address text,
  bitso_email text,
  notes text,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

-- Enable RLS on withdrawals
alter table public.withdrawals enable row level security;

-- Create RLS policies for withdrawals
create policy "Users can view their own withdrawals" on public.withdrawals
  for select using (auth.uid() = user_id);

create policy "Users can create their own withdrawals" on public.withdrawals
  for insert with check (auth.uid() = user_id);

create policy "Users can update their own withdrawals" on public.withdrawals
  for update using (auth.uid() = user_id);
