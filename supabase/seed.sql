-- Seed script - run after schema: psql supabase_url postgres -f seed.sql
-- Charities (from mock)
insert into public.charities (name, category, description, featured, upcoming_event)
values 
('Fairway Futures Foundation', 'Youth Sports', 'Supports under-resourced schools with coaching, equipment, and golf scholarship pathways.', true, 'Community Golf Day - May 24, 2026'),
('Green Earth Trust', 'Climate', 'Funds local reforestation and water restoration projects near community golf ecosystems.', false, null),
('Tee for Hope', 'Health', 'Provides mental health support programs for teens through sport and mentorship.', false, 'Charity Match Weekend - June 08, 2026');

-- Test admin user: signup as admin@test.com / pass → manual profile insert or app
-- Test subscriber similarly
-- Draws/winners seed after first draw publish

