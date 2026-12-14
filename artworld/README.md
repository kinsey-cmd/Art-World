# Art World website: setup (about 15 minutes, free tiers)

1. Create a free project at supabase.com. In SQL Editor, paste and run `schema.sql`.
2. Project Settings > API: copy the Project URL and anon public key into `config.js`. Also put in your real WhatsApp, phone, email and Instagram.
3. Authentication > URL Configuration: set Site URL to your live site address once hosted.
4. Host the folder: drag it onto netlify.com/drop (or use Vercel / GitHub Pages / Cloudflare Pages). It then works anywhere, without your laptop.
5. Open the live site, sign up with your own email, then run the commented `insert into admins ...` line at the bottom of `schema.sql` with your email.
6. View customer enquiries at `yoursite/admin.html`.

Already ran `schema.sql` earlier? Run the blocks near the bottom of it:

- the `update own enquiry`, `delete own enquiry` and `admin deletes enquiries` policies, to switch on the Edit and Delete buttons for customers and the Delete button in `admin.html`.
- the `reviews` table and its policies, to switch on the review box and the reviews box in the contact area. Everyone can read and add a review. A logged-in customer can edit or delete their own review, and an admin can delete any review. Reviews written without a login belong to nobody, so only an admin can delete them. This block is also in `reviews.sql` (reviews only, safe to run again).

Notes: in Supabase, Authentication > Sign In / Providers > User Signups, keep **Confirm email** off. Customers who leave the email empty log in with their phone number, and they cannot click a link in an email. With it on, they can make an account but cannot log in. Sign-up asks for a phone number (required) and an email (optional). Supabase needs an email to log in, so a customer who leaves the email empty gets a private internal address from the phone number: that customer logs in with the phone number + password. A customer who gives an email can log in with either the email or the phone number. Phone-only customers cannot get password-reset mails. Phone-number login through an SMS provider (such as Twilio, which is paid) is not used. Passwords are handled by Supabase and never stored by this site. The anon key is meant to be public; the row-level security rules in `schema.sql` are what keep data private.
