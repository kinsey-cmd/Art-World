-- Clear all fake customer data. Run this in the Supabase SQL Editor.
-- Do NOT run it if you have real customer data you want to keep.
--
-- Products are stored in products.js, not in the database, so they stay.
-- The admin account stays (do not delete it).

-- 1. Remove all customer enquiries (orders)
delete from enquiries;

-- 2. Remove all customer reviews
delete from reviews;

-- 3. Remove all customer profiles
delete from profiles;

-- After this, also do these by hand in the Supabase dashboard:
--   Authentication -> Users : delete the fake customer accounts.
--     Keep the account you use for admin (artworldd00@gmail.com).
--   Storage -> reviews bucket : delete the leftover photo files.
--
-- The admins table and the products list are NOT touched by this script.