"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type PropsWithChildren,
} from "react";
import { MONTHLY_FEE_USD, YEARLY_FEE_USD } from "@/lib/constants";
import { calculatePrizePools, sortScoresDesc, upsertScore } from "@/lib/logic";
import { charities, defaultSubscriber, drawResults, winners } from "@/lib/mock-data";
import type {
  Charity,
  DrawLogic,
  DrawResult,
  IndependentDonation,
  SubscriberProfile,
  WinnerRecord,
} from "@/lib/types";

const STORAGE_KEY = "digital-hero-platform-state-v1";

type PlatformState = {
  subscribers: SubscriberProfile[];
  charities: Charity[];
  draws: DrawResult[];
  winners: WinnerRecord[];
  independentDonations: IndependentDonation[];
  rolloverTier5USD: number;
};

type PlatformContextValue = {
  state: PlatformState;
  activeSubscribers: SubscriberProfile[];
  prizePoolSummary: ReturnType<typeof calculatePrizePools>;
  upsertSubscriberScore: (userId: string, date: string, stablefordScore: number) => void;
  deleteSubscriberScore: (userId: string, scoreId: string) => void;
  updateSubscriberSettings: (userId: string, charityId: string, charityPercent: number) => void;
  updateSubscriberSubscription: (
    userId: string,
    plan: SubscriberProfile["subscriptionPlan"],
    status: SubscriberProfile["subscriptionStatus"],
  ) => void;
  addCharity: (payload: Omit<Charity, "id">) => void;
  updateCharity: (charityId: string, payload: Omit<Charity, "id">) => void;
  deleteCharity: (charityId: string) => void;
  runDrawSimulation: (logic: DrawLogic) => number[];
  publishDraw: (logic: DrawLogic) => void;
  updateWinnerState: (
    winnerId: string,
    proofStatus: WinnerRecord["proofStatus"],
    payoutStatus: WinnerRecord["payoutStatus"],
  ) => void;
  submitWinnerProof: (winnerId: string, proofUrl: string, proofNote?: string) => void;
  addIndependentDonation: (userId: string, charityId: string, amount: number) => void;
  adminUpdateUserScore: (
    userId: string,
    scoreId: string,
    date: string,
    stablefordScore: number,
  ) => void;
};

const seedSubscribers: SubscriberProfile[] = [
  defaultSubscriber,
  {
    id: "user-1002",
    name: "Arjun Malhotra",
    email: "arjun@example.com",
    subscriptionPlan: "yearly",
    subscriptionStatus: "active",
    renewalDate: "2027-01-15",
    charityId: "charity-2",
    charityPercent: 12,
    scores: [
      { id: "a-1", date: "2026-04-13", stablefordScore: 29 },
      { id: "a-2", date: "2026-04-02", stablefordScore: 25 },
      { id: "a-3", date: "2026-03-21", stablefordScore: 27 },
      { id: "a-4", date: "2026-03-06", stablefordScore: 30 },
      { id: "a-5", date: "2026-02-17", stablefordScore: 24 },
    ],
  },
  {
    id: "user-1003",
    name: "Meera Shah",
    email: "meera@example.com",
    subscriptionPlan: "monthly",
    subscriptionStatus: "lapsed",
    renewalDate: "2026-03-02",
    charityId: "charity-3",
    charityPercent: 10,
    scores: [
      { id: "m-1", date: "2026-03-10", stablefordScore: 19 },
      { id: "m-2", date: "2026-02-25", stablefordScore: 22 },
    ],
  },
];

const seedState: PlatformState = {
  subscribers: seedSubscribers,
  charities,
  draws: drawResults,
  winners,
  independentDonations: [
    {
      id: "don-1",
      userId: "user-1001",
      charityId: "charity-1",
      amount: 150,
      date: "2026-04-01",
    },
  ],
  rolloverTier5USD: 3200,
};

function normalizeState(input: Partial<PlatformState> | null | undefined): PlatformState {
  return {
    subscribers: input?.subscribers ?? seedState.subscribers,
    charities: input?.charities ?? seedState.charities,
    draws: input?.draws ?? seedState.draws,
    winners: input?.winners ?? seedState.winners,
    independentDonations: input?.independentDonations ?? seedState.independentDonations,
    rolloverTier5USD: input?.rolloverTier5USD ?? seedState.rolloverTier5USD,
  };
}

const PlatformContext = createContext<PlatformContextValue | null>(null);

