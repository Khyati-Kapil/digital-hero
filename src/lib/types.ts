export type SubscriptionPlan = "monthly" | "yearly";
export type SubscriptionStatus = "active" | "inactive" | "lapsed" | "cancelled";
export type DrawLogic = "random" | "algorithmic";
export type WinnerProofStatus = "not_submitted" | "pending" | "approved" | "rejected";
export type PayoutStatus = "pending" | "paid";

export type ScoreEntry = {
  id: string;
  date: string;
  stablefordScore: number;
};

export type SubscriberProfile = {
  id: string;
  name: string;
  email: string;
  subscriptionPlan: SubscriptionPlan;
  subscriptionStatus: SubscriptionStatus;
  renewalDate: string;
  charityId: string;
  charityPercent: number;
  scores: ScoreEntry[];
};

export type Charity = {
  id: string;
  name: string;
  category: string;
  description: string;
  featured: boolean;
  upcomingEvent?: string;
};

export type WinnerRecord = {
  id: string;
  userId: string;
  month: string;
  matchCount: 3 | 4 | 5;
  amount: number;
  proofStatus: WinnerProofStatus;
  payoutStatus: PayoutStatus;
  proofUrl?: string;
  proofNote?: string;
  submittedAt?: string;
};

export type DrawResult = {
  month: string;
  logic: DrawLogic;
  winningNumbers: number[];
  published: boolean;
};

export type PrizePools = {
  totalPool: number;
  tier3: number;
  tier4: number;
  tier5: number;
};

export type IndependentDonation = {
  id: string;
  userId: string;
  charityId: string;
  amount: number;
  date: string;
};
