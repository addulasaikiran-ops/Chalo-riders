# Chalo Riders

Vehicle rental website with an hourly price estimator, WhatsApp booking and a protected admin dashboard.

## Included
- Customer page with fleet, weekday and weekend rates and common questions.
- Price estimator: part hours round up, and each hour is charged at the rate of the day it starts on (India time). Confirm this rule matches how you bill.
- WhatsApp click-to-chat configured for the supplied business number.
- Private admin sign-in with Supabase Auth and server-side admin allowlist verification.
- Admin fleet availability/maintenance controls and booking status management.
- Additive Supabase schema migration with row-level security (RLS).
- Seed fleet: 3 Suzuki scooters, 1 Bajaj Pulsar, 1 Mahindra Thar.

**Vehicle naming:** "Thor jeep" was interpreted as Mahindra Thar. Confirm the exact model before launch. Scooter models, prices, pickup address, rental rules and document requirements are not yet confirmed.

## Stack
Next.js 15 App Router, JavaScript, React 19, Tailwind CSS, Supabase Auth/Postgres, @supabase/ssr.

## Run locally (Windows PowerShell)
Requires Node.js 20.9+.

1. Clone the repository.
2. Install packages: `npm install`
3. Copy environment template: `Copy-Item .env.example .env.local`
4. Add the Supabase publishable key from the Chalo Riders project settings. The project URL and business WhatsApp number are prefilled.
5. Start: `npm run dev` and open http://localhost:3000.

## Supabase setup
Target project: https://supabase.com/dashboard/project/jpfpeotbpqlqzafquuat

1. Ensure the Supabase account connected to ChatGPT has access to the target project. The currently connected Supabase accounts do not list this project, so no database changes have been made yet.
2. Copy the project's publishable key from Project Settings → API Keys (or Connect) into `.env.local`. Never use a service-role/secret key in browser code or a NEXT_PUBLIC variable.
3. Create the owner email/password user in Supabase Auth. Disable public signups if only invited admins should enter.
4. Review and apply `supabase/migrations/202612240001_initial_schema.sql` (then the second migration below) in the SQL Editor. This migration is additive and seeds the five fleet records without overwriting existing IDs.
5. Copy the owner Auth UUID and run the final INSERT statement in the migration comments with that UUID and role `owner`.
6. Sign in at `/admin/login`.

The server verifies the signed-in user's claims and checks the `admin_users` allowlist. RLS separately restricts database access. A hidden dashboard URL is not the security boundary.

## Prices and availability
Also run `supabase/migrations/202612240002_rates_and_availability.sql`. After that, edit prices at `/admin` and vehicle cards show Available or Booked from your booking records. Without it the site uses the default prices and asks visitors to check availability.

## WhatsApp
Configured number: **+91 91770 4364** (WhatsApp link digits: `919177704364`). Change `NEXT_PUBLIC_WHATSAPP_NUMBER` in `.env.local` if the business number changes.

## Before launch
- Confirm the exact vehicle models and whether the jeep is a Mahindra Thar.
- Confirm scooter model names, pickup location, business hours and support contact.
- Approve prices, deposits, late-return/fuel rules, cancellation terms, ID/licence requirements and handover checklist.
- Review SQL/RLS and run `npm run build` after environment setup.

## Vehicle photos
The photos in `lib/config.js` are linked from other companies' websites. Replace them with photos of your own vehicles.

## Known gaps
- Double booking is checked in the admin action only, not enforced by a database constraint.
- Bookings are recorded by date, while the estimator works by the hour.
