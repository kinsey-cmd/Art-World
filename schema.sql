-- Run once in Supabase: SQL Editor > New query
create table profiles(id uuid primary key references auth.users on delete cascade, name text, phone text, email text, created_at timestamptz default now());
create table enquiries(id bigint generated always as identity primary key, user_id uuid not null default auth.uid() references profiles(id) on delete cascade, product text not null, details text not null, created_at timestamptz default now());
create table admins(user_id uuid primary key references auth.users on delete cascade);

create function is_admin() returns boolean language sql security definer set search_path=public as
$$ select exists(select 1 from admins where user_id=auth.uid()) $$;

create function handle_new_user() returns trigger language plpgsql security definer set search_path=public as
$$ begin insert into profiles(id,name,phone,email) values(new.id,new.raw_user_meta_data->>'name',new.raw_user_meta_data->>'phone',new.email); return new; end $$;
create trigger on_signup after insert on auth.users for each row execute function handle_new_user();

alter table profiles enable row level security;
alter table enquiries enable row level security;
alter table admins enable row level security;
create policy "own or admin profile" on profiles for select using (id=auth.uid() or is_admin());
create policy "update own profile" on profiles for update using (id=auth.uid());
create policy "add own enquiry" on enquiries for insert with check (user_id=auth.uid());
create policy "see own or admin enquiries" on enquiries for select using (user_id=auth.uid() or is_admin());
create policy "see own admin row" on admins for select using (user_id=auth.uid());

-- Customers can edit or delete their own enquiries (the Edit and Delete
-- buttons under "Your enquiries" on the site).
drop policy if exists "update own enquiry" on enquiries;
create policy "update own enquiry" on enquiries for update using (user_id=auth.uid()) with check (user_id=auth.uid());
drop policy if exists "delete own enquiry" on enquiries;
create policy "delete own enquiry" on enquiries for delete using (user_id=auth.uid() or is_admin());

-- Admins can delete an enquiry (this is the Delete button on admin.html).
-- Already set up the rest? Run just the lines below.
drop policy if exists "admin deletes enquiries" on enquiries;
create policy "admin deletes enquiries" on enquiries for delete using (is_admin());

-- Reviews from the review box in the contact area.
-- Everyone (logged in or not) can read the reviews and can add one.
-- The customer who wrote a review can edit or delete it (user_id is set
-- from the login, and is empty for a review written without an account).
-- An admin can also delete any review.
create table if not exists reviews(
  id bigint generated always as identity primary key,
  user_id uuid default auth.uid() references profiles(id) on delete set null,
  rating int check (rating is null or rating between 1 and 5),
  name text,
  text text,
  created_at timestamptz default now()
);

-- If you already ran the first reviews block, this line adds the owner column.
alter table reviews add column if not exists user_id uuid default auth.uid() references profiles(id) on delete set null;

alter table reviews enable row level security;

drop policy if exists "anyone can add a review" on reviews;
create policy "anyone can add a review" on reviews for insert with check (user_id is null or user_id = auth.uid());

drop policy if exists "everyone reads reviews" on reviews;
create policy "everyone reads reviews" on reviews for select using (true);

drop policy if exists "admins read reviews" on reviews;

drop policy if exists "update own review" on reviews;
create policy "update own review" on reviews for update using (user_id = auth.uid()) with check (user_id = auth.uid());

drop policy if exists "admins delete reviews" on reviews;
drop policy if exists "delete own or admin review" on reviews;
create policy "delete own or admin review" on reviews for delete using (user_id = auth.uid() or is_admin());

-- ===== ONE PICTURE WITH A REVIEW =====
-- The picture is kept in a public storage bucket named "reviews".
-- Run these lines once in the SQL Editor.
alter table reviews add column if not exists pic text;

insert into storage.buckets (id, name, public)
values ('reviews', 'reviews', true)
on conflict (id) do update set public = true;

drop policy if exists "anyone reads review pictures" on storage.objects;
create policy "anyone reads review pictures" on storage.objects
  for select using (bucket_id = 'reviews');

drop policy if exists "anyone adds a review picture" on storage.objects;
create policy "anyone adds a review picture" on storage.objects
  for insert to anon, authenticated with check (bucket_id = 'reviews');

-- The photo is removed when the review is deleted, so the bucket does not
-- fill with old files. An admin can remove any photo; a customer can remove
-- the one they added while logged in.
drop policy if exists "admins delete review pictures" on storage.objects;
create policy "admins delete review pictures" on storage.objects
  for delete using (bucket_id = 'reviews' and is_admin());

drop policy if exists "owner deletes review picture" on storage.objects;
create policy "owner deletes review picture" on storage.objects
  for delete using (bucket_id = 'reviews' and owner_id = auth.uid());


-- ===== ORDER STEPS (pending, viewed, confirmed, payment) =====
-- Run these lines once in the Supabase SQL Editor.
-- new = the customer just asked, viewed = an admin has seen it,
-- confirmed = the order is accepted, paid = payment successful,
-- partial = partly paid.
alter table enquiries add column if not exists status text not null default 'new';
create index if not exists enquiries_status on enquiries(status);

-- An admin can move an order to the next step
-- (the Viewed, Order confirmed, Payment successful and Partial payment buttons).
drop policy if exists "admin updates enquiries" on enquiries;
create policy "admin updates enquiries" on enquiries for update using (is_admin()) with check (is_admin());

-- A customer may still edit the details, but must not change the step.
create or replace function keep_status() returns trigger language plpgsql security definer set search_path=public as
$$ begin if not is_admin() then new.status := old.status; end if; return new; end $$;
drop trigger if exists keep_status on enquiries;
create trigger keep_status before update on enquiries for each row execute function keep_status();

-- Live updates: the customer page shows a new step at once, without a reload.
-- Safe to run more than once.
do $$ begin
  if not exists (
    select 1 from pg_publication_tables
    where pubname = 'supabase_realtime' and tablename = 'enquiries'
  ) then
    alter publication supabase_realtime add table enquiries;
  end if;
end $$;

-- After you create your own account on the site, make yourself admin:
-- insert into admins select id from auth.users where email='YOUR_EMAIL_HERE';
