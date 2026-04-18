"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { usePlatformStore } from "@/lib/platform-store";
import type { DrawLogic, WinnerRecord } from "@/lib/types";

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
  const {
    state,
    activeSubscribers,
    prizePoolSummary,
    addCharity,
    deleteCharity,
    updateSubscriberSubscription,
    updateSubscriberSettings,
    upsertSubscriberScore,
    adminUpdateUserScore,
    runDrawSimulation,
    publishDraw,
    updateWinnerState,
  } = usePlatformStore();
  const [logic, setLogic] = useState<DrawLogic>("random");
  const [isPublished, setIsPublished] = useState(false);
  const [simulatedNumbers, setSimulatedNumbers] = useState<number[]>([]);
  const [newCharityName, setNewCharityName] = useState("");
  const [newCharityCategory, setNewCharityCategory] = useState("Community");
  const [newCharityDescription, setNewCharityDescription] = useState("");

  const totalUsers = state.subscribers.length;
  const charityTotal = useMemo(() => {
    return state.subscribers.reduce((sum, subscriber) => {
      const amount = subscriber.subscriptionPlan === "yearly" ? 300 / 12 : 30;
      return subscriber.subscriptionStatus === "active"
        ? sum + amount * (subscriber.charityPercent / 100)
        : sum;
    }, 0);
  }, [state.subscribers]);
  const independentDonationsTotal = useMemo(
    () => state.independentDonations.reduce((sum, donation) => sum + donation.amount, 0),
    [state.independentDonations],
  );
  const publishedDraws = state.draws.filter((draw) => draw.published).length;
  const totalWinners = state.winners.length;

  const markWinner = (winner: WinnerRecord, action: "approve" | "reject" | "pay") => {
    if (action === "approve") {
      updateWinnerState(winner.id, "approved", "pending");
      return;
    }
    if (action === "reject") {
      updateWinnerState(winner.id, "rejected", "pending");
      return;
    }
    updateWinnerState(winner.id, winner.proofStatus, "paid");
  };

  return (
    <div className="pb-16">
      <header className="shell pt-6">
        <div className="panel flex flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div>
            <p className="text-xl font-semibold tracking-[0.08em]">ADMIN CONSOLE</p>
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
            <p className="text-2xl font-semibold">{totalUsers.toLocaleString()}</p>
          </div>
          <div className="kpi">
            <p className="text-xs uppercase tracking-wide text-muted">Active Subscribers</p>
            <p className="text-2xl font-semibold">
              {activeSubscribers.length.toLocaleString()}
            </p>
          </div>
          <div className="kpi">
            <p className="text-xs uppercase tracking-wide text-muted">Charity Total</p>
            <p className="text-2xl font-semibold">
              ${Math.round(charityTotal).toLocaleString()}
            </p>
          </div>
          <div className="kpi">
            <p className="text-xs uppercase tracking-wide text-muted">Current Rollover</p>
            <p className="text-2xl font-semibold">${prizePoolSummary.tier5.toLocaleString()}</p>
          </div>
        </section>
        <section className="grid gap-3 sm:grid-cols-3">
          <div className="kpi">
            <p className="text-xs uppercase tracking-wide text-muted">Published Draws</p>
            <p className="text-2xl font-semibold">{publishedDraws}</p>
          </div>
          <div className="kpi">
            <p className="text-xs uppercase tracking-wide text-muted">Total Winners</p>
            <p className="text-2xl font-semibold">{totalWinners}</p>
          </div>
          <div className="kpi">
            <p className="text-xs uppercase tracking-wide text-muted">Independent Donations</p>
            <p className="text-2xl font-semibold">${independentDonationsTotal.toLocaleString()}</p>
          </div>
        </section>

        <section className="grid gap-5 lg:grid-cols-[1.35fr_1fr]">
          <article className="panel p-6 sm:p-8">
            <p className="section-title">DRAW MANAGEMENT</p>
            <div className="mt-5 grid gap-3 sm:grid-cols-[1fr_1fr]">
              <select
                value={logic}
                onChange={(event) => setLogic(event.target.value as DrawLogic)}
                className="field"
              >
                <option value="random">Random logic</option>
                <option value="algorithmic">Algorithmic logic</option>
              </select>
              <button
                type="button"
                className="ghost-button"
                onClick={() => setSimulatedNumbers(runDrawSimulation(logic))}
              >
                Run Simulation
              </button>
            </div>
            <div className="mt-5 rounded-2xl border border-line bg-white p-4">
              <p className="text-xs uppercase tracking-wide text-muted">Simulation Result</p>
              <p className="mt-2 text-sm text-muted">
                Mode: <span className="font-semibold capitalize text-foreground">{logic}</span>
              </p>
              <p className="text-sm text-muted">
                Winning numbers preview:{" "}
                <span className="font-semibold text-foreground">
                  {simulatedNumbers.length > 0 ? simulatedNumbers.join(", ") : "Not simulated yet"}
                </span>
              </p>
              <p className="mt-2 text-sm text-muted">
                Tier split: 5-match ${prizePoolSummary.tier5.toLocaleString()} / 4-match $
                {prizePoolSummary.tier4.toLocaleString()} / 3-match $
                {prizePoolSummary.tier3.toLocaleString()}
              </p>
              <button
                type="button"
                onClick={() => {
                  publishDraw(logic);
                  setIsPublished(true);
                }}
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
            <p className="section-title">LATEST DRAWS</p>
            <div className="mt-5 space-y-2">
              {state.draws.map((draw) => (
                <div key={draw.month} className="rounded-2xl border border-line bg-white p-4">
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
            <p className="section-title">USER MANAGEMENT</p>
            <div className="mt-4 space-y-2">
              {state.subscribers.map((subscriber) => (
                <div key={subscriber.id} className="rounded-2xl border border-line bg-white p-3 text-sm">
                  <p className="font-semibold">{subscriber.name}</p>
                  <p className="text-muted">{subscriber.email}</p>
                  <p className="text-muted">
                    Plan: {subscriber.subscriptionPlan} / Status: {subscriber.subscriptionStatus}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    <button
                      type="button"
                      className="rounded-full border border-line px-3 py-1 text-xs font-semibold"
                      onClick={() =>
                        updateSubscriberSubscription(
                          subscriber.id,
                          subscriber.subscriptionPlan,
                          subscriber.subscriptionStatus === "active" ? "lapsed" : "active",
                        )
                      }
                    >
                      Toggle Active
                    </button>
                    <button
                      type="button"
                      className="rounded-full border border-line px-3 py-1 text-xs font-semibold"
                      onClick={() =>
                        upsertSubscriberScore(
                          subscriber.id,
                          new Date().toISOString().slice(0, 10),
                          Math.floor(Math.random() * 20) + 20,
                        )
                      }
                    >
                      Add Random Score
                    </button>
                    <button
                      type="button"
                      className="rounded-full border border-line px-3 py-1 text-xs font-semibold"
                      onClick={() =>
                        updateSubscriberSettings(
                          subscriber.id,
                          subscriber.charityId,
                          Math.min(50, subscriber.charityPercent + 1),
                        )
                      }
                    >
                      Charity +1%
                    </button>
                    {subscriber.scores[0] ? (
                      <button
                        type="button"
                        className="rounded-full border border-line px-3 py-1 text-xs font-semibold"
                        onClick={() =>
                          adminUpdateUserScore(
                            subscriber.id,
                            subscriber.scores[0].id,
                            subscriber.scores[0].date,
                            Math.min(45, subscriber.scores[0].stablefordScore + 1),
                          )
                        }
                      >
                        Edit Latest Score
                      </button>
                    ) : null}
                  </div>
                </div>
              ))}
            </div>
          </article>

          <article className="panel p-6">
            <p className="section-title">CHARITY MANAGEMENT</p>
            <div className="mt-4 space-y-2">
              <div className="rounded-2xl border border-line bg-white p-3">
                <p className="text-xs uppercase tracking-wide text-muted">Add New Charity</p>
                <input
                  type="text"
                  value={newCharityName}
                  onChange={(event) => setNewCharityName(event.target.value)}
                  className="field mt-2"
                  placeholder="Charity name"
                />
                <input
                  type="text"
                  value={newCharityCategory}
                  onChange={(event) => setNewCharityCategory(event.target.value)}
                  className="field mt-2"
                  placeholder="Category"
                />
                <textarea
                  value={newCharityDescription}
                  onChange={(event) => setNewCharityDescription(event.target.value)}
                  className="field mt-2 min-h-[90px] resize-y"
                  placeholder="Description"
                />
                <button
                  type="button"
                  className="cta-button mt-2"
                  onClick={() => {
                    if (!newCharityName.trim() || !newCharityDescription.trim()) {
                      return;
                    }
                    addCharity({
                      name: newCharityName.trim(),
                      category: newCharityCategory.trim() || "Community",
                      description: newCharityDescription.trim(),
                      featured: false,
                    });
                    setNewCharityName("");
                    setNewCharityCategory("Community");
                    setNewCharityDescription("");
                  }}
                >
                  Add Charity
                </button>
              </div>
              {state.charities.map((charity) => (
                <div key={charity.id} className="rounded-2xl border border-line bg-white p-3">
                  <p className="font-semibold">{charity.name}</p>
                  <p className="text-xs uppercase tracking-wide text-muted">{charity.category}</p>
                  <button
                    type="button"
                    className="mt-2 rounded-full border border-line px-3 py-1 text-xs font-semibold"
                    onClick={() => deleteCharity(charity.id)}
                  >
                    Delete
                  </button>
                </div>
              ))}
            </div>
          </article>

          <article className="panel p-6">
            <p className="section-title">WINNER VERIFICATION</p>
            <div className="mt-4 space-y-2">
              {state.winners.map((winner) => (
                <div key={winner.id} className="rounded-2xl border border-line bg-white p-3">
                  <p className="font-semibold">
                    {winner.month} / {winner.matchCount}-match
                  </p>
                  <p className="text-sm text-muted">
                    ${winner.amount.toLocaleString()} / Payout {winner.payoutStatus}
                  </p>
                  <span className={statusChip(winner.proofStatus)}>{winner.proofStatus}</span>
                  <div className="mt-2 flex flex-wrap gap-2">
                    <button
                      type="button"
                      className="rounded-full border border-line px-3 py-1 text-xs font-semibold"
                      onClick={() => markWinner(winner, "approve")}
                    >
                      Approve Proof
                    </button>
                    <button
                      type="button"
                      className="rounded-full border border-line px-3 py-1 text-xs font-semibold"
                      onClick={() => markWinner(winner, "reject")}
                    >
                      Reject Proof
                    </button>
                    <button
                      type="button"
                      className="rounded-full border border-line px-3 py-1 text-xs font-semibold"
                      onClick={() => markWinner(winner, "pay")}
                    >
                      Mark Paid
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </article>
        </section>
      </main>
    </div>
  );
}
