# Business Hub frontend

Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion, Lucide.

    npm install
    npm run dev      # http://localhost:3000
    npm run build

## Renaming
Change `lib/brand.ts`.

## Where things are
- `app/` routes. `components/` UI, shell, builder, studio, charts. `data/` demo records.
- `lib/store.tsx` holds demo state in the browser. This is the layer to swap for Supabase.
- `app/globals.css` holds every colour for light and dark.
- `npm run preview:build` makes a single-file clickable preview in `preview/out.html`.

## Not connected yet
Authentication, database, file storage, subdomain hosting, Paystack, social channels, AI captions, email.

## Before launch
- `/admin` has only a demo code screen (`demo-admin`). Set `ADMIN_PASSWORD` in your host to add a
  server-side password (user `admin`), then replace both with real roles.
- Plan limits (products, credits) are proposals. Confirm them.
- Website visits, enquiries, payments and admin records are sample data.
- Settings toggles for notifications and marketing/admin edits reset on reload.
