import { MONTHLY_FEE_USD } from "@/lib/constants";
import { calculatePrizePools } from "@/lib/logic";
import type { Charity, DrawResult, SubscriberProfile, WinnerRecord } from "@/lib/types";

export const charities: Charity[] = [
  {
    id: "charity-1",
    name: "Fairway Futures Foundation",
    category: "Youth Sports",
    description:
      "Supports under-resourced schools with coaching, equipment, and golf scholarship pathways.",
    featured: true,
    upcomingEvent: "Community Golf Day - May 24, 2026",
  },
  {
    id: "charity-2",
    name: "Green Earth Trust",
    category: "Climate",
    description:
      "Funds local reforestation and water restoration projects near community golf ecosystems.",
    featured: false,
  },
  {
    id: "charity-3",
    name: "Tee for Hope",
    category: "Health",
    description:
      "Provides mental health support programs for teens through sport and mentorship.",
    featured: false,
    upcomingEvent: "Charity Match Weekend - June 08, 2026",
  },
];

export const defaultSubscriber: SubscriberProfile = {
  id: "user-1001",
  name: "Khyati Kapil",
  email: "khyati@example.com",
  subscriptionPlan: "monthly",
  subscriptionStatus: "active",
  renewalDate: "2026-05-01",
  charityId: "charity-1",
  charityPercent: 15,
  scores: [
    { id: "s-1", date: "2026-04-12", stablefordScore: 31 },
    { id: "s-2", date: "2026-04-01", stablefordScore: 28 },
    { id: "s-3", date: "2026-03-20", stablefordScore: 34 },
    { id: "s-4", date: "2026-03-05", stablefordScore: 30 },
    { id: "s-5", date: "2026-02-16", stablefordScore: 27 },
  ],
};

export const drawResults: DrawResult[] = [
  {
    month: "March 2026",
    logic: "algorithmic",
    winningNumbers: [9, 14, 21, 28, 33],
    published: true,
  },
  {
    month: "April 2026",
    logic: "random",
    winningNumbers: [7, 13, 18, 26, 39],
    published: false,
  },
];

export const winners: WinnerRecord[] = [
  {
    id: "w-1",
    userId: "user-1001",
    month: "February 2026",
    matchCount: 3,
    amount: 220,
    proofStatus: "approved",
    payoutStatus: "paid",
  },
  {
    id: "w-2",
    userId: "user-1001",
    month: "March 2026",
    matchCount: 4,
    amount: 460,
    proofStatus: "pending",
    payoutStatus: "pending",
  },
];

export const analytics = {
  totalUsers: 1842,
  activeSubscribers: 1510,
  totalCharityContributionsUSD: 217650,
  lastMonthRolloverUSD: 3200,
};

export const prizePools = calculatePrizePools(
  analytics.activeSubscribers,
  MONTHLY_FEE_USD,
  analytics.lastMonthRolloverUSD,
);

