"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { charities, defaultSubscriber, drawResults, winners } from "@/lib/mock-data";
import { deleteScore, sortScoresDesc, upsertScore, weightedDrawHint } from "@/lib/logic";
import type { ScoreEntry, WinnerRecord } from "@/lib/types";

function formatDate(date: string): string {
  return new Date(date).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function payoutLabel(winner: WinnerRecord): string {
  if (winner.payoutStatus === "paid") {
    return "Paid";
  }
  if (winner.proofStatus === "pending") {
    return "Awaiting proof review";
  }
  return "Pending payout";
}

export default function SubscriberPage() {
  const [scores, setScores] = useState<ScoreEntry[]>(sortScoresDesc(defaultSubscriber.scores));
  const [selectedCharityId, setSelectedCharityId] = useState(defaultSubscriber.charityId);
  const [charityPercent, setCharityPercent] = useState(defaultSubscriber.charityPercent);
  const [formDate, setFormDate] = useState("");
  const [formScore, setFormScore] = useState("30");
  const [message, setMessage] = useState("");

  const personalWinnings = useMemo(
    () => winners.filter((entry) => entry.userId === defaultSubscriber.id),
    [],
  );
  const currentCharity = charities.find((item) => item.id === selectedCharityId) ?? charities[0];

  const submitScore = () => {
    if (!formDate) {
      setMessage("Select a score date before submitting.");
      return;
    }

    const parsed = Number(formScore);
    try {
      const next = upsertScore(scores, { date: formDate, stablefordScore: parsed });
      setScores(next);
      setMessage("Score saved. Existing date entries are edited, new dates auto-roll oldest out.");
    } catch (error) {
      if (error instanceof Error) {
        setMessage(error.message);
        return;
      }
      setMessage("Could not save score.");
    }
  };

  const trendHint = weightedDrawHint(scores);
  const upcomingDraw = drawResults.find((draw) => !draw.published);

  return (
    <div className="pb-16">
      <header className="shell pt-6">
        <div className="panel flex flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div>
            <p className="text-2xl leading-none">SUBSCRIBER DASHBOARD</p>
            <p className="text-sm text-muted">
              Welcome back, {defaultSubscriber.name}. Your subscription is{" "}
              {defaultSubscriber.subscriptionStatus}.
            </p>
          </div>
          <Link className="ghost-button" href="/">
            Back to Homepage
          </Link>
        </div>
      </header>

      <main className="shell mt-8 grid gap-5 lg:grid-cols-[1.4fr_1fr]">
        <section className="space-y-5">
          <article className="panel p-6 sm:p-8">
            <p className="text-3xl leading-none">SUBSCRIPTION STATUS</p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <div className="kpi">
                <p className="text-xs uppercase tracking-wide text-muted">Plan</p>
                <p className="text-xl font-semibold capitalize">
                  {defaultSubscriber.subscriptionPlan}
                </p>
              </div>
              <div className="kpi">
                <p className="text-xs uppercase tracking-wide text-muted">Renewal Date</p>
                <p className="text-xl font-semibold">
                  {formatDate(defaultSubscriber.renewalDate)}
                </p>
              </div>
            </div>
          </article>

          <article className="panel p-6 sm:p-8">
            <p className="text-3xl leading-none">SCORE ENTRY (STABLEFORD)</p>
            <p className="mt-2 text-sm text-muted">
              One score per date. Only your latest 5 dates are retained automatically.
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-[1fr_1fr_auto]">
              <input
                type="date"
                value={formDate}
                onChange={(event) => setFormDate(event.target.value)}
                className="rounded-xl border border-line bg-white px-4 py-2.5 text-sm outline-none"
              />
              <input
                type="number"
                min={1}
                max={45}
                value={formScore}
                onChange={(event) => setFormScore(event.target.value)}
                className="rounded-xl border border-line bg-white px-4 py-2.5 text-sm outline-none"
              />
              <button type="button" onClick={submitScore} className="cta-button">
                Save Score
              </button>
            </div>
            {message ? <p className="mt-3 text-sm text-accent">{message}</p> : null}
            <div className="mt-5 space-y-2">
              {scores.map((score) => (
                <div
                  key={score.id}
                  className="flex items-center justify-between rounded-xl border border-line bg-white px-4 py-3"
                >
                  <p className="text-sm">
                    <span className="font-semibold">{formatDate(score.date)}</span> -{" "}
                    Stableford {score.stablefordScore}
                  </p>
                  <button
                    type="button"
                    onClick={() => setScores((prev) => deleteScore(prev, score.id))}
                    className="rounded-full border border-line px-3 py-1 text-xs font-semibold"
                  >
                    Delete
                  </button>
                </div>
              ))}
            </div>
          </article>
        </section>

        <section className="space-y-5">
          <article className="panel-alt p-6 sm:p-8">
            <p className="text-3xl leading-none">YOUR CHARITY</p>
            <select
              value={selectedCharityId}
              onChange={(event) => setSelectedCharityId(event.target.value)}
              className="mt-4 w-full rounded-xl border border-line bg-white px-4 py-2.5 text-sm outline-none"
            >
              {charities.map((charity) => (
                <option key={charity.id} value={charity.id}>
                  {charity.name}
                </option>
              ))}
            </select>
            <div className="mt-4">
              <label htmlFor="charityPercent" className="text-xs uppercase tracking-wide text-muted">
                Contribution Percent ({charityPercent}%)
              </label>
              <input
                id="charityPercent"
                type="range"
                min={10}
                max={50}
                step={1}
                value={charityPercent}
                onChange={(event) => setCharityPercent(Number(event.target.value))}
                className="mt-2 w-full"
              />
            </div>
            <p className="mt-3 text-sm text-muted">{currentCharity.description}</p>
          </article>

          <article className="panel p-6 sm:p-8">
            <p className="text-3xl leading-none">DRAW PARTICIPATION</p>
            <p className="mt-2 text-sm text-muted">
              Upcoming draw: {upcomingDraw?.month ?? "Not scheduled"} (
              {upcomingDraw?.logic ?? "tbd"} mode)
            </p>
            <p className="mt-4 text-xs uppercase tracking-wide text-muted">
              Personal algorithmic hint from your score trend
            </p>
            <p className="mt-1 text-xl font-semibold">{trendHint.join(" • ")}</p>
          </article>

          <article className="panel p-6 sm:p-8">
            <p className="text-3xl leading-none">WINNINGS OVERVIEW</p>
            <div className="mt-4 space-y-2">
              {personalWinnings.map((winner) => (
                <div key={winner.id} className="rounded-xl border border-line bg-white px-4 py-3">
                  <p className="text-sm font-semibold">
                    {winner.month} - {winner.matchCount} match
                  </p>
                  <p className="text-sm text-muted">
                    ${winner.amount.toLocaleString()} - {payoutLabel(winner)}
                  </p>
                </div>
              ))}
            </div>
          </article>
        </section>
      </main>
    </div>
  );
}

