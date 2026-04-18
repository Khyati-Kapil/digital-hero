"use client";

import Link from "next/link";
import { useState } from "react";
import { MONTHLY_FEE_USD } from "@/lib/constants";
import { calculatePrizePools, weightedDrawHint } from "@/lib/logic";
import { analytics, charities, defaultSubscriber, drawResults, winners } from "@/lib/mock-data";
import type { DrawLogic } from "@/lib/types";

function statusChip(status: string): string {
  if (status === "approved" || status === "paid" || status === "active") {
    return "chip bg-panel-alt";
  }
  if (status === "rejected" || status === "lapsed") {
    return "chip bg-[#ffe8d9]";
  }
  return "chip";
}

export default function AdminPage() {
  const [logic, setLogic] = useState<DrawLogic>("random");
  const [isPublished, setIsPublished] = useState(false);
  const [rollover, setRollover] = useState(analytics.lastMonthRolloverUSD);

  const simulation = calculatePrizePools(
    analytics.activeSubscribers,
    MONTHLY_FEE_USD,
    rollover,
  );
  const weightedPreview = weightedDrawHint(defaultSubscriber.scores);

  return (
    <div className="pb-16">
      <header className="shell pt-6">
        <div className="panel flex flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div>
            <p className="text-2xl leading-none">ADMIN CONSOLE</p>
            <p className="text-sm text-muted">Control users, draws, charities, and payouts.</p>
          </div>
          <Link href="/" className="ghost-button">
            Back to Homepage
          </Link>
        </div>
      </header>

      <main className="shell mt-8 space-y-5">
        <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="kpi">
            <p className="text-xs uppercase tracking-wide text-muted">Total Users</p>
            <p className="text-2xl font-semibold">{analytics.totalUsers.toLocaleString()}</p>
          </div>
          <div className="kpi">
            <p className="text-xs uppercase tracking-wide text-muted">Active Subscribers</p>
            <p className="text-2xl font-semibold">
              {analytics.activeSubscribers.toLocaleString()}
            </p>
          </div>
          <div className="kpi">
            <p className="text-xs uppercase tracking-wide text-muted">Charity Total</p>
            <p className="text-2xl font-semibold">
              ${analytics.totalCharityContributionsUSD.toLocaleString()}
            </p>
          </div>
          <div className="kpi">
            <p className="text-xs uppercase tracking-wide text-muted">Current Rollover</p>
            <p className="text-2xl font-semibold">${rollover.toLocaleString()}</p>
          </div>
        </section>

        <section className="grid gap-5 lg:grid-cols-[1.35fr_1fr]">
          <article className="panel p-6 sm:p-8">
            <p className="text-3xl leading-none">DRAW MANAGEMENT</p>
            <div className="mt-5 grid gap-3 sm:grid-cols-[1fr_1fr]">
              <select
                value={logic}
                onChange={(event) => setLogic(event.target.value as DrawLogic)}
                className="rounded-xl border border-line bg-white px-4 py-2.5 text-sm outline-none"
              >
                <option value="random">Random logic</option>
                <option value="algorithmic">Algorithmic logic</option>
              </select>
              <input
                type="number"
                value={rollover}
                onChange={(event) => setRollover(Number(event.target.value))}
                className="rounded-xl border border-line bg-white px-4 py-2.5 text-sm outline-none"
                min={0}
              />
            </div>
            <div className="mt-5 rounded-xl border border-line bg-white p-4">
              <p className="text-xs uppercase tracking-wide text-muted">Simulation Result</p>
              <p className="mt-2 text-sm text-muted">
                Mode: <span className="font-semibold capitalize text-foreground">{logic}</span>
              </p>
              <p className="text-sm text-muted">
                Weighted preview (from score trends):{" "}
                <span className="font-semibold text-foreground">
                  {logic === "algorithmic" ? weightedPreview.join(", ") : "n/a"}
                </span>
              </p>
              <p className="mt-2 text-sm text-muted">
                Tier split: 5-match ${simulation.tier5.toLocaleString()} / 4-match $
                {simulation.tier4.toLocaleString()} / 3-match ${simulation.tier3.toLocaleString()}
              </p>
              <button
                type="button"
                onClick={() => setIsPublished(true)}
                className="cta-button mt-4"
              >
                Publish Draw Result
              </button>
              {isPublished ? (
                <p className="mt-3 text-sm text-accent">
                  Draw is marked as published for this cycle.
                </p>
              ) : null}
            </div>
          </article>

          <article className="panel-alt p-6 sm:p-8">
            <p className="text-3xl leading-none">LATEST DRAWS</p>
            <div className="mt-5 space-y-2">
              {drawResults.map((draw) => (
                <div key={draw.month} className="rounded-xl border border-line bg-white p-4">
                  <p className="font-semibold">{draw.month}</p>
                  <p className="text-sm text-muted capitalize">{draw.logic} mode</p>
                  <p className="text-sm text-muted">{draw.winningNumbers.join(" - ")}</p>
                  <span className={statusChip(draw.published ? "approved" : "pending")}>
                    {draw.published ? "Published" : "Draft"}
                  </span>
                </div>
              ))}
            </div>
          </article>
        </section>

        <section className="grid gap-5 lg:grid-cols-3">
          <article className="panel p-6">
            <p className="text-3xl leading-none">USER MANAGEMENT</p>
            <div className="mt-4 rounded-xl border border-line bg-white p-4 text-sm">
              <p className="font-semibold">{defaultSubscriber.name}</p>
              <p className="text-muted">{defaultSubscriber.email}</p>
              <p className="mt-2 text-muted">
                Plan: {defaultSubscriber.subscriptionPlan} / Status:{" "}
                {defaultSubscriber.subscriptionStatus}
              </p>
              <p className="text-muted">
                Scores tracked: {defaultSubscriber.scores.length} of 5
              </p>
            </div>
          </article>

          <article className="panel p-6">
            <p className="text-3xl leading-none">CHARITY MANAGEMENT</p>
            <div className="mt-4 space-y-2">
              {charities.map((charity) => (
                <div key={charity.id} className="rounded-xl border border-line bg-white p-3">
                  <p className="font-semibold">{charity.name}</p>
                  <p className="text-xs uppercase tracking-wide text-muted">{charity.category}</p>
                </div>
              ))}
            </div>
          </article>

          <article className="panel p-6">
            <p className="text-3xl leading-none">WINNER VERIFICATION</p>
            <div className="mt-4 space-y-2">
              {winners.map((winner) => (
                <div key={winner.id} className="rounded-xl border border-line bg-white p-3">
                  <p className="font-semibold">
                    {winner.month} / {winner.matchCount}-match
                  </p>
                  <p className="text-sm text-muted">
                    ${winner.amount.toLocaleString()} / Payout {winner.payoutStatus}
                  </p>
                  <span className={statusChip(winner.proofStatus)}>{winner.proofStatus}</span>
                </div>
              ))}
            </div>
          </article>
        </section>
      </main>
    </div>
  );
}

