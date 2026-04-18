"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { MONTHLY_FEE_USD, YEARLY_FEE_USD } from "@/lib/constants";
import { usePlatformStore } from "@/lib/platform-store";

export default function SubscribePage() {
  const { state, updateSubscriberSubscription } = usePlatformStore();
  const user = state.subscribers[0];
  const [plan, setPlan] = useState<"monthly" | "yearly">(user?.subscriptionPlan ?? "monthly");
  const [processing, setProcessing] = useState(false);
  const [success, setSuccess] = useState("");

  const yearlySavings = useMemo(
    () => MONTHLY_FEE_USD * 12 - YEARLY_FEE_USD,
    [],
  );

  const activatePlan = async () => {
    if (!user) return;
    setProcessing(true);
    setSuccess("");
    await new Promise((resolve) => setTimeout(resolve, 900));
    updateSubscriberSubscription(user.id, plan, "active");
    setSuccess(`Subscription activated on ${plan} plan.`);
    setProcessing(false);
  };

  return (
    <div className="pb-16">
      <header className="shell pt-6">
        <div className="panel flex items-center justify-between px-4 py-3 sm:px-6">
          <div>
            <p className="text-xl font-semibold tracking-[0.08em]">SUBSCRIPTION</p>
            <p className="text-sm text-muted">
              Choose a plan and activate your monthly draw participation.
            </p>
          </div>
          <Link href="/" className="ghost-button">
            Back to Home
          </Link>
        </div>
      </header>

      <main className="shell mt-8 grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
        <section className="panel p-6 sm:p-8">
          <p className="section-title">SELECT A PLAN</p>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => setPlan("monthly")}
              className={`rounded-2xl border p-4 text-left ${
                plan === "monthly" ? "border-accent bg-[#fff4ec]" : "border-line bg-white"
              }`}
            >
              <p className="text-xs uppercase tracking-wide text-muted">Monthly</p>
              <p className="mt-1 text-2xl font-semibold">${MONTHLY_FEE_USD}/month</p>
              <p className="mt-2 text-sm text-muted">Flexible billing. Cancel anytime.</p>
            </button>
            <button
              type="button"
              onClick={() => setPlan("yearly")}
              className={`rounded-2xl border p-4 text-left ${
                plan === "yearly" ? "border-accent bg-[#fff4ec]" : "border-line bg-white"
              }`}
            >
              <p className="text-xs uppercase tracking-wide text-muted">Yearly</p>
              <p className="mt-1 text-2xl font-semibold">${YEARLY_FEE_USD}/year</p>
              <p className="mt-2 text-sm text-muted">Save ${yearlySavings} annually.</p>
            </button>
          </div>

          <div className="mt-6 rounded-2xl border border-line bg-white p-4 text-sm text-muted">
            Stripe checkout is represented with a simulated payment action in this trainee build.
            On production deployment, this action should call Stripe Checkout + webhook lifecycle updates.
          </div>

          <button
            type="button"
            onClick={activatePlan}
            disabled={processing}
            className="cta-button mt-6"
          >
            {processing ? "Processing..." : "Activate Subscription"}
          </button>
          {success ? <p className="mt-3 text-sm font-semibold text-accent">{success}</p> : null}
        </section>

        <section className="space-y-5">
          <article className="panel p-6">
            <p className="section-title">CURRENT STATUS</p>
            <p className="mt-3 text-sm text-muted">
              Plan: <span className="font-semibold capitalize text-foreground">{user?.subscriptionPlan}</span>
            </p>
            <p className="text-sm text-muted">
              Status: <span className="font-semibold capitalize text-foreground">{user?.subscriptionStatus}</span>
            </p>
            <p className="text-sm text-muted">
              Renewal: <span className="font-semibold text-foreground">{user?.renewalDate}</span>
            </p>
          </article>

          <article className="panel p-6">
            <p className="section-title">WHAT YOU UNLOCK</p>
            <ul className="mt-3 space-y-2 text-sm text-muted">
              <li>Monthly draw eligibility</li>
              <li>Score tracking and trend insights</li>
              <li>Charity contribution controls</li>
              <li>Winner verification and payout pipeline</li>
            </ul>
          </article>
        </section>
      </main>
    </div>
  );
}

