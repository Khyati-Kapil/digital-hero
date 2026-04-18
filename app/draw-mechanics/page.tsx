"use client";

import Link from "next/link";
import { useState } from "react";
import { usePlatformStore } from "@/lib/platform-store";
import type { DrawLogic } from "@/lib/types";

export default function DrawMechanicsPage() {
  const { runDrawSimulation, prizePoolSummary } = usePlatformStore();
  const [logic, setLogic] = useState<DrawLogic>("random");
  const [simulated, setSimulated] = useState<number[]>([]);

  return (
    <div className="pb-16">
      <header className="shell pt-6">
        <div className="panel flex items-center justify-between px-4 py-3 sm:px-6">
          <div>
            <p className="text-xl font-semibold tracking-[0.08em]">DRAW MECHANICS</p>
            <p className="text-sm text-muted">Transparent rules for prize generation and payouts.</p>
          </div>
          <Link href="/" className="ghost-button">
            Back to Home
          </Link>
        </div>
      </header>

      <main className="shell mt-8 grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
        <section className="panel p-6 sm:p-8">
          <p className="section-title">HOW MONTHLY DRAWS WORK</p>
          <div className="mt-4 space-y-3 text-sm leading-6 text-muted">
            <p>1. Active subscribers are included in the monthly draw run.</p>
            <p>2. Admin selects random or algorithmic mode and runs simulation first.</p>
            <p>3. Winning numbers are generated and then officially published.</p>
            <p>4. Winners are tiered by 3/4/5 matches and split payouts equally.</p>
            <p>5. Unclaimed 5-match tier rolls over to next month&apos;s jackpot.</p>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-[1fr_auto]">
            <select
              value={logic}
              onChange={(event) => setLogic(event.target.value as DrawLogic)}
              className="field"
            >
              <option value="random">Random generation</option>
              <option value="algorithmic">Algorithmic weighted generation</option>
            </select>
            <button
              type="button"
              className="cta-button"
              onClick={() => setSimulated(runDrawSimulation(logic))}
            >
              Run Simulation
            </button>
          </div>
          <p className="mt-3 text-sm text-muted">
            Simulated numbers:{" "}
            <span className="font-semibold text-foreground">
              {simulated.length > 0 ? simulated.join(" • ") : "Not simulated yet"}
            </span>
          </p>
        </section>

        <section className="space-y-5">
          <article className="panel p-6">
            <p className="section-title">PRIZE TIERS</p>
            <div className="mt-3 space-y-2 text-sm text-muted">
              <p>5-Match: 40% (rollover enabled)</p>
              <p>4-Match: 35%</p>
              <p>3-Match: 25%</p>
            </div>
          </article>

          <article className="panel p-6">
            <p className="section-title">CURRENT POOL</p>
            <p className="mt-3 text-sm text-muted">
              Total Pool: <span className="font-semibold text-foreground">${prizePoolSummary.totalPool.toLocaleString()}</span>
            </p>
            <p className="text-sm text-muted">
              5-Match: <span className="font-semibold text-foreground">${prizePoolSummary.tier5.toLocaleString()}</span>
            </p>
            <p className="text-sm text-muted">
              4-Match: <span className="font-semibold text-foreground">${prizePoolSummary.tier4.toLocaleString()}</span>
            </p>
            <p className="text-sm text-muted">
              3-Match: <span className="font-semibold text-foreground">${prizePoolSummary.tier3.toLocaleString()}</span>
            </p>
          </article>
        </section>
      </main>
    </div>
  );
}

