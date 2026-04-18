"use client";

import { motion } from "framer-motion";
import AnimatedCounter from "@/components/home/AnimatedCounter";

type ImpactStatsProps = {
  livePool: number;
  charityTotal: number;
  jackpot: number;
};

const progressRows = [
  { label: "Prize Pool Funded", value: 76 },
  { label: "Verified Winner Payouts", value: 68 },
  { label: "Charity Goal This Month", value: 84 },
];

export default function ImpactStats({ livePool, charityTotal, jackpot }: ImpactStatsProps) {
  return (
    <motion.aside
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.55, ease: "easeOut" }}
      className="dh-glass-card p-5 sm:p-6"
    >
      <p className="dh-kicker">
        Impact Pulse
      </p>
      <div className="mt-4 grid gap-3">
        <div className="dh-soft-card p-4">
          <p className="dh-stat-label">Live Prize Pool</p>
          <p className="mt-1 text-3xl font-semibold">
            <AnimatedCounter end={livePool} prefix="$" />
          </p>
        </div>
        <div className="dh-soft-card p-4">
          <p className="dh-stat-label">Total Donations</p>
          <p className="mt-1 text-2xl font-semibold">
            <AnimatedCounter end={charityTotal} prefix="$" />
          </p>
        </div>
        <div className="dh-soft-card p-4">
          <p className="dh-stat-label">Current Jackpot</p>
          <p className="mt-1 text-2xl font-semibold text-[color:var(--dh-accent)]">
            <AnimatedCounter end={jackpot} prefix="$" />
          </p>
        </div>
      </div>

      <div className="mt-5 space-y-3">
        {progressRows.map((row, index) => (
          <div key={row.label} className="dh-soft-card rounded-2xl p-3">
            <div className="mb-2 flex items-center justify-between text-xs text-[color:var(--dh-muted)]">
              <span>{row.label}</span>
              <span>{row.value}%</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-[color:var(--dh-line-soft)]">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-[#F97316] to-[#fb8b4b]"
                initial={{ width: 0 }}
                whileInView={{ width: `${row.value}%` }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.1 + index * 0.08, ease: "easeOut" }}
              />
            </div>
          </div>
        ))}
      </div>
    </motion.aside>
  );
}
