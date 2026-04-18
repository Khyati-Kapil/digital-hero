"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import AnimatedCounter from "@/components/home/AnimatedCounter";
import ImpactStats from "@/components/home/ImpactStats";
import { HeartHandshake } from "lucide-react";

type HeroProps = {
  totalDonated: number;
  activeUsers: number;
  jackpot: number;
  livePool: number;
};

export default function Hero({ totalDonated, activeUsers, jackpot, livePool }: HeroProps) {
  return (
    <section className="relative overflow-hidden pt-7 sm:pt-12">
      <div className="dh-orb-left" />
      <div className="dh-orb-right" />

      <div className="grid items-start gap-7 lg:grid-cols-[1.18fr_0.82fr]">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="relative z-10"
        >
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.05 }}
            className="dh-kicker"
          >
            Impact-first golf platform
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.12 }}
            className="mt-4 max-w-3xl text-5xl font-sans font-semibold leading-[0.94] sm:text-6xl lg:text-7xl"
          >
            Turn your game into impact.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-5 max-w-2xl text-base leading-7 text-[color:var(--dh-muted)]"
          >
            Subscribe once, support a cause you care about, and enter monthly draw rewards through
            your score activity. Digital Hero puts charitable impact first and makes your progress
            mean more.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.28 }}
            className="mt-7 flex flex-wrap gap-3"
          >
            <Link href="/subscribe" className="dh-primary">
              Subscribe & Start Impact
            </Link>
            <a href="#how-it-works" className="dh-secondary">
              See How You Win
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.32 }}
            className="mt-6 grid gap-3 sm:grid-cols-3"
          >
            <div className="dh-soft-card rounded-2xl p-4">
              <p className="dh-stat-label">What You Do</p>
              <p className="mt-1 text-sm font-medium">Subscribe, pick a charity, and log your latest scores.</p>
            </div>
            <div className="dh-soft-card rounded-2xl p-4">
              <p className="dh-stat-label">How You Win</p>
              <p className="mt-1 text-sm font-medium">Join monthly 3/4/5-match draws with transparent payout tiers.</p>
            </div>
            <div className="dh-soft-card rounded-2xl p-4">
              <p className="dh-stat-label">Why It Matters</p>
              <p className="mt-1 text-sm font-medium">Every plan contributes to verified social impact outcomes.</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-8 grid gap-3 sm:grid-cols-3"
          >
            <div className="dh-stat-card">
              <p className="dh-stat-label">Total Donated</p>
              <p className="mt-1 text-2xl font-semibold">
                <AnimatedCounter end={totalDonated} prefix="$" />
              </p>
            </div>
            <div className="dh-stat-card">
              <p className="dh-stat-label">Active Users</p>
              <p className="mt-1 text-2xl font-semibold">
                <AnimatedCounter end={activeUsers} />
              </p>
            </div>
            <div className="dh-stat-card">
              <p className="dh-stat-label">Current Jackpot</p>
              <p className="mt-1 text-2xl font-semibold text-[color:var(--dh-accent)]">
                <AnimatedCounter end={jackpot} prefix="$" />
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.42 }}
            className="mt-6 inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm"
            style={{
              borderColor: "var(--dh-line-strong)",
              background: "var(--dh-surface-soft)",
              color: "var(--dh-muted)",
            }}
          >
            <HeartHandshake size={16} className="text-[color:var(--dh-accent)]" />
            10% minimum donation. You can choose to give more.
          </motion.div>
        </motion.div>

        <ImpactStats livePool={livePool} charityTotal={totalDonated} jackpot={jackpot} />
      </div>
    </section>
  );
}
