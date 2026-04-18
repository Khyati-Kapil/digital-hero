import Link from "next/link";
import { charities, prizePools } from "@/lib/mock-data";

export default function Home() {
  return (
    <div className="pb-16">
      <header className="shell pt-6">
        <div className="panel flex items-center justify-between px-4 py-3 sm:px-6">
          <p className="text-2xl leading-none">DIGITAL HERO</p>
          <div className="flex items-center gap-2">
            <Link href="/subscriber" className="ghost-button">
              Subscriber View
            </Link>
            <Link href="/admin" className="cta-button">
              Admin View
            </Link>
          </div>
        </div>
      </header>

      <main className="shell mt-8 space-y-8">
        <section className="grid gap-5 lg:grid-cols-[1.35fr_1fr]">
          <article className="panel relative overflow-hidden p-6 sm:p-8">
            <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-accent-soft/45 blur-2xl" />
            <p className="chip">Golf performance x charity impact</p>
            <h1 className="mt-4 text-6xl leading-[0.9] sm:text-7xl">
              PLAY.
              <br />
              GIVE.
              <br />
              WIN.
            </h1>
            <p className="mt-4 max-w-xl text-sm leading-6 text-muted sm:text-base">
              A subscription-driven platform where subscribers track their latest
              Stableford scores, power real charity contributions, and enter monthly
              draw pools with transparent reward logic.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              <span className="chip">Monthly or yearly subscription</span>
              <span className="chip">5-score rolling history</span>
              <span className="chip">Admin-governed draw publish flow</span>
              <span className="chip">Proof-based winner verification</span>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/subscriber" className="cta-button">
                Start as Subscriber
              </Link>
              <Link href="/admin" className="ghost-button">
                Open Admin Console
              </Link>
            </div>
          </article>

          <article className="panel-alt p-6 sm:p-8">
            <p className="text-3xl leading-none">MONTHLY DRAW POOL (SIMULATED)</p>
            <div className="mt-6 grid gap-3">
              <div className="kpi">
                <p className="text-xs uppercase tracking-wide text-muted">Total Pool</p>
                <p className="text-2xl font-semibold">
                  ${prizePools.totalPool.toLocaleString()}
                </p>
              </div>
              <div className="kpi">
                <p className="text-xs uppercase tracking-wide text-muted">
                  5-Match Jackpot (40% + rollover)
                </p>
                <p className="text-2xl font-semibold">
                  ${prizePools.tier5.toLocaleString()}
                </p>
              </div>
              <div className="kpi">
                <p className="text-xs uppercase tracking-wide text-muted">4-Match Pool</p>
                <p className="text-2xl font-semibold">
                  ${prizePools.tier4.toLocaleString()}
                </p>
              </div>
              <div className="kpi">
                <p className="text-xs uppercase tracking-wide text-muted">3-Match Pool</p>
                <p className="text-2xl font-semibold">
                  ${prizePools.tier3.toLocaleString()}
                </p>
              </div>
            </div>
          </article>
        </section>

        <section className="grid gap-5 lg:grid-cols-[1fr_1fr]">
          <article className="panel p-6 sm:p-8">
            <p className="text-3xl leading-none">HOW IT WORKS</p>
            <div className="mt-5 space-y-3 text-sm leading-6 text-muted">
              <p>
                1. Subscribers choose a plan and set a charity percentage (minimum
                10%).
              </p>
              <p>
                2. Users maintain their latest 5 Stableford scores (1-45), one entry
                per date.
              </p>
              <p>
                3. Every month, draw logic runs in random or algorithmic mode with
                pre-publish simulation.
              </p>
              <p>
                4. Winners submit proof, admins verify, and payout status moves from
                pending to paid.
              </p>
            </div>
          </article>

          <article className="panel p-6 sm:p-8">
            <p className="text-3xl leading-none">FEATURED CHARITIES</p>
            <div className="mt-5 space-y-3">
              {charities.map((charity) => (
                <div key={charity.id} className="rounded-xl border border-line bg-white p-4">
                  <div className="flex items-center justify-between gap-4">
                    <p className="font-semibold">{charity.name}</p>
                    {charity.featured ? <span className="chip">Featured</span> : null}
                  </div>
                  <p className="mt-1 text-xs uppercase tracking-wide text-muted">
                    {charity.category}
                  </p>
                  <p className="mt-2 text-sm leading-6 text-muted">{charity.description}</p>
                  {charity.upcomingEvent ? (
                    <p className="mt-2 text-xs font-semibold text-accent">
                      {charity.upcomingEvent}
                    </p>
                  ) : null}
                </div>
              ))}
            </div>
          </article>
        </section>
      </main>
    </div>
  );
}
