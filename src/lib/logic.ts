import {
  MAX_STORED_SCORES,
  PRIZE_PORTION_OF_SUBSCRIPTION,
  SCORE_MAX,
  SCORE_MIN,
  TIER_3_SHARE,
  TIER_4_SHARE,
  TIER_5_SHARE,
} from "@/lib/constants";
import type { PrizePools, ScoreEntry } from "@/lib/types";

export function isValidScore(score: number): boolean {
  return Number.isInteger(score) && score >= SCORE_MIN && score <= SCORE_MAX;
}

export function compareDatesDesc(a: string, b: string): number {
  return new Date(b).getTime() - new Date(a).getTime();
}

export function sortScoresDesc(scores: ScoreEntry[]): ScoreEntry[] {
  return [...scores].sort((left, right) => compareDatesDesc(left.date, right.date));
}

export function upsertScore(
  previousScores: ScoreEntry[],
  nextScore: Omit<ScoreEntry, "id">,
): ScoreEntry[] {
  if (!isValidScore(nextScore.stablefordScore)) {
    throw new Error("Stableford score must be an integer between 1 and 45.");
  }

  const existing = previousScores.find((entry) => entry.date === nextScore.date);
  const normalized = existing
    ? previousScores.map((entry) =>
        entry.date === nextScore.date
          ? { ...entry, stablefordScore: nextScore.stablefordScore }
          : entry,
      )
    : [
        ...previousScores,
        {
          id: crypto.randomUUID(),
          date: nextScore.date,
          stablefordScore: nextScore.stablefordScore,
        },
      ];

  return sortScoresDesc(normalized).slice(0, MAX_STORED_SCORES);
}

export function deleteScore(previousScores: ScoreEntry[], id: string): ScoreEntry[] {
  return sortScoresDesc(previousScores.filter((entry) => entry.id !== id)).slice(
    0,
    MAX_STORED_SCORES,
  );
}

function toCurrency(value: number): number {
  return Math.round(value * 100) / 100;
}

export function calculatePrizePools(
  activeSubscribers: number,
  subscriptionValue: number,
  rolloverTier5 = 0,
): PrizePools {
  const totalPool = toCurrency(
    activeSubscribers * subscriptionValue * PRIZE_PORTION_OF_SUBSCRIPTION,
  );

  const tier5Base = totalPool * TIER_5_SHARE;
  const tier4 = toCurrency(totalPool * TIER_4_SHARE);
  const tier3 = toCurrency(totalPool * TIER_3_SHARE);
  const tier5 = toCurrency(tier5Base + rolloverTier5);

  return { totalPool, tier3, tier4, tier5 };
}

export function weightedDrawHint(scores: ScoreEntry[]): number[] {
  const sorted = sortScoresDesc(scores).map((entry) => entry.stablefordScore);
  if (sorted.length === 0) {
    return [8, 12, 17, 23, 31];
  }

  const average = sorted.reduce((sum, value) => sum + value, 0) / sorted.length;
  const center = Math.round(average);
  return [center - 4, center - 1, center, center + 2, center + 5].map((value) =>
    Math.min(SCORE_MAX, Math.max(SCORE_MIN, value)),
  );
}

