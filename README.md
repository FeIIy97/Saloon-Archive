# Jürgens Musik-Saloon

Mobile-first PWA for a private vinyl and CD archive, with a public catalog and Supabase-authenticated admin tools.

## Start locally

1. Install Node.js 20 or newer.
2. Copy `.env.example` to `.env.local` and fill in the Supabase project URL, publishable key, and Discogs personal token.
3. In the Supabase SQL editor, run [`supabase/schema.sql`](supabase/schema.sql).
4. Create an admin user in Supabase Authentication (email/password). Disable public sign-ups in Supabase Auth so only invited admins can log in.
5. Run `npm install`, then `npm run dev`, and open http://localhost:3000.

The Discogs token is only used by the server routes under `/api/discogs`; it is never sent to the browser. The public catalog needs no account. Authenticated Supabase users can add, edit and delete records, as controlled by the included row-level security policies.

## Deploy

Deploy the repository to Vercel and add the three variables from `.env.example` to the project settings. Run the SQL script once in the connected Supabase project. For a custom domain and iOS home-screen install, use HTTPS and add the site from Safari's Share menu.

## Included

- Next.js App Router, TypeScript, Tailwind and Rye/Lora typography
- PWA manifest and standalone display settings
- Public A–Z catalog with live artist, album, location and tracklist search
- Admin login at `/login` (no login button in the public catalog)
- Release detail sheet with full tracklist and admin editing
- Discogs search and release proxy routes, duplicate barcode warning and `html5-qrcode` scanner
- Supabase schema, indexes and RLS policies
