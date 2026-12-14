-- Reviews for the review box in the contact area.
-- Run this whole file once in the Supabase SQL Editor:
--   1. Open your project, then SQL Editor, then New query.
--   2. Paste this file.
--   3. Click Run.
-- It is safe to run more than once.

create table if not exists reviews(
  id bigint generated always as identity primary key,
  user_id uuid default auth.uid() references profiles(id) on delete set null,
  rating int check (rating is null or rating between 1 and 5),
  name text,
  text text,
  created_at timestamptz default now()
);

-- Adds the owner column to a reviews table that was made earlier.
alter table reviews add column if not exists user_id uuid default auth.uid() references profiles(id) on delete set null;

alter table reviews enable row level security;

-- Anyone, logged in or not, can add a review.
drop policy if exists "anyone can add a review" on reviews;
create policy "anyone can add a review" on reviews for insert with check (user_id is null or user_id = auth.uid());

-- Everyone who visits the site can read every review.
drop policy if exists "everyone reads reviews" on reviews;
create policy "everyone reads reviews" on reviews for select using (true);

-- The customer who wrote a review can edit it.
drop policy if exists "admins read reviews" on reviews;
drop policy if exists "update own review" on reviews;
create policy "update own review" on reviews for update using (user_id = auth.uid()) with check (user_id = auth.uid());

-- The customer who wrote a review can delete it, and an admin can delete any review.
drop policy if exists "admins delete reviews" on reviews;
drop policy if exists "delete own or admin review" on reviews;
create policy "delete own or admin review" on reviews for delete using (user_id = auth.uid() or is_admin());
