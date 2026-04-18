# Digital Hero Platform

Subscription-based golf performance + charity giving + monthly reward draw platform.

## Product Scope Implemented

- Public marketing homepage with strong emotional positioning.
- Subscriber dashboard:
  - Subscription status and renewal info.
  - Stableford score entry/edit/delete with validation.
  - Rolling latest-5 score storage behavior.
  - Charity selection and adjustable contribution percentage (min 10%).
  - Draw participation summary and winnings overview.
- Admin dashboard:
  - Users summary and subscription state.
  - Draw logic switch (random vs algorithmic) and simulation.
  - Draw publish control (UI state for now).
  - Charity management listing.
  - Winner verification + payout status panel.
- Shared business logic for:
  - Score constraints (`1-45`, one per date, latest 5 retention).
  - Prize pool split with rollover handling.
  - Weighted draw hint for algorithmic mode previews.

## Step-by-Step Build Flow

1. Build shared domain models (`src/lib/types.ts`) for all platform entities.
2. Implement constants and financial split rules (`src/lib/constants.ts`).
3. Implement score + draw business logic (`src/lib/logic.ts`).
4. Seed representative dataset for dashboards (`src/lib/mock-data.ts`).
5. Create brand-forward landing page (`src/app/page.tsx`).
6. Build subscriber experience (`src/app/subscriber/page.tsx`).
7. Build admin operations console (`src/app/admin/page.tsx`).
8. Apply a custom visual system and typography (`src/app/globals.css`, `src/app/layout.tsx`).

## Tech Stack

- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS v4

## Local Run

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Validation Checklist Mapping

- Signup/login and payment provider integration are currently scaffold-ready, not fully wired to Stripe/Supabase yet.
- Core PRD logic for rolling scores, draw simulation split, and winner state flow is implemented in app logic and UI.
- Admin and subscriber modules are separated and usable.
- Mobile-first responsive layout is included.

## Next Delivery Milestones

1. Integrate Supabase auth + row-level security.
2. Integrate Stripe subscriptions and webhook lifecycle updates.
3. Persist scores/draws/winners/charities to DB schema.
4. Add email notifications and scheduled monthly draw jobs.
5. Deploy on fresh Vercel + Supabase projects as required.
