# Chalo Riders

Mobile-first vehicle rental website with WhatsApp-first customer enquiries and a protected admin dashboard.

## Included
- Responsive customer landing page and fleet cards.
- WhatsApp click-to-chat enquiry for each fleet unit and general enquiries.
- Private admin sign-in with Supabase Auth and server-side admin allowlist verification.
- Admin fleet availability/maintenance controls and booking status management.
- Additive Supabase schema migration with row-level security (RLS).
- Seed fleet: 3 Suzuki scooters, 1 Bajaj Pulsar, 1 Mahindra Thar.

**Vehicle naming:** "Thor jeep" was interpreted as Mahindra Thar. Confirm the exact model before launch. Scooter models, prices, WhatsApp number, pickup address, rental rules and document requirements were not supplied, so they are not invented.

## Stack
Next.js 15 App Router, JavaScript, React 19, Tailwind CSS, Supabase Auth/Postgres, @supabase/ssr.

## Run locally (Windows PowerShell)
Requires Node.js 20.9+.

1. Clone the repository and checkout `feature/chalo-riders-platform`.
2. Install packages: `npm install`
3. Copy environment template: `Copy-Item .env.example .env.local`
4. Add your Supabase URL and publishable key, and your WhatsApp number (digits only, e.g. `919876543210`).
5. Start: `npm run dev` and open http://localhost:3000.

## Supabase setup — manual, only after owner approval
1. Create/select the Supabase project approved for Chalo Riders.
2. Create the owner email/password user in Supabase Auth. Disable public signups if only invited admins should enter.
3. Review and manually apply `supabase/migrations/202612240001_initial_schema.sql` in the SQL Editor.
4. Copy the owner Auth UUID and run the final INSERT statement in the migration comments with that UUID and role `owner`.
5. Add project URL and publishable key to `.env.local`; never expose a service-role/secret key in browser code or a NEXT_PUBLIC variable.
6. Sign in at `/admin/login`.

The server checks the signed-in user's verified claims and then checks the `admin_users` allowlist. RLS separately restricts database access. A hidden dashboard URL is not the security boundary.

## WhatsApp setup
Set `NEXT_PUBLIC_WHATSAPP_NUMBER` to your business WhatsApp number in international format with digits only. Without it, the links open the generic WhatsApp chat picker with the prefilled message; configure the number to route enquiries directly to the business.

## Before launch
- Confirm the exact vehicle models and whether the jeep is a Mahindra Thar.
- Provide WhatsApp number, pickup location, business phone/support hours.
- Approve prices, deposits, late-return/fuel rules, cancellation terms, ID/licence requirements and handover checklist.
- Decide whether to add an admin form to create booking records from WhatsApp enquiries.
- Review SQL/RLS and run `npm run build` after environment setup.
- Deployment is intentionally not configured or triggered; obtain explicit owner approval first.

## Data safety
The repository was empty when initialized. The app is being developed on `feature/chalo-riders-platform`; the default branch was only initialized with a short README so the feature branch could be created. No deployment was triggered and no live Supabase project was accessed or modified. The migration uses create-if-not-exists, policies and insert-on-conflict-do-nothing; review it before applying if an existing database already has objects with these names.
