-- Run this in the Supabase SQL editor for your project.

create table if not exists public.postings (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  title text not null,
  url text not null,
  start_date date,
  end_date date not null,
  memo text,
  created_at timestamptz not null default now()
);

create index if not exists postings_user_id_idx on public.postings (user_id);
create index if not exists postings_end_date_idx on public.postings (end_date);

alter table public.postings enable row level security;

create policy "Users can view their own postings"
  on public.postings for select
  using (auth.uid() = user_id);

create policy "Users can insert their own postings"
  on public.postings for insert
  with check (auth.uid() = user_id);

create policy "Users can update their own postings"
  on public.postings for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "Users can delete their own postings"
  on public.postings for delete
  using (auth.uid() = user_id);
