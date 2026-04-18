# Digital Heroes Platform - Implementation TODO

## Current Progress
- [x] Analyzed existing prototype (UI/logic/mocks complete)
- [x] Created detailed edit plan
- [x] User approved plan

## Phase 1: Setup & Dependencies (Next)
**Phase 1: Setup & Dependencies ✓**\n\n1. [x] Update package.json, install deps ✓ (`pnpm install` complete)\n2. [x] Create .env.example with all vars ✓\n3. [ ] User: Create new Supabase project at supabase.com/dashboard → New project. Copy keys to .env.local from .env.example\n4. [x] Supabase schema.sql & seed.sql ✓\n5. [ ] `npx supabase@latest init && pnpm db:push` (requires SUPABASE_URL etc. in .env.local)

## Phase 2: Auth & Middleware (progress)
- [x] middleware.ts (protect /admin /subscriber, admin role, sub status checks) ✓
- [x] Providers.tsx + layout.tsx (QueryClient wrapped) ✓
6. [ ] lib/auth.ts (session hooks)
7. [ ] app/(auth)/login signup pages

## Phase 3: Data Layer
10. [ ] lib/db.ts (queries/mutations: getUserScores, listUsers etc.)
11. [ ] Server actions (score upsert/delete using existing logic)
12. [ ] Replace mocks with DB fetches/seeds

## Phase 4: Subscriptions & Payments
13. [ ] Stripe integration (checkout, portal, webhooks -> sub status)
14. [ ] /subscribe page/plans

## Phase 5: Features
15. [ ] Charities: Admin CRUD, user select/percent
16. [ ] Draws: Admin sim/publish/match calc/email
17. [ ] Winners: Proof upload (Uploadthing), admin verify/payout
18. [ ] Emails (Resend: wins/draws)
19. [ ] Analytics/reports queries

## Phase 6: Admin Full Dashboard
20. [ ] Subroutes: users/[id], charities/edit, draws/new, winners/verify
21. [ ] DataTables, charts, img preview

## Phase 7: Polish & Deploy
22. [ ] Error handling, loading/skeletons, mobile tests
23. [ ] Test checklist execution
24. [ ] Vercel new project deploy, share live URL + test creds (subscriber/admin@test.com / pass)
25. [ ] [COMPLETE] attempt_completion

**Next Step: Phase 1 #1 - Update package.json & install**

