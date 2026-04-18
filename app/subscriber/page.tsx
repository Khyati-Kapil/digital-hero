"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { weightedDrawHint } from "@/lib/logic";
import { usePlatformStore } from "@/lib/platform-store";
import type { WinnerRecord } from "@/lib/types";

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
  const {
    state,
    upsertSubscriberScore,
    deleteSubscriberScore,
    updateSubscriberSettings,
    updateSubscriberSubscription,
    submitWinnerProof,
    addIndependentDonation,
  } = usePlatformStore();
  const profile = state.subscribers[0];
  const scores = profile?.scores ?? [];

  const [selectedCharityId, setSelectedCharityId] = useState(profile?.charityId ?? "");
  const [charityPercent, setCharityPercent] = useState(profile?.charityPercent ?? 10);
  const [formDate, setFormDate] = useState("");
  const [formScore, setFormScore] = useState("30");
  const [donationAmount, setDonationAmount] = useState("50");
  const [proofUrl, setProofUrl] = useState("");
  const [proofNote, setProofNote] = useState("");
  const [message, setMessage] = useState("");

  const personalWinnings = useMemo(
    () => state.winners.filter((entry) => entry.userId === profile?.id),
    [state.winners, profile?.id],
  );
  const currentCharity =
    state.charities.find((item) => item.id === selectedCharityId) ?? state.charities[0];

  const submitScore = () => {
    if (!profile) {
      setMessage("No active profile available.");
      return;
    }
    if (!formDate) {
      setMessage("Select a score date before submitting.");
      return;
    }

    const parsed = Number(formScore);
    try {
      upsertSubscriberScore(profile.id, formDate, parsed);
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
  const upcomingDraw = state.draws.find((draw) => !draw.published) ?? state.draws[0];
  const paidTotal = personalWinnings
    .filter((winner) => winner.payoutStatus === "paid")
    .reduce((sum, winner) => sum + winner.amount, 0);
  const independentTotal = (state.independentDonations ?? [])
    .filter((donation) => donation.userId === profile?.id)
    .reduce((sum, donation) => sum + donation.amount, 0);
  const isActive = profile?.subscriptionStatus === "active";

  return (
    <div className="pb-16">
      <header className="shell pt-6">
        <div className="panel flex flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div>
            <p className="text-xl font-semibold tracking-[0.08em]">SUBSCRIBER DASHBOARD</p>
            <p className="text-sm text-muted">
              Welcome back, {profile?.name ?? "Subscriber"}. Your subscription is{" "}
              {profile?.subscriptionStatus ?? "inactive"}.
            </p>
          </div>
          <Link className="ghost-button" href="/">
            Back to Homepage
          </Link>
        </div>
      </header>

      <main className="shell mt-8 grid gap-5 lg:grid-cols-[1.4fr_1fr]">
        {!isActive ? (
          <section className="panel col-span-full p-6 sm:p-8">
            <p className="section-title">SUBSCRIPTION REQUIRED</p>
            <p className="mt-3 text-sm text-muted">
              Your current status is <span className="font-semibold capitalize text-foreground">{profile?.subscriptionStatus}</span>.
              Activate an active subscription to access score entry, draw participation, and winnings workflows.
            </p>
            <Link href="/subscribe" className="cta-button mt-4">
              Upgrade Subscription
            </Link>
          </section>
        ) : null}
        <section className="space-y-5">
          <article className="panel p-6 sm:p-8">
            <p className="section-title">SUBSCRIPTION STATUS</p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <div className="kpi">
                <p className="text-xs uppercase tracking-wide text-muted">Plan</p>
                <p className="text-xl font-semibold capitalize">
                  {profile?.subscriptionPlan ?? "monthly"}
                </p>
              </div>
              <div className="kpi">
                <p className="text-xs uppercase tracking-wide text-muted">Renewal Date</p>
                <p className="text-xl font-semibold">
                  {formatDate(profile?.renewalDate ?? new Date().toISOString())}
                </p>
              </div>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              <button
                type="button"
                className="ghost-button"
                onClick={() =>
                  profile &&
                  updateSubscriberSubscription(profile.id, profile.subscriptionPlan, "active")
                }
              >
                Mark Active
              </button>
              <button
                type="button"
                className="ghost-button"
                onClick={() =>
                  profile &&
                  updateSubscriberSubscription(profile.id, profile.subscriptionPlan, "lapsed")
                }
              >
                Mark Lapsed
              </button>
              <button
                type="button"
                className="ghost-button"
                onClick={() =>
                  profile &&
                  updateSubscriberSubscription(
                    profile.id,
                    profile.subscriptionPlan === "monthly" ? "yearly" : "monthly",
                    profile.subscriptionStatus,
                  )
                }
              >
                Toggle Plan
              </button>
            </div>
          </article>

          <article className="panel p-6 sm:p-8">
            <p className="section-title">SCORE ENTRY</p>
            <p className="mt-2 text-sm text-muted">
              One score per date. Only your latest 5 dates are retained automatically.
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-[1fr_1fr_auto]">
              <input
                type="date"
                value={formDate}
                onChange={(event) => setFormDate(event.target.value)}
                className="field"
              />
              <input
                type="number"
                min={1}
                max={45}
                value={formScore}
                onChange={(event) => setFormScore(event.target.value)}
                className="field"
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
                  className="flex items-center justify-between rounded-2xl border border-line bg-white px-4 py-3"
                >
                  <p className="text-sm">
                    <span className="font-semibold">{formatDate(score.date)}</span> -{" "}
                    Stableford {score.stablefordScore}
                  </p>
                  <button
                    type="button"
                    onClick={() => profile && deleteSubscriberScore(profile.id, score.id)}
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
            <p className="section-title">YOUR CHARITY</p>
            <select
              value={selectedCharityId}
              onChange={(event) => setSelectedCharityId(event.target.value)}
              className="field mt-4"
            >
              {state.charities.map((charity) => (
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
              <button
                type="button"
                className="cta-button mt-4"
                disabled={!isActive}
                onClick={() => {
                  if (!profile) {
                    return;
                }
                updateSubscriberSettings(profile.id, selectedCharityId, charityPercent);
                setMessage("Charity preferences updated.");
              }}
            >
              Save Charity Settings
            </button>
            <p className="mt-3 text-sm text-muted">{currentCharity.description}</p>
            <div className="mt-5 rounded-2xl border border-line bg-white p-4">
              <p className="text-xs uppercase tracking-wide text-muted">Independent donation</p>
              <div className="mt-2 grid gap-2 sm:grid-cols-[1fr_auto]">
                <input
                  type="number"
                  value={donationAmount}
                  min={1}
                  onChange={(event) => setDonationAmount(event.target.value)}
                  className="field"
                />
                <button
                  type="button"
                  className="cta-button"
                  disabled={!isActive}
                  onClick={() => {
                    if (!profile) return;
                    addIndependentDonation(profile.id, selectedCharityId, Number(donationAmount));
                    setMessage("Independent donation recorded.");
                  }}
                >
                  Donate
                </button>
              </div>
              <p className="mt-2 text-sm text-muted">
                Total independent donated: ${independentTotal.toLocaleString()}
              </p>
            </div>
          </article>

          <article className="panel p-6 sm:p-8">
            <p className="section-title">DRAW PARTICIPATION</p>
            <p className="mt-2 text-sm text-muted">
              Upcoming draw: {upcomingDraw?.month ?? "Not scheduled"} (
              {upcomingDraw?.logic ?? "tbd"} mode)
            </p>
            <p className="mt-4 text-xs uppercase tracking-wide text-muted">
              Personal algorithmic hint from your score trend
            </p>
            <p className="mt-1 text-xl font-semibold">{trendHint.join(" • ")}</p>
            <p className="mt-3 text-sm text-muted">
              Draws entered: {state.draws.length} / Upcoming draws:{" "}
              {state.draws.filter((entry) => !entry.published).length}
            </p>
          </article>

          <article className="panel p-6 sm:p-8">
            <p className="section-title">WINNINGS OVERVIEW</p>
            <p className="mt-2 text-sm text-muted">
              Total paid so far: ${paidTotal.toLocaleString()}
            </p>
            <div className="mt-4 space-y-2">
              {personalWinnings.map((winner) => (
                <div key={winner.id} className="rounded-2xl border border-line bg-white px-4 py-3">
                  <p className="text-sm font-semibold">
                    {winner.month} - {winner.matchCount} match
                  </p>
                  <p className="text-sm text-muted">
                    ${winner.amount.toLocaleString()} - {payoutLabel(winner)}
                  </p>
                  {winner.proofStatus === "not_submitted" || winner.proofStatus === "rejected" ? (
                    <p className="text-xs font-semibold text-accent">
                      Upload proof required for payout.
                    </p>
                  ) : null}
                </div>
              ))}
            </div>
            <div className="mt-5 rounded-2xl border border-line bg-white p-4">
              <p className="text-xs uppercase tracking-wide text-muted">Winner proof upload</p>
              <input
                type="url"
                value={proofUrl}
                onChange={(event) => setProofUrl(event.target.value)}
                className="field mt-2"
                placeholder="Proof screenshot URL"
              />
              <textarea
                value={proofNote}
                onChange={(event) => setProofNote(event.target.value)}
                className="field mt-2 min-h-[90px] resize-y"
                placeholder="Note for admin verification"
              />
              <button
                type="button"
                className="cta-button mt-3"
                onClick={() => {
                  const pendingWinner = personalWinnings.find(
                    (winner) =>
                      winner.proofStatus === "not_submitted" || winner.proofStatus === "rejected",
                  );
                  if (!pendingWinner || !proofUrl.trim()) {
                    setMessage("Add proof URL and ensure a pending winner exists.");
                    return;
                  }
                  submitWinnerProof(pendingWinner.id, proofUrl.trim(), proofNote.trim());
                  setProofUrl("");
                  setProofNote("");
                  setMessage("Proof submitted for admin review.");
                }}
              >
                Submit Winner Proof
              </button>
            </div>
          </article>
        </section>
      </main>
    </div>
  );
}