function scoreFrequency(subscribers: SubscriberProfile[]): number[] {
  const freq = new Map<number, number>();
  for (const subscriber of subscribers) {
    for (const score of subscriber.scores) {
      freq.set(score.stablefordScore, (freq.get(score.stablefordScore) ?? 0) + 1);
    }
  }
  const ranked = [...freq.entries()]
    .sort((a, b) => b[1] - a[1])
    .map((entry) => entry[0]);
  return ranked.slice(0, 5);
}

function randomNumbers(): number[] {
  const set = new Set<number>();
  while (set.size < 5) {
    set.add(Math.floor(Math.random() * 45) + 1);
  }
  return [...set].sort((a, b) => a - b);
}

function currentMonthLabel(): string {
  return new Date().toLocaleDateString("en-US", { month: "long", year: "numeric" });
}

export function PlatformProvider({ children }: PropsWithChildren) {
  const [state, setState] = useState<PlatformState>(() => {
    if (typeof window === "undefined") {
      return seedState;
    }
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return seedState;
    }
    try {
      const parsed = JSON.parse(raw) as Partial<PlatformState>;
      return normalizeState(parsed);
    } catch {
      return seedState;
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(normalizeState(state)));
  }, [state]);

  const activeSubscribers = useMemo(
    () => state.subscribers.filter((subscriber) => subscriber.subscriptionStatus === "active"),
    [state.subscribers],
  );

  const monthlyValue = useMemo(() => {
    const total = activeSubscribers.reduce((sum, subscriber) => {
      const value =
        subscriber.subscriptionPlan === "yearly"
          ? YEARLY_FEE_USD / 12
          : MONTHLY_FEE_USD;
      return sum + value;
    }, 0);
    return Math.round(total * 100) / 100;
  }, [activeSubscribers]);

  const prizePoolSummary = useMemo(
    () => calculatePrizePools(1, monthlyValue, state.rolloverTier5USD),
    [monthlyValue, state.rolloverTier5USD],
  );

  const value = useMemo<PlatformContextValue>(() => {
    return {
      state,
      activeSubscribers,
      prizePoolSummary,
      upsertSubscriberScore: (userId, date, stablefordScore) => {
        setState((prev) => ({
          ...prev,
          subscribers: prev.subscribers.map((subscriber) => {
            if (subscriber.id !== userId) {
              return subscriber;
            }
            const nextScores = upsertScore(subscriber.scores, { date, stablefordScore });
            return { ...subscriber, scores: sortScoresDesc(nextScores) };
          }),
        }));
      },
      deleteSubscriberScore: (userId, scoreId) => {
        setState((prev) => ({
          ...prev,
          subscribers: prev.subscribers.map((subscriber) => {
            if (subscriber.id !== userId) {
              return subscriber;
            }
            return {
              ...subscriber,
              scores: subscriber.scores.filter((score) => score.id !== scoreId),
            };
          }),
        }));
      },
      updateSubscriberSettings: (userId, charityId, charityPercent) => {
        setState((prev) => ({
          ...prev,
          subscribers: prev.subscribers.map((subscriber) =>
            subscriber.id === userId
              ? { ...subscriber, charityId, charityPercent: Math.max(10, charityPercent) }
              : subscriber,
          ),
        }));
      },
      updateSubscriberSubscription: (userId, plan, status) => {
        setState((prev) => ({
          ...prev,
          subscribers: prev.subscribers.map((subscriber) =>
            subscriber.id === userId
              ? { ...subscriber, subscriptionPlan: plan, subscriptionStatus: status }
              : subscriber,
          ),
        }));
      },
      addCharity: (payload) => {
        setState((prev) => ({
          ...prev,
          charities: [...prev.charities, { ...payload, id: crypto.randomUUID() }],
        }));
      },
      updateCharity: (charityId, payload) => {
        setState((prev) => ({
          ...prev,
          charities: prev.charities.map((charity) =>
            charity.id === charityId ? { ...payload, id: charityId } : charity,
          ),
        }));
      },
      deleteCharity: (charityId) => {
        setState((prev) => ({
          ...prev,
          charities: prev.charities.filter((charity) => charity.id !== charityId),
        }));
      },
      runDrawSimulation: (logic) => {
        if (logic === "algorithmic") {
          const ranked = scoreFrequency(activeSubscribers);
          if (ranked.length >= 5) {
            return ranked.slice(0, 5).sort((a, b) => a - b);
          }
        }
        return randomNumbers();
      },
      publishDraw: (logic) => {
        const winningNumbers =
          logic === "algorithmic" ? scoreFrequency(activeSubscribers).slice(0, 5) : randomNumbers();
        const normalized = (winningNumbers.length >= 5 ? winningNumbers : randomNumbers()).sort(
          (a, b) => a - b,
        );
        const month = currentMonthLabel();

        setState((prev) => {
          const matchesByTier = { 3: [] as string[], 4: [] as string[], 5: [] as string[] };
          for (const subscriber of activeSubscribers) {
            const bucket = new Set(subscriber.scores.map((score) => score.stablefordScore));
            const matches = normalized.reduce(
              (count, value) => (bucket.has(value) ? count + 1 : count),
              0,
            );
            if (matches === 3 || matches === 4 || matches === 5) {
              matchesByTier[matches].push(subscriber.id);
            }
          }

          const pools = calculatePrizePools(1, monthlyValue, prev.rolloverTier5USD);
          const tier3Share =
            matchesByTier[3].length > 0 ? pools.tier3 / matchesByTier[3].length : 0;
          const tier4Share =
            matchesByTier[4].length > 0 ? pools.tier4 / matchesByTier[4].length : 0;
          const tier5Share =
            matchesByTier[5].length > 0 ? pools.tier5 / matchesByTier[5].length : 0;

          const nextWinners: WinnerRecord[] = [
            ...matchesByTier[3].map((userId) => ({
              id: crypto.randomUUID(),
              userId,
              month,
              matchCount: 3 as const,
              amount: Math.round(tier3Share * 100) / 100,
              proofStatus: "pending" as const,
              payoutStatus: "pending" as const,
            })),
            ...matchesByTier[4].map((userId) => ({
              id: crypto.randomUUID(),
              userId,
              month,
              matchCount: 4 as const,
              amount: Math.round(tier4Share * 100) / 100,
              proofStatus: "pending" as const,
              payoutStatus: "pending" as const,
            })),
            ...matchesByTier[5].map((userId) => ({
              id: crypto.randomUUID(),
              userId,
              month,
              matchCount: 5 as const,
              amount: Math.round(tier5Share * 100) / 100,
              proofStatus: "pending" as const,
              payoutStatus: "pending" as const,
            })),
          ];

          const rolloverTier5USD = matchesByTier[5].length > 0 ? 0 : pools.tier5;
          const draw: DrawResult = { month, logic, winningNumbers: normalized, published: true };

          return {
            ...prev,
            draws: [draw, ...prev.draws.filter((entry) => entry.month !== month)],
            winners: [...nextWinners, ...prev.winners],
            rolloverTier5USD,
          };
        });
      },
      updateWinnerState: (winnerId, proofStatus, payoutStatus) => {
        setState((prev) => ({
          ...prev,
          winners: prev.winners.map((winner) =>
            winner.id === winnerId ? { ...winner, proofStatus, payoutStatus } : winner,
          ),
        }));
      },
      submitWinnerProof: (winnerId, proofUrl, proofNote) => {
        setState((prev) => ({
          ...prev,
          winners: prev.winners.map((winner) =>
            winner.id === winnerId
              ? {
                  ...winner,
                  proofStatus: "pending",
                  payoutStatus: "pending",
                  proofUrl,
                  proofNote,
                  submittedAt: new Date().toISOString(),
                }
              : winner,
          ),
        }));
      },
      addIndependentDonation: (userId, charityId, amount) => {
        if (amount <= 0) {
          return;
        }
        setState((prev) => ({
          ...prev,
          independentDonations: [
            {
              id: crypto.randomUUID(),
              userId,
              charityId,
              amount: Math.round(amount * 100) / 100,
              date: new Date().toISOString().slice(0, 10),
            },
            ...prev.independentDonations,
          ],
        }));
      },
      adminUpdateUserScore: (userId, scoreId, date, stablefordScore) => {
        setState((prev) => ({
          ...prev,
          subscribers: prev.subscribers.map((subscriber) => {
            if (subscriber.id !== userId) {
              return subscriber;
            }
            const existing = subscriber.scores.find((score) => score.id === scoreId);
            if (!existing) {
              return subscriber;
            }
            const withoutCurrent = subscriber.scores.filter((score) => score.id !== scoreId);
            const updated = upsertScore(withoutCurrent, { date, stablefordScore });
            return { ...subscriber, scores: sortScoresDesc(updated) };
          }),
        }));
      },
    };
  }, [state, activeSubscribers, prizePoolSummary, monthlyValue]);

  return <PlatformContext.Provider value={value}>{children}</PlatformContext.Provider>;
}

export function usePlatformStore(): PlatformContextValue {
  const context = useContext(PlatformContext);
  if (!context) {
    throw new Error("usePlatformStore must be used within PlatformProvider.");
  }
  return context;
}
