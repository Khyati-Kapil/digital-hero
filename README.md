# Digital Hero

Digital Hero is an impact-first platform that combines:
- Subscription access
- Golf score tracking (Stableford)
- Monthly draw rewards
- Charity contributions

This project is built as a PRD-aligned assignment implementation for Digital Heroes.

## Current Implementation

### Public Experience
- Premium, motion-enhanced homepage with clear CTA and theme toggle
- Charity-first messaging and conversion-focused flow
- Sticky subscribe CTA
- Charity directory with search and category filtering
- Draw mechanics page with random/algorithmic simulation preview

### Subscriber Experience
- Signup/Login screens (Supabase-ready)
- Subscription status and renewal display
- Score entry/edit/delete with business rules:
  - Valid score range: `1-45`
  - One score per date
  - Rolling latest 5 scores only
- Charity selection and contribution percentage
- Independent donation flow
- Participation summary and winnings overview
- Winner proof submission flow
- Restricted access message for non-active subscribers

### Admin Experience
- User management and subscription state controls
- Draw engine controls:
  - Random vs algorithmic mode
  - Simulation before publish
  - Publish draw results
- Charity management (add/delete)
- Winner verification and payout state updates
- Basic analytics/reporting cards

## Routes

- `/` - Homepage
- `/subscribe` - Subscription flow
- `/charities` - Charity directory
- `/draw-mechanics` - Draw logic explanation + simulation
- `/auth/signup` - Signup
- `/auth/login` - Login
- `/subscriber` - Subscriber dashboard
- `/admin` - Admin dashboard

## Tech Stack

- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS v4
- Framer Motion

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Environment Variables

Copy `.env.example` to `.env.local` and fill values.

Minimum required for auth actions:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`

Optional for production integrations:
- Stripe keys
- Resend key
- UploadThing keys
- NextAuth secret/url

## Build & Quality Checks

```bash
npm run lint
npm run build
```

## Deployment Notes (Vercel)

- This repo uses `npm` + `package-lock.json`.
- `pnpm-lock.yaml` was intentionally removed to avoid lockfile mismatch in Vercel CI.
- Ensure production env vars are set before deploying auth/payment flows.

## Known Gaps to Production

- Stripe checkout + webhook lifecycle not fully wired
- Full Supabase RLS/auth guard hardening pending
- Email notification pipeline pending
- Persistent backend write model currently simulated in client store for assignment flow
