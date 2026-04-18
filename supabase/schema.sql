-- Enable required extensions
create extension if not exists "uuid-ossp";
create extension if not exists "pgcrypto";

-- Users profiles (extend auth.users)
create table if not exists public.profiles (
id uuid references auth.users on delete cascade primary key,
  is_admin boolean default false,
  name text not null,
  email text,
  subscription_plan text check (subscription_plan in ('monthly', 'yearly')) default 'monthly',
  subscription_status text check (subscription_status in ('active', 'inactive', 'lapsed', 'cancelled')) default 'inactive',
  renewal_date timestamp with time zone,
  charity_id uuid references public.charities(id),
  charity_percent integer check (charity_percent >= 10 and charity_percent <= 50) default 10,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.profiles enable row level security;
create policy "Users can view own profile" on public.profiles for select using (auth.uid() = id);
create policy "Users can update own profile" on public.profiles for update using (auth.uid() = id);

-- Scores (user latest 5 enforced in app logic)
create table if not exists public.user_scores (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.profiles(id) on delete cascade not null,
  date date not null,
  stableford_score integer check (stableford_score >=1 and stableford_score <=45),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null,
  unique(user_id, date)
);

create index user_scores_user_date_idx on public.user_scores(user_id, date desc);
alter table public.user_scores enable row level security;
create policy "Users view/edit own scores" on public.user_scores for all using (auth.uid() = user_id);
create policy "Admins full access" on public.user_scores for all to authenticated using (true) with check (true); -- role later

-- Charities
create table if not exists public.charities (
  id uuid default uuid_generate_v4() primary key,
  name text not null,
  category text,
  description text,
  featured boolean default false,
  upcoming_event text,
  image_url text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.charities enable row level security;
create policy "Public read charities" on public.charities for select using (true);
create policy "Admins CRUD" on public.charities for all using (false); -- admin role

-- Monthly draws
create table if not exists public.monthly_draws (
  id uuid default uuid_generate_v4() primary key,
  month text not null unique, -- YYYY-MM
  draw_logic text check (draw_logic in ('random', 'algorithmic')),
  winning_numbers integer[] not null, -- [1-45] x5
  tier5_pool numeric(10,2),
  tier4_pool numeric(10,2),
  tier3_pool numeric(10,2),
  rollover_from_prev numeric(10,2) default 0,
  published boolean default false,
  published_at timestamp with time zone,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.monthly_draws enable row level security;
create policy "Public view published draws" on public.monthly_draws for select using (published);

-- Winners (post-draw matching)
create table if not exists public.draw_winners (
  id uuid default uuid_generate_v4() primary key,
  draw_id uuid references public.monthly_draws(id) on delete cascade,
  user_id uuid references public.profiles(id) on delete cascade,
  match_count integer check (match_count in (3,4,5)),
  prize_amount numeric(10,2),
  proof_url text, -- uploadthing url
  proof_status text check (proof_status in ('not_submitted', 'pending', 'approved', 'rejected')) default 'not_submitted',
  payout_status text check (payout_status in ('pending', 'paid')) default 'pending',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

create index draw_winners_user_idx on public.draw_winners(user_id);
alter table public.draw_winners enable row level security;
create policy "Users own winners" on public.draw_winners for select using (auth.uid() = user_id);
create policy "Admins all" on public.draw_winners for all using (true);

-- Trigger for updated_at
create or replace function public.handle_updated_at()
returns trigger as $$
begin
  new.updated_at = timezone('utc'::text, now());
  return new;
end;
$$ language plpgsql security definer;

create or replace trigger handle_updated_at_profs
  before update on public.profiles
  for each row execute procedure public.handle_updated_at();

create or replace trigger handle_updated_at_scores
  before update on public.user_scores
  for each row execute procedure public.handle_updated_at();

-- Seed sample data (run once)
-- insert into public.charities ... (from mock-data)
-- etc.

